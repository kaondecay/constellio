/**
 * Class names shared by the quiz screens (see ui.tsx for the components).
 *
 * Below lg every tappable control is at least 44px tall (TAP); desktop keeps
 * the compact sizes.
 */

const TAP = "min-h-11 lg:min-h-0";

export const HAIRLINE = "border-white/[0.08]";

export const btnPrimary = `${TAP} inline-flex items-center justify-center gap-2 rounded-full border border-amber-100/30 bg-amber-100/[0.06] px-5 py-2 text-sm font-semibold text-amber-50 shadow-[0_0_24px_-12px_oklch(0.93_0.07_88/0.55)] transition duration-300 hover:border-amber-100/55 hover:bg-amber-100/[0.1] focus-visible:ring-2 focus-visible:ring-amber-100/60 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40`;

export const btnGhost = `${TAP} inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.1] px-4 py-2 text-sm text-foreground/85 transition duration-300 hover:border-white/25 hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none disabled:pointer-events-none disabled:opacity-35`;

export const textBtn = `${TAP} inline-flex items-center rounded-sm text-xs text-muted-foreground underline-offset-4 transition hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none`;

export const linkBtn = `${TAP} inline-flex items-center rounded-sm text-sm text-baby-blue/85 underline-offset-4 transition hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none`;

/** Underline-only field, like a line on an observing log. */
export const inputLine = `${TAP} w-full border-0 border-b border-white/[0.12] bg-transparent px-0 py-2.5 text-sm text-foreground transition placeholder:text-muted-foreground/55 focus:border-baby-blue/70 focus:ring-0 focus:outline-none`;

export const monoLabel =
  "font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase";

export function chip(active: boolean) {
  return `${TAP} inline-flex items-center rounded-full border px-4 py-1 text-sm lg:px-3 transition duration-300 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none ${
    active
      ? "border-amber-100/40 bg-amber-100/[0.06] text-amber-50"
      : "border-white/[0.08] text-muted-foreground hover:border-white/20 hover:text-foreground"
  }`;
}

export type ChoiceState = "idle" | "picked" | "answer" | "wrong";

/** One answer option: a hairline row with a coloured rule on the left. */
export function choiceRow(state: ChoiceState, interactive = true) {
  const base =
    "relative flex min-h-11 w-full gap-4 border-b border-white/[0.06] py-3.5 pr-3 pl-5 text-left text-sm transition duration-300 before:absolute before:top-2 before:bottom-2 before:left-0 before:w-px before:transition-colors";
  const states: Record<ChoiceState, string> = {
    idle: `before:bg-transparent ${interactive ? "hover:bg-white/[0.025] hover:before:bg-baby-blue/50" : ""}`,
    picked: "bg-amber-100/[0.04] text-amber-50 before:bg-amber-100/70",
    answer: "bg-amber-100/[0.05] text-amber-50 before:w-0.5 before:bg-amber-200/80",
    wrong: "bg-red-400/[0.05] text-red-100 before:w-0.5 before:bg-red-300/70",
  };
  return `${base} ${states[state]}`;
}
