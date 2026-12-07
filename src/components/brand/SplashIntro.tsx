import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Mark } from "@/components/brand/Motif";
import { THEMES, useTheme } from "@/lib/theme";

const SEEN_KEY = "rhine-intro";
export const INTRO_DONE = "rhine:intro-done";

// Timeline, in ms from the first paint
const SWEEP_AT = 800; // the green stroke starts across the screen
const REPAINT_AT = SWEEP_AT + 380; // the stroke covers the screen: the mark turns green under it
const MORPH_AT = 1950; // the mark and the name fly to their places in the navigation
const MORPH_MS = 800;

type Phase = "in" | "sweep" | "green" | "morph";

/** Whether the opening plays: once per session, in the green version, with motion allowed */
const shouldPlay = (theme: string) => {
  if (theme !== "green") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return sessionStorage.getItem(SEEN_KEY) !== "1";
  } catch {
    return true;
  }
};

/**
 * The opening of the site: the carmine mark and the lab's name on a plain page, a green stroke
 * paints over them as the old colour switch did, the mark comes out green, and the mark and the
 * name fly into the navigation bar. A click or a key skips it.
 */
const SplashIntro = () => {
  const { theme } = useTheme();
  const [show, setShow] = useState(() => shouldPlay(theme));
  const [phase, setPhase] = useState<Phase>("in");
  const mark = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const finish = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    delete document.documentElement.dataset.intro;
    document.body.style.overflow = "";
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(INTRO_DONE));
    setShow(false);
  };

  // Hide the real logo and lock scrolling before the first paint, so nothing shows twice
  useLayoutEffect(() => {
    if (!show) return;
    document.documentElement.dataset.intro = "1";
    document.body.style.overflow = "hidden";
  }, [show]);

  // Move an element onto the matching element in the navigation (FLIP: measure, then transform)
  const flyTo = (el: HTMLElement | null, target: Element | null) => {
    if (!el || !target) return;
    const from = el.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const s = to.width / from.width;
    el.style.transformOrigin = "0 0";
    el.style.transition = `transform ${MORPH_MS}ms cubic-bezier(0.65, 0, 0.25, 1)`;
    el.style.transform = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${s})`;
  };

  useEffect(() => {
    if (!show) return;
    const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    later(SWEEP_AT, () => setPhase("sweep"));
    later(REPAINT_AT, () => setPhase("green"));
    later(MORPH_AT, () => {
      setPhase("morph");
      flyTo(mark.current, document.querySelector("[data-nav-mark]"));
      flyTo(name.current, document.querySelector("[data-nav-name]"));
    });
    later(MORPH_AT + MORPH_MS + 60, finish);

    const skip = () => finish();
    window.addEventListener("keydown", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      timers.current.forEach((t) => window.clearTimeout(t));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  if (!show) return null;

  const carmine = THEMES[0];
  const red = phase === "in" || phase === "sweep";

  return (
    <div
      ref={overlay}
      className="splash fixed inset-0 z-[90] grid cursor-pointer place-items-center"
      data-phase={phase}
      onClick={finish}
      aria-hidden="true"
    >
      <div className="splash-bg absolute inset-0 bg-paper" />
      <div className="relative flex flex-col items-center gap-5">
        <div ref={mark} className="splash-mark">
          <Mark
            className="h-24 w-24 sm:h-28 sm:w-28"
            fills={red ? { west: carmine.light, east: carmine.light, river: carmine.accent } : undefined}
            title=""
          />
        </div>
        <div ref={name} className="splash-name whitespace-nowrap font-display text-[2rem] leading-none text-ink sm:text-[2.5rem]">
          <span className="font-semibold">Rhine AI</span> <span className="text-ink-muted">Lab</span>
        </div>
      </div>
      {phase !== "in" && phase !== "morph" && (
        <div className="splash-sweep pointer-events-none absolute inset-0" style={{ background: THEMES[1].accent }} />
      )}
      <style>{`
        html[data-intro] [data-nav-mark], html[data-intro] [data-nav-name] { opacity: 0; }
        /* The mark changes colour at once, hidden under the stroke, instead of fading */
        .splash-mark path { transition: none !important; }
        .splash-mark, .splash-name { animation: splash-in 600ms cubic-bezier(0.22, 1, 0.36, 1) both; }
        .splash-name { animation-delay: 120ms; }
        @keyframes splash-in { from { opacity: 0; transform: translateY(12px); } }
        .splash-sweep { animation: splash-sweep 900ms cubic-bezier(0.76, 0, 0.24, 1) forwards; }
        @keyframes splash-sweep {
          0% { clip-path: polygon(0 0, 0 0, -20% 100%, -20% 100%); }
          42% { clip-path: polygon(0 0, 120% 0, 100% 100%, -20% 100%); opacity: 1; }
          100% { clip-path: polygon(0 0, 120% 0, 100% 100%, -20% 100%); opacity: 0; }
        }
        .splash[data-phase="morph"] .splash-bg { opacity: 0; transition: opacity ${MORPH_MS}ms ease ${MORPH_MS * 0.25}ms; }
        .splash[data-phase="morph"] { pointer-events: none; }
        .splash[data-phase="morph"] .splash-mark, .splash[data-phase="morph"] .splash-name { animation: none; }
      `}</style>
    </div>
  );
};

export default SplashIntro;
