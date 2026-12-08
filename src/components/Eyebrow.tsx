import type { ReactNode } from "react";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

type EyebrowProps = {
  children: ReactNode;
  /** Use "light" on photo and brown backgrounds. */
  tone?: "dark" | "light";
  align?: "start" | "center";
  className?: string;
};

/** Small uppercase section label, led by a short hairline that draws in. */
export function Eyebrow({ children, tone = "dark", align = "start", className }: EyebrowProps) {
  return (
    <Reveal as="p" className={cn("t-eyebrow flex items-center gap-3", align === "center" && "justify-center", className)}>
      <span aria-hidden="true" className={cn("rule w-6 shrink-0", tone === "light" ? "text-white/70" : "text-amber")} />
      {children}
    </Reveal>
  );
}

/** Full-width hairline that draws itself from the left, as under the site's section labels. */
export function Hairline({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <Reveal bare aria-hidden="true" className={className}>
      <span className={cn("rule", tone === "light" ? "text-white/50" : "text-brown/40")} />
    </Reveal>
  );
}
