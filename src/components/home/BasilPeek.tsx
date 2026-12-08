import { useEffect, useRef, useState } from "react";
import { getImagePath } from "@/utils/imageUtils";
import { INTRO_DONE } from "@/components/brand/SplashIntro";

// Shapes from the Basil mascot (basil-mascot.svg), drawn without its square tile so it can sit in the scene
const LEAF =
  "M369,452 C361,398 322,356 258,347 C226,343 202,345 192,349 C186,352 185,359 186,366 C194,420 236,470 300,481 C330,486 352,488 362,488 C367,488 369,485 369,480 Z";
const VEIN = "M262,413 C305,415 340,445 355,485 C333,457 302,433 262,413 Z";
const BODY =
  "M268,636 H476 C492,636 503,625 503,609 C503,545 445,497 372,497 C299,497 241,545 241,609 C241,625 252,636 268,636 Z";
const MIRROR = "translate(744,0) scale(-1,1)";

type Phase = "bush" | "fly" | "bridge" | "hop";
const SEEN_KEY = "basil-jumped";
const HOP_MS = 700;
const POST_URL = "https://basil.rhinelab.ai";

// Positions, in % of the header (this layer has the picture's own box)
const BUSH = { left: 2.5, bottom: 38.4, width: 12 };
const BASIL_W = 3.6; // Basil's width in the bush
const START = { left: 7.06, bottom: 38.8 }; // Basil's lower left corner, behind the bush
const END_LEFT = 50.2; // on the bridge railing, beside the cross on the middle pier
const LANDED = 0.72; // smaller on the bridge, which is farther away

// The walk to the bridge: little hops along the quay, up onto the railing, along it to the middle
const HOPS = 9;
const STEP_MS = 340; // one hop
const CROUCH_MS = 260; // ready in the bush before the first hop
const FLY_MS = CROUCH_MS + HOPS * STEP_MS;
/** Where Basil stands at a given left edge: the quay, then the railing, rising gently toward the middle */
const ground = (left: number) => {
  if (left < 14) return START.bottom;
  if (left < 18) return START.bottom + ((left - 14) / 4) * (41.8 - START.bottom);
  return 41.8 + ((left - 18) / (END_LEFT - 18)) * (43.6 - 41.8);
};
const pct = (ms: number) => `${((ms / FLY_MS) * 100).toFixed(2)}%`;
const r = (n: number) => n.toFixed(3);
/** Keyframes for the hops: x steps forward, y bounces between the landing spots, the body squashes on each landing */
const hopKeyframes = () => {
  const xs = Array.from({ length: HOPS + 1 }, (_, i) => START.left + ((END_LEFT - START.left) * i) / HOPS);
  const dx = (left: number) => r(left - START.left);
  const dy = (left: number) => r(START.bottom - ground(left));
  const size = (i: number) => 1 + ((LANDED - 1) * i) / HOPS;
  let x = `0% { transform: translateX(0); }\n`;
  let y = `0% { transform: translateY(0); }\n`;
  let body = `0% { transform: translate(0, 4%); }\n${pct(CROUCH_MS)} { transform: translate(0, 10%) scale(1.1, 0.84); }\n`;
  xs.slice(0, -1).forEach((from, i) => {
    const to = xs[i + 1];
    const t0 = CROUCH_MS + i * STEP_MS;
    const peak = Math.max(ground(from), ground(to)) + (i === 0 ? 9 : 5.5); // the first hop clears the bush
    x += `${pct(t0)} { transform: translateX(${dx(from)}%); }\n`;
    y += `${pct(t0)} { transform: translateY(${dy(from)}%); animation-timing-function: cubic-bezier(0.25, 0.6, 0.5, 1); }\n`;
    y += `${pct(t0 + STEP_MS * 0.5)} { transform: translateY(${r(START.bottom - peak)}%); animation-timing-function: cubic-bezier(0.5, 0, 0.75, 0.4); }\n`;
    const s0 = size(i);
    const s1 = size(i + 1);
    const tilt = i % 2 ? -5 : 5;
    body += `${pct(t0 + STEP_MS * 0.15)} { transform: scale(${r(s0 * 0.94)}, ${r(s0 * 1.08)}) rotate(${tilt}deg); }\n`;
    body += `${pct(t0 + STEP_MS * 0.85)} { transform: scale(${r(s1 * 0.97)}, ${r(s1 * 1.04)}) rotate(${-tilt}deg); }\n`;
    body += `${pct(t0 + STEP_MS)} { transform: scale(${r(s1 * 1.14)}, ${r(s1 * 0.8)}); }\n`;
  });
  x += `100% { transform: translateX(${dx(END_LEFT)}%); }`;
  y += `100% { transform: translateY(${dy(END_LEFT)}%); }`;
  body = body.replace(/\n$/, "");
  return `@keyframes bp-fly-x {\n${x}\n}\n@keyframes bp-fly-y {\n${y}\n}\n@keyframes bp-body {\n${body}\n}`;
};
const DX = END_LEFT - START.left; // % of the header's width
const DY = START.bottom - ground(END_LEFT); // % of the header's height (negative: up)
const FLY_KEYFRAMES = hopKeyframes();

/**
 * Basil, the mascot, in the green header. It hides in a flowering bush on the left quay; on the
 * first visit of a session it hops out of the bush, along the quay and the bridge railing, to the
 * middle of the Mittlere Brücke, and stays there. Hovering it makes it hop; clicking it opens the Basil 1B post.
 * Layers, back to front: header picture (in HeroSection), Basil, the bush picture.
 */
const BasilPeek = () => {
  const [phase, setPhase] = useState<Phase>("bush");
  const timers = useRef<number[]>([]);
  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* storage blocked: jump every time */
    }
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      setPhase("bridge");
      return;
    }
    const play = () => {
      later(1000, () => setPhase("fly"));
      later(1000 + FLY_MS, () => {
        setPhase("bridge");
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
          /* ignore */
        }
      });
    };
    // While the site's opening plays, wait for it to end
    if (document.documentElement.dataset.intro) {
      window.addEventListener(INTRO_DONE, play, { once: true });
      return () => {
        window.removeEventListener(INTRO_DONE, play);
        clear();
      };
    }
    play();
    return clear;
  }, []);

  // A small hop on the spot, once it is on the bridge
  const hop = () => {
    if (phase !== "bridge") return;
    clear();
    setPhase("hop");
    later(HOP_MS, () => setPhase("bridge"));
  };

  return (
    <div className="basil-scene pointer-events-none absolute inset-0" data-phase={phase}>
      {/* The walk is split in two layers the size of the header, so their translations are in
          header widths (x) and heights (y): x steps forward, y bounces, together a row of hops */}
      <div className="bp-fly-x absolute inset-0">
        <div className="bp-fly-y absolute inset-0">
          <a
            href={POST_URL}
            aria-label="Basil 1B, our diffusion language model for reasoning: read the post"
            onMouseEnter={hop}
            onFocus={hop}
            className="bp-basil pointer-events-auto absolute block aspect-[395/315] rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            style={{ left: `${START.left}%`, bottom: `${START.bottom}%`, width: `${BASIL_W}%` }}
          >
            {/* A larger, invisible target for fingers */}
            <span aria-hidden="true" className="absolute -inset-3" />
            <svg viewBox="175 330 395 315" className="bp-mascot block h-full w-full overflow-visible" aria-hidden="true">
              <g className="bp-leaves">
                {[undefined, MIRROR].map((t) => (
                  <path
                    key={`o${t}`}
                    d={LEAF}
                    transform={t}
                    fill="#FFFFFF"
                    stroke="#FFFFFF"
                    strokeWidth={18}
                    strokeLinejoin="round"
                  />
                ))}
                {[undefined, MIRROR].map((t) => (
                  <g key={`l${t}`} transform={t}>
                    <path d={LEAF} fill="#46B414" />
                    <path d={VEIN} fill="#FFFFFF" />
                  </g>
                ))}
              </g>
              <path d={BODY} fill="#FFFFFF" stroke="#FFFFFF" strokeWidth={18} strokeLinejoin="round" />
              <path d={BODY} fill="#06512C" />
              <g className="bp-eyes">
                <ellipse cx="316" cy="569" rx="10.5" ry="17" fill="#FFFFFF" />
                <ellipse cx="428" cy="569" rx="10.5" ry="17" fill="#FFFFFF" />
              </g>
              <path d="M352,583 C358,600 386,600 392,583" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
            </svg>
          </a>
        </div>
      </div>

      {/* The bush, in front of Basil while it hides */}
      <picture>
        <source srcSet={getImagePath("/basil-bush.webp")} type="image/webp" />
        <img
          src={getImagePath("/basil-bush.png")}
          alt=""
          width={1274}
          height={340}
          className="absolute aspect-[1274/340]"
          style={{ left: `${BUSH.left}%`, bottom: `${BUSH.bottom}%`, width: `${BUSH.width}%` }}
        />
      </picture>

      <style>{`
        .bp-mascot { transform-origin: 50% 100%; transform: translate(0, 4%); }
        .basil-scene[data-phase="bridge"] .bp-fly-x, .basil-scene[data-phase="hop"] .bp-fly-x { transform: translateX(${DX}%); }
        .basil-scene[data-phase="bridge"] .bp-fly-y, .basil-scene[data-phase="hop"] .bp-fly-y { transform: translateY(${DY}%); }
        .basil-scene[data-phase="bridge"] .bp-mascot { transform: scale(${LANDED}); }

        /* The walk: a crouch in the bush, then little hops along the quay and the railing to the middle */
        .basil-scene[data-phase="fly"] .bp-fly-x { animation: bp-fly-x ${FLY_MS}ms linear both; }
        .basil-scene[data-phase="fly"] .bp-fly-y { animation: bp-fly-y ${FLY_MS}ms both; }
        .basil-scene[data-phase="fly"] .bp-mascot { animation: bp-body ${FLY_MS}ms ease-in-out both; }
        ${FLY_KEYFRAMES}

        .basil-scene[data-phase="hop"] .bp-mascot { animation: bp-hop ${HOP_MS}ms both; }
        @keyframes bp-hop {
          0% { transform: scale(${LANDED}); }
          18% { transform: scale(${LANDED * 1.12}, ${LANDED * 0.82}); }
          50% { transform: translate(0, -55%) scale(${LANDED * 0.95}, ${LANDED * 1.06}); }
          82% { transform: scale(${LANDED * 1.1}, ${LANDED * 0.86}); }
          100% { transform: scale(${LANDED}); }
        }

        .bp-leaves { transform-box: view-box; transform-origin: 372px 488px; }
        .bp-eyes { transform-box: view-box; transform-origin: 372px 569px; }
        @media (prefers-reduced-motion: no-preference) {
          .bp-leaves { animation: bp-sway 3.6s ease-in-out infinite; }
          .basil-scene[data-phase="fly"] .bp-leaves { animation: bp-wiggle ${STEP_MS}ms ease-in-out ${CROUCH_MS}ms ${HOPS}; }
          .bp-eyes { animation: bp-blink 4.2s ease-in-out infinite; }
          @keyframes bp-sway { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
          @keyframes bp-wiggle { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-10deg); } 75% { transform: rotate(10deg); } }
          @keyframes bp-blink { 0%, 90%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
        }
        @media (prefers-reduced-motion: reduce) {
          .basil-scene .bp-fly-x, .basil-scene .bp-fly-y, .basil-scene .bp-mascot { animation: none !important; }
        }
      `}</style>
    </div>
  );
};

export default BasilPeek;
