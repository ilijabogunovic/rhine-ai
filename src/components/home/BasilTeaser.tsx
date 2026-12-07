import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

// Same shapes as BasilPeek, drawn once to a canvas and sampled into the pixel grid
const LEAF =
  "M369,452 C361,398 322,356 258,347 C226,343 202,345 192,349 C186,352 185,359 186,366 C194,420 236,470 300,481 C330,486 352,488 362,488 C367,488 369,485 369,480 Z";
const VEIN = "M262,413 C305,415 340,445 355,485 C333,457 302,433 262,413 Z";
const BODY =
  "M268,636 H476 C492,636 503,625 503,609 C503,545 445,497 372,497 C299,497 241,545 241,609 C241,625 252,636 268,636 Z";
const MIRROR = "translate(744,0) scale(-1,1)";
const MASCOT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="175 330 395 315" width="395" height="315">
  <path d="${LEAF}" fill="#fff" stroke="#fff" stroke-width="18" stroke-linejoin="round"/>
  <path d="${LEAF}" transform="${MIRROR}" fill="#fff" stroke="#fff" stroke-width="18" stroke-linejoin="round"/>
  <path d="${LEAF}" fill="#46B414"/><path d="${VEIN}" fill="#fff"/>
  <g transform="${MIRROR}"><path d="${LEAF}" fill="#46B414"/><path d="${VEIN}" fill="#fff"/></g>
  <path d="${BODY}" fill="#fff" stroke="#fff" stroke-width="18" stroke-linejoin="round"/>
  <path d="${BODY}" fill="#06512C"/>
  <ellipse cx="316" cy="569" rx="10.5" ry="17" fill="#fff"/><ellipse cx="428" cy="569" rx="10.5" ry="17" fill="#fff"/>
</svg>`;

const COLS = 16;
const ROWS = 13;
const NOISE = ["#FFFFFF", "#C9E3B4", "#8CCB6A", "#46B414", "#2F6B2A", "#1F4A2C", "#123A24"];

// Tokens: noise that keeps resampling, except a few positions that settle on real words
const TOKEN_COUNT = 16;
const SETTLE: Record<number, { word: string; at: number }> = {
  3: { word: "1B", at: 1400 },
  10: { word: "open", at: 2400 },
};
const CHARS = "abcdfghjknpqrstvwxz0123456789";
const randomToken = () => {
  const n = 2 + Math.floor(Math.random() * 4);
  return Array.from({ length: n }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join("");
};

const FONTS_ID = "basil-teaser-fonts";
const loadFonts = () => {
  if (document.getElementById(FONTS_ID)) return;
  const link = document.createElement("link");
  link.id = FONTS_ID;
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@800&family=Geist+Mono:wght@500;700&display=swap";
  document.head.appendChild(link);
};

/** Pixel Basil that denoises from random colours toward the mascot, and never quite finishes */
const PixelBasil = ({ still }: { still: boolean }) => {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let stopped = false;

    const img = new Image();
    img.onload = () => {
      // Sample the mascot at one point per cell
      const probe = document.createElement("canvas");
      probe.width = COLS;
      probe.height = ROWS;
      const p = probe.getContext("2d");
      if (!p || stopped) return;
      p.drawImage(img, 0, 0, COLS, ROWS);
      const data = p.getImageData(0, 0, COLS, ROWS).data;
      const target: (string | null)[] = [];
      for (let i = 0; i < COLS * ROWS; i++) {
        const a = data[i * 4 + 3];
        target.push(a < 90 ? null : `rgb(${data[i * 4]},${data[i * 4 + 1]},${data[i * 4 + 2]})`);
      }
      // Each cell settles at its own time; a few stay noisy for good
      const settleAt = target.map(() => 300 + Math.random() * 2600);
      const restless = target.map((t) => Math.random() < (t ? 0.12 : 0.05));
      const current = target.map(() => NOISE[Math.floor(Math.random() * NOISE.length)]);
      const start = performance.now();
      let last = 0;

      const draw = (now: number) => {
        if (stopped) return;
        if (now - last > 90 || still) {
          last = now;
          const t = now - start;
          const size = c.width / COLS;
          ctx.clearRect(0, 0, c.width, c.height);
          target.forEach((goal, i) => {
            const settled = still || (t > settleAt[i] && !restless[i]);
            let colour: string | null;
            if (settled) colour = goal;
            else {
              if (Math.random() < 0.35) current[i] = NOISE[Math.floor(Math.random() * NOISE.length)];
              // Empty cells fade out of the noise as the picture forms
              colour = !goal && t > settleAt[i] && Math.random() < 0.6 ? null : current[i];
            }
            if (!colour) return;
            ctx.fillStyle = colour;
            const x = (i % COLS) * size;
            const y = Math.floor(i / COLS) * size;
            ctx.fillRect(x + 1, y + 1, size - 2, size - 2);
          });
        }
        if (!still) raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(MASCOT_SVG)}`;
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
    };
  }, [still]);

  return (
    <canvas
      ref={canvas}
      width={COLS * 24}
      height={ROWS * 24}
      className="block h-auto w-[4.5rem] shrink-0 sm:w-[6rem] [filter:drop-shadow(0_0_40px_rgba(70,180,20,0.35))]"
      aria-hidden="true"
    />
  );
};

/** The noisy token board: tokens keep resampling, and "1B" and "open" settle out of the noise */
const TokenBoard = ({ still }: { still: boolean }) => {
  const [tokens, setTokens] = useState<string[]>(() =>
    Array.from({ length: TOKEN_COUNT }, (_, i) => (still && SETTLE[i] ? SETTLE[i].word : randomToken())),
  );
  const [settled, setSettled] = useState<Set<number>>(() => new Set(still ? Object.keys(SETTLE).map(Number) : []));

  useEffect(() => {
    if (still) return;
    const start = performance.now();
    const id = window.setInterval(() => {
      const t = performance.now() - start;
      const done = new Set(Object.entries(SETTLE).filter(([, s]) => t >= s.at).map(([i]) => Number(i)));
      setSettled(done);
      setTokens((prev) =>
        prev.map((tok, i) => (done.has(i) ? SETTLE[i].word : Math.random() < 0.18 ? randomToken() : tok)),
      );
    }, 110);
    return () => window.clearInterval(id);
  }, [still]);

  return (
    <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-black/25 p-3" aria-hidden="true">
      {tokens.map((tok, i) => (
        <span
          key={i}
          className={`rounded px-2 py-0.5 text-[0.75rem] tracking-wide transition-colors duration-500 ${
            settled.has(i) ? "bg-[#F1E6C8] font-bold text-[#0D2418]" : "bg-white/[0.05] text-[#8FB59A]"
          }`}
          style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}
        >
          {tok}
        </span>
      ))}
    </div>
  );
};

/** Teaser for Basil, opened by clicking the bush in the green header */
const BasilTeaser = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (!open) return;
    loadFonts();
    setStill(!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    const opener = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="basil-teaser fixed inset-0 z-[100] grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="basil-teaser-title"
        onClick={(e) => e.stopPropagation()}
        className="bt-card relative w-full max-w-[26rem] overflow-hidden rounded-2xl px-5 pb-6 pt-12 text-white shadow-2xl"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 85% 10%, rgba(70,180,20,0.35), transparent 70%), radial-gradient(ellipse 70% 60% at 10% 100%, rgba(60,154,20,0.18), transparent 70%), #0D2418",
        }}
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#46B414]"
        >
          <X className="h-4 w-4" strokeWidth={2.25} />
        </button>

        <p id="basil-teaser-title" className="absolute left-5 top-4 text-sm font-medium text-white/75">
          Something is growing in Basel. Stay tuned.
        </p>

        <TokenBoard still={still} />

        <div className="mt-5 flex items-end justify-between gap-4">
          <p
            className="text-[1.75rem] leading-[1] tracking-[-0.035em]"
            style={{ fontFamily: "'Inter Tight', 'Geist', sans-serif", fontWeight: 800 }}
          >
            Still denoising.
            <br />
            <span className="text-[#5BCB2A]">December 8th.</span>
          </p>
          <PixelBasil still={still} />
        </div>
      </div>
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .basil-teaser { animation: bt-fade 300ms ease-out both; }
          .bt-card { animation: bt-rise 500ms cubic-bezier(0.22, 1, 0.36, 1) both; }
          @keyframes bt-fade { from { opacity: 0; } }
          @keyframes bt-rise { from { opacity: 0; transform: translateY(24px) scale(0.97); } }
        }
      `}</style>
    </div>,
    document.body,
  );
};

export default BasilTeaser;
