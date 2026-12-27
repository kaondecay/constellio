/**
 * Class names shared by the quiz screens (see ui.tsx for the components).
 * They match the problem page: Starlight Gold pills for the actions that
 * matter, Polar Blue for selection, focus and readouts, green for a right
 * answer and a muted coral for a wrong one.
 *
 * Below lg every tappable control is at least 44px tall (TAP); desktop keeps
 * the compact sizes.
 */

export const TAP = "min-h-11 lg:min-h-9";

export const HAIRLINE = "border-white/[0.08]";

export const mono = "font-[family-name:var(--font-mono)]";

/** Polar Blue focus ring on every custom control (Two Temperatures). */
export const focusRing =
  "focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";

/** Starlight Gold pill: the primary action of a screen. No halo (the glow budget is small). */
export const btnPrimary = `group ${TAP} inline-flex items-center justify-center gap-2 rounded-full border border-[#ffc547]/50 bg-[#ffc547]/10 px-5 py-2 text-sm font-semibold text-[#ffc547] transition duration-200 hover:border-[#ffc547]/80 hover:bg-[#ffc547]/[0.18] ${focusRing} disabled:pointer-events-none disabled:opacity-40`;

/** Hairline ghost pill. */
export const btnGhost = `group ${TAP} inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2 text-sm text-foreground/85 transition duration-200 hover:border-white/25 hover:text-foreground ${focusRing} disabled:pointer-events-none disabled:opacity-35`;

/** Quiet mono text action (quit, sign out, previous / next). */
export const textBtn = `${TAP} inline-flex items-center gap-1.5 rounded-full px-1 ${mono} text-[11px] tracking-[0.18em] text-muted-foreground uppercase transition hover:text-foreground ${focusRing} disabled:pointer-events-none disabled:opacity-30`;

export const linkBtn = `${TAP} inline-flex items-center gap-1.5 rounded-sm text-sm text-baby-blue/85 underline-offset-4 transition hover:text-foreground hover:underline ${focusRing}`;

/** Underline-only field, like a line on an observing log. */
export const inputLine = `${TAP} w-full border-0 border-b border-white/[0.12] bg-transparent px-0 py-2.5 text-sm text-foreground transition placeholder:text-muted-foreground/55 focus:border-baby-blue/70 focus:ring-0 focus:outline-none`;

export const monoLabel = `${mono} text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase`;

/** An option pill in the setup: quiet until chosen, then Polar Blue. */
export function chip(active: boolean) {
  return `${TAP} inline-flex items-center gap-1.5 rounded-full border px-4 py-1 text-sm transition duration-200 lg:px-3.5 ${focusRing} ${
    active
      ? "border-baby-blue/40 bg-baby-blue/[0.08] text-baby-blue"
      : "border-white/[0.08] text-muted-foreground hover:border-white/20 hover:text-foreground"
  }`;
}

/** One-line choice: options side by side in a hairline frame. */
export const segmentTrack =
  "grid gap-0.5 rounded-[1.4rem] border border-white/[0.08] p-0.5 lg:rounded-full";
export const segmentCount = `${mono} text-[10.5px] tabular-nums opacity-60`;

/** An option in a one-line choice (40px on touch, 34px with its frame on desktop). */
export function segment(on: boolean) {
  return `inline-flex min-h-10 min-w-0 items-center justify-center gap-1.5 rounded-full border px-2 text-[13px] whitespace-nowrap transition duration-200 lg:min-h-7 ${focusRing} ${
    on
      ? "border-baby-blue/40 bg-baby-blue/[0.08] text-baby-blue"
      : "border-transparent text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
  }`;
}

/**
 * idle · picked (the student's current selection, Polar Blue) · answer (the
 * right option, green) · wrong (a wrong pick, coral).
 */
export type ChoiceState = "idle" | "picked" | "answer" | "wrong";

/** One answer option: a hairline row with a coloured rule on the left. */
export function choiceRow(state: ChoiceState, interactive = true) {
  const base =
    "group/choice relative flex min-h-11 w-full items-center gap-4 border-b border-white/[0.06] py-3 pr-3 pl-5 text-left text-[15px] leading-relaxed transition duration-300 before:absolute before:top-2 before:bottom-2 before:left-0 before:w-px before:transition-colors focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:ring-inset focus-visible:outline-none";
  const states: Record<ChoiceState, string> = {
    idle: `text-foreground/85 before:bg-transparent ${
      interactive ? "hover:bg-white/[0.025] hover:before:bg-baby-blue/50" : ""
    }`,
    picked: "bg-baby-blue/[0.06] text-foreground before:w-0.5 before:bg-baby-blue/80",
    answer: "bg-[#86efac]/[0.06] text-foreground before:w-0.5 before:bg-[#86efac]/75",
    wrong: "bg-[#f87171]/[0.07] text-[#fecaca]/90 before:w-0.5 before:bg-[#fca5a5]/70",
  };
  return `${base} ${states[state]}`;
}

/** The letter key at the start of a choice row. */
export function choiceKey(state: ChoiceState, interactive = true) {
  const states: Record<ChoiceState, string> = {
    idle: `border-white/[0.12] text-muted-foreground ${
      interactive ? "group-hover/choice:border-baby-blue/45 group-hover/choice:text-baby-blue" : ""
    }`,
    picked: "border-baby-blue/60 bg-baby-blue/[0.12] text-baby-blue",
    answer: "border-[#86efac]/55 bg-[#86efac]/[0.1] text-[#86efac]",
    wrong: "border-[#fca5a5]/50 bg-[#f87171]/[0.08] text-[#fca5a5]",
  };
  return `inline-flex size-7 shrink-0 items-center justify-center rounded-md border ${mono} text-[12px] uppercase tabular-nums transition-colors ${states[state]}`;
}

/** Text colours for right / wrong outside the rows (status lines, deltas). */
export const RIGHT = "text-[#86efac]";
export const WRONG = "text-[#fca5a5]";
