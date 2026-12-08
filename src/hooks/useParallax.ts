import { useEffect, useRef } from "react";

type Options = {
  /** Fraction of scroll distance the element drifts. Negative drifts the other way. */
  speed?: number;
  /** Largest offset in px, so layers never drift far enough to show an edge. */
  max?: number;
  /** Only run at or above this viewport width. */
  minWidth?: number;
};

/**
 * A slow vertical drift tied to scroll position. The offset is measured from
 * the element's parent (which stays put), so the drift never feeds back into
 * its own measurement. Disabled when the visitor prefers reduced motion.
 */
export function useParallax<T extends HTMLElement>({ speed = 0.08, max = 80, minWidth = 0 }: Options = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    const anchor = el?.parentElement;
    if (!el || !anchor) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduced.matches || window.innerWidth < minWidth) {
        el.style.transform = "";
        return;
      }

      const rect = anchor.getBoundingClientRect();
      const viewport = window.innerHeight;
      if (rect.bottom < -max || rect.top > viewport + max) return;

      const fromCenter = rect.top + rect.height / 2 - viewport / 2;
      const offset = Math.max(-max, Math.min(max, -fromCenter * speed));
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [speed, max, minWidth]);

  return ref;
}
