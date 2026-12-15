import { useEffect, useRef, useState, type ReactNode } from "react";

import { useI18n } from "@/lib/i18n";

export type Difficulty = "easy" | "hard";

const mono = "font-[family-name:var(--font-mono)]";

/** The quiet pill shared by the header controls of the daily puzzles. */
export const puzzlePill = `inline-flex h-8 items-center rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 ${mono} text-[10.5px] tracking-[0.2em] text-muted-foreground uppercase backdrop-blur-md transition duration-200 hover:border-white/[0.2] hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none`;

/**
 * Easy / Hard as a two-way segmented switch: a dark translucent track with a
 * hairline border and a gold segment that slides under the active label.
 */
export function DifficultyToggle({
  value,
  onChange,
}: {
  value: Difficulty;
  onChange: (next: Difficulty) => void;
}) {
  const { t } = useI18n();
  const options: { id: Difficulty; label: string }[] = [
    { id: "easy", label: t("game.easy") },
    { id: "hard", label: t("game.hard") },
  ];
  const index = value === "hard" ? 1 : 0;

  return (
    <div
      role="radiogroup"
      aria-label={t("game.difficultyTitle")}
      title={t("game.difficultyTitle")}
      className="relative inline-grid h-8 grid-cols-2 rounded-full border border-white/[0.1] bg-white/[0.03] p-[3px] backdrop-blur-md"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          const next = value === "easy" ? "hard" : "easy";
          onChange(next);
          (e.currentTarget.querySelector(`[data-id="${next}"]`) as HTMLElement | null)?.focus();
        }
      }}
    >
      {/* Gold segment behind the active label. */}
      <span
        aria-hidden="true"
        className="absolute top-[3px] bottom-[3px] left-[3px] w-[calc(50%-3px)] rounded-full border border-primary/55 bg-primary/[0.14] shadow-[0_0_14px_-4px_var(--gold-glow)] transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            data-id={o.id}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.id)}
            className={`relative z-10 min-w-[4.25rem] rounded-full px-3 ${mono} text-[10.5px] tracking-[0.2em] uppercase transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none ${
              on ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Forfeit ends the day's puzzle, so it takes two taps: the first arms it
 * (the label asks for confirmation for a few seconds), the second commits.
 * Styled as a quiet hairline pill, not gold: it is not the action we want.
 */
export function ForfeitButton({ onConfirm, label }: { onConfirm: () => void; label: string }) {
  const { t } = useI18n();
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const id = window.setTimeout(() => setArmed(false), 4000);
    return () => window.clearTimeout(id);
  }, [armed]);

  return (
    <button
      type="button"
      onClick={() => (armed ? onConfirm() : setArmed(true))}
      onBlur={() => setArmed(false)}
      aria-live="polite"
      className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 ${mono} text-[10.5px] tracking-[0.2em] uppercase transition duration-200 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none lg:min-h-9 ${
        armed
          ? "border-red-300/50 bg-red-400/[0.06] text-red-200"
          : "border-white/[0.1] text-muted-foreground hover:border-white/25 hover:text-foreground"
      }`}
    >
      {armed ? t("game.forfeitConfirm") : label}
    </button>
  );
}

/** "How to play" / "Close" toggle for the help overlay. */
export function HelpButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const { t } = useI18n();
  return (
    <button type="button" onClick={onToggle} aria-expanded={open} className={puzzlePill}>
      {open ? t("game.close") : t("game.howToPlay")}
    </button>
  );
}

/** The "How … works" card both daily puzzles open from their header. */
export function HelpOverlay({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const { t } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-background/70 p-6 backdrop-blur-md"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="puzzle-help-title"
        className="max-h-[calc(100vh-3rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-border/60 bg-card p-8 shadow-2xl"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h3
            id="puzzle-help-title"
            className="mt-1 font-[family-name:var(--font-display)] text-2xl"
          >
            {title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-full border border-border/60 px-3 py-1 text-xs tracking-widest text-muted-foreground uppercase hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
          >
            {t("game.close")}
          </button>
        </div>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-sm text-muted-foreground">{children}</ul>
      </div>
    </div>
  );
}
