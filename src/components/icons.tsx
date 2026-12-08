import { ArrowRight, Phone } from "lucide-react";
import type { CSSProperties } from "react";
import { cn } from "../utils/cn";

export function PhoneIcon({ className }: { className?: string }) {
  return <Phone aria-hidden="true" className={cn("size-4 shrink-0", className)} strokeWidth={1.5} />;
}

/** Arrow that eases forward when its parent button or link is hovered. */
export function NudgeArrow({ className }: { className?: string }) {
  return <ArrowRight aria-hidden="true" className={cn("nudge size-4 shrink-0", className)} strokeWidth={1.25} />;
}

/** Check mark that draws its stroke once an ancestor is flagged `.is-in`. */
export function CheckDraw({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("draw size-[18px] shrink-0", className)}
      style={style}
    >
      <path d="M5 12.5l4.5 4.5L19 7" pathLength={1} />
    </svg>
  );
}
