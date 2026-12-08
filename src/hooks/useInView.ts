import { useEffect, useRef, useState } from "react";

type Options = {
  /** Portion of the element that must be visible before it counts. */
  threshold?: number;
  /** Shrinks the viewport so things settle in slightly after they appear. */
  rootMargin?: string;
};

/**
 * Reports the first time an element scrolls into view. It never flips back,
 * so content that has settled in stays settled.
 */
export function useInView<T extends Element>({ threshold = 0.12, rootMargin = "0px 0px -7% 0px" }: Options = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, inView] as const;
}
