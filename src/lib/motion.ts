import type { CSSProperties } from "react";

/** Stagger helper: sets the --d custom property read by the reveal classes. */
export const delay = (ms: number): CSSProperties => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Offsets a looping ambient animation so neighbours never move in unison. */
export const phase = (seconds: number): CSSProperties => ({ "--fd": `${seconds}s` }) as CSSProperties;
