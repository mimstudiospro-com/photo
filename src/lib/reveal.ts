/** Motion-reveal guards (see components/Reveal.tsx). */

/** Pure decision, unit-tested: hide only when it is safe to animate. */
export function shouldHideForReveal(input: {
  reducedMotion: boolean;
  hasIntersectionObserver: boolean;
}): boolean {
  return !input.reducedMotion && input.hasIntersectionObserver;
}

/** Stagger is capped so a long list never queues a slow cascade. */
export function cappedDelayMs(delayMs: number): number {
  if (!Number.isFinite(delayMs) || delayMs <= 0) return 0;
  return Math.min(Math.round(delayMs), 240);
}

