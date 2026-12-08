import { createElement, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";
import { useInView } from "../hooks/useInView";
import { cn } from "../utils/cn";

type RevealProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  /** Element to render. Defaults to a div. */
  as?: ElementType;
  /** Milliseconds to wait before settling in. Inherited by animated children. */
  delay?: number;
  /**
   * Skip the element's own fade and only flag it as in view, for wrappers
   * whose children animate themselves (hairlines, masked lines, photos).
   */
  bare?: boolean;
  children?: ReactNode;
};

/** Softly brings content into focus the first time it scrolls into view. */
export function Reveal({ as = "div", delay = 0, bare = false, className, style, children, ...rest }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();

  const mergedStyle = delay ? ({ ...style, "--d": `${delay}ms` } as CSSProperties) : style;

  return createElement(
    as,
    {
      ...rest,
      ref,
      style: mergedStyle,
      className: cn(!bare && "reveal", inView && "is-in", className),
    },
    children,
  );
}
