import { useCallback, useEffect, useRef, useState } from "react";
import { getImagePath } from "@/utils/imageUtils";
import BasilTeaser from "@/components/home/BasilTeaser";
import { INTRO_DONE } from "@/components/brand/SplashIntro";

// Shapes from the Basil mascot (basil-mascot.svg), drawn without its square tile so it can sit in the scene
const LEAF =
  "M369,452 C361,398 322,356 258,347 C226,343 202,345 192,349 C186,352 185,359 186,366 C194,420 236,470 300,481 C330,486 352,488 362,488 C367,488 369,485 369,480 Z";
const VEIN = "M262,413 C305,415 340,445 355,485 C333,457 302,433 262,413 Z";
const BODY =
  "M268,636 H476 C492,636 503,625 503,609 C503,545 445,497 372,497 C299,497 241,545 241,609 C241,625 252,636 268,636 Z";

type Phase = "hidden" | "behind" | "out" | "back" | "peek";
const SEEN_KEY = "basil-popped";

/**
 * Basil, the mascot, living in a flowering bush on the left quay of the green header.
 * On the first visit of a session it slides out from the side of the bush, looks around, then
 * slips back so only its leaves show between the bush's leaves. Hovering or tapping the bush
 * sends it out again; clicking it opens the Basil teaser.
 * Layers, back to front: header picture (in HeroSection), Basil, the bush picture.
 */
const BasilPeek = () => {
  const [phase, setPhase] = useState<Phase>("hidden");
  const [teaser, setTeaser] = useState(false);
  const closeTeaser = useCallback(() => setTeaser(false), []);
  const timers = useRef<number[]>([]);
  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* storage blocked: pop up every time */
    }
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      setPhase("peek");
      return;
    }
    const play = () => {
      later(900, () => setPhase("behind"));
      later(1300, () => setPhase("out"));
      later(3500, () => setPhase("back"));
      later(4200, () => {
        setPhase("peek");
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

  // Out from the side of the bush, a look around, then back into hiding
  const popUp = () => {
    if (phase !== "peek") return;
    clear();
    setPhase("back");
    later(350, () => setPhase("out"));
    later(2300, () => setPhase("back"));
    later(3000, () => setPhase("peek"));
  };

  return (
    <div
      className="basil-peek pointer-events-none absolute bottom-[38.4%] left-[2.5%] z-10 hidden aspect-[1274/340] w-[12%] sm:block"
      data-phase={phase}
    >
      {/* Basil stands behind the bush, on the quay; the clip cuts it at the top of the wall, so it
          disappears into the wall rather than showing through it, and leaves it free to the sides */}
      <div className="absolute bottom-[3%] left-0 right-0 top-[-160%] [clip-path:inset(-50%_-300%_0_-300%)]">
        <svg
          viewBox="175 330 395 315"
          className="bp-mascot absolute bottom-0 left-[38%] block h-auto w-[30%]"
          aria-hidden="true"
        >
          <g className="bp-leaves">
            {[false, true].map((m) => (
              <path
                key={`o${m}`}
                d={LEAF}
                transform={m ? "translate(744,0) scale(-1,1)" : undefined}
                fill="#FFFFFF"
                stroke="#FFFFFF"
                strokeWidth={18}
                strokeLinejoin="round"
              />
            ))}
            {[false, true].map((m) => (
              <g key={`l${m}`} transform={m ? "translate(744,0) scale(-1,1)" : undefined}>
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
      </div>

      {/* The bush, in front of Basil */}
      <picture>
        <source srcSet={getImagePath("/basil-bush.webp")} type="image/webp" />
        <img
          src={getImagePath("/basil-bush.png")}
          alt=""
          width={1274}
          height={340}
          className="absolute inset-0 h-full w-full"
        />
      </picture>

      {/* The bush is the handle: hover or focus sends Basil out, a click opens the teaser */}
      <button
        type="button"
        aria-label="Basil is coming: open the teaser"
        aria-haspopup="dialog"
        onMouseEnter={popUp}
        onFocus={popUp}
        onClick={() => setTeaser(true)}
        className="pointer-events-auto absolute inset-0 cursor-pointer rounded-full"
      />

      <BasilTeaser open={teaser} onClose={closeTeaser} />

      <style>{`
        .bp-mascot { transform-box: fill-box; transform-origin: 50% 100%; transform: translate(0, 105%); transition: transform 500ms ease-in; }
        .basil-peek[data-phase="behind"] .bp-mascot { transform: translate(0, 40%); transition: transform 350ms ease-out; }
        .basil-peek[data-phase="out"] .bp-mascot { transform: translate(150%, 0) rotate(7deg); transition: transform 650ms cubic-bezier(0.34, 1.4, 0.64, 1); }
        .basil-peek[data-phase="back"] .bp-mascot { transform: translate(0, 40%); transition: transform 600ms cubic-bezier(0.55, 0, 0.35, 1); }
        .basil-peek[data-phase="peek"] .bp-mascot { transform: translate(0, -4%); transition: transform 500ms cubic-bezier(0.34, 1.3, 0.64, 1); }
        .bp-leaves { transform-box: view-box; transform-origin: 372px 488px; }
        .bp-eyes { transform-box: view-box; transform-origin: 372px 569px; }
        @media (prefers-reduced-motion: no-preference) {
          .bp-leaves { animation: bp-sway 3.6s ease-in-out infinite; }
          .basil-peek[data-phase="out"] .bp-leaves { animation: bp-wiggle 0.45s ease-in-out 0.5s 2, bp-sway 3.6s ease-in-out 1.4s infinite; }
          .bp-eyes { animation: bp-blink 4.2s ease-in-out infinite; }
          .basil-peek[data-phase="out"] .bp-eyes { animation: bp-blink 1.4s ease-in-out 0.7s 1; }
          @keyframes bp-sway { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
          @keyframes bp-wiggle { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-9deg); } 75% { transform: rotate(9deg); } }
          @keyframes bp-blink { 0%, 90%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
        }
        @media (prefers-reduced-motion: reduce) {
          .bp-mascot, .basil-peek[data-phase] .bp-mascot { transition: none; }
        }
      `}</style>
    </div>
  );
};

export default BasilPeek;
