import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cappedDelayMs, shouldHideForReveal } from "../lib/reveal";

/**
 * Motion upgrade — hero/section reveal, visible by default.
 *
 * Content renders visible; the hidden state is only ever added from
 * JS, in a layout effect (before paint, so no flash), and only when
 * motion is allowed. No-JS, no IntersectionObserver, or
 * prefers-reduced-motion all leave the content exactly as rendered —
 * nothing can get stuck invisible behind a failed observer.
 *
 * Perf cap: transform + opacity only, one observer per reveal that
 * disconnects after firing, stagger delay clamped to 240ms, no
 * scroll listeners, no will-change. The product font (Archivo) is
 * untouched — no extra webfont is added for motion.
 */

export default function Reveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // "visible" is the default and the resting state; "hidden" exists
  // only between mount and the element entering the viewport.
  const [state, setState] = useState<"visible" | "hidden" | "shown">("visible");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (
      !shouldHideForReveal({
        reducedMotion,
        hasIntersectionObserver: typeof IntersectionObserver !== "undefined",
      })
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    setState("hidden");
    if (inView) {
      // Hero / above-the-fold: entrance on the next frame. The hidden
      // state was set pre-paint, so this never flashes visible first.
      const raf = requestAnimationFrame(() => setState("shown"));
      return () => cancelAnimationFrame(raf);
    }
    // Threshold 0: a tall section can never reach a percentage
    // threshold in a small viewport; any visible sliver starts it.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const classes =
    state === "hidden"
      ? "motion-reveal"
      : state === "shown"
        ? "motion-reveal motion-reveal-visible"
        : "";
  return (
    <div
      ref={ref}
      className={[classes, className].filter(Boolean).join(" ")}
      style={
        state === "shown"
          ? { transitionDelay: `${cappedDelayMs(delayMs)}ms` }
          : undefined
      }
    >
      {children}
    </div>
  );
}
