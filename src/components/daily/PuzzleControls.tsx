import { Link } from "@tanstack/react-router";
import { ArrowLeft, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import type { Difficulty } from "@/lib/dailyGames";
import { useI18n } from "@/lib/i18n";

export type { Difficulty } from "@/lib/dailyGames";

const mono = "font-[family-name:var(--font-mono)]";
const focusRing =
  "focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";

/** The quiet pill shared by the header controls of the daily puzzles. */
export const puzzlePill = `inline-flex min-h-11 items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 ${mono} text-[10.5px] tracking-[0.2em] text-muted-foreground uppercase backdrop-blur-md transition duration-200 hover:border-white/[0.2] hover:text-foreground lg:min-h-8 lg:px-3.5 ${focusRing}`;

/** Starlight Gold pill for a game's one primary action (Hop, Guess). */
export const puzzlePrimary = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#ffc547]/50 bg-[#ffc547]/10 px-6 ${mono} text-[11px] font-medium tracking-[0.22em] text-[#ffc547] uppercase transition duration-200 hover:border-[#ffc547]/80 hover:bg-[#ffc547]/[0.18] disabled:pointer-events-none disabled:opacity-40 lg:min-h-10 ${focusRing}`;

/**
 * The compact bar above both games: a way back to the hub on the left, an
 * optional log line in the middle (wide screens), and the game controls on
 * the right.
 */
export function PuzzleTopBar({ log, children }: { log?: ReactNode; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <header className="relative z-10 flex items-center justify-between gap-2 px-4 pt-2 sm:gap-3 md:px-10 md:pt-3">
      <Link
        to="/daily-puzzles"
        className={`inline-flex min-h-11 items-center gap-2 rounded-full px-1 ${mono} text-[10.5px] tracking-[0.2em] text-muted-foreground uppercase transition hover:text-foreground lg:min-h-8 ${focusRing}`}
      >
        <ArrowLeft size={13} aria-hidden="true" />
        <span className="hidden sm:inline">{t("result.back")}</span>
        <span className="sr-only sm:hidden">{t("result.back")}</span>
      </Link>
      {log ? (
        <p
          className={`pointer-events-none absolute left-1/2 hidden -translate-x-1/2 ${mono} text-[10.5px] tracking-[0.28em] text-muted-foreground/70 uppercase tabular-nums lg:block`}
        >
          {log}
        </p>
      ) : null}
      <div className="flex items-center gap-1.5 sm:gap-2">{children}</div>
    </header>
  );
}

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
      className="relative inline-grid h-11 grid-cols-2 rounded-full border border-white/[0.1] bg-white/[0.03] p-[3px] backdrop-blur-md lg:h-8"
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
        className="absolute top-[3px] bottom-[3px] left-[3px] w-[calc(50%-3px)] rounded-full border border-primary/55 bg-primary/[0.12] transition-transform duration-300 ease-out motion-reduce:transition-none"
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
            className={`relative z-10 min-w-16 rounded-full px-2 sm:min-w-[4.5rem] sm:px-3 ${mono} text-[10.5px] tracking-[0.2em] uppercase transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none ${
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
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 ${mono} text-[10.5px] tracking-[0.2em] uppercase transition duration-200 lg:min-h-10 ${focusRing} ${
        armed
          ? "border-red-300/50 bg-red-400/[0.06] text-red-200"
          : "border-white/[0.08] text-muted-foreground hover:border-white/25 hover:text-foreground"
      }`}
    >
      {armed ? (
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-red-300 motion-safe:animate-pulse"
        />
      ) : null}
      {armed ? t("game.forfeitConfirm") : label}
    </button>
  );
}

/**
 * The constellation-lines hint. Before it is taken it works like Forfeit:
 * the label states the penalty, the first tap arms it and the second
 * commits, so a stray tap on a phone costs nothing. Once taken it becomes a
 * plain show / hide switch for the lines; that switch never charges again.
 */
export function HintButton({
  used,
  linesOn,
  label,
  confirmLabel,
  onActivate,
  onToggleLines,
  disabled = false,
  disabledLabel,
}: {
  used: boolean;
  linesOn: boolean;
  label: string;
  confirmLabel: string;
  onActivate: () => void;
  onToggleLines: () => void;
  disabled?: boolean;
  disabledLabel?: string;
}) {
  const { t } = useI18n();
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const id = window.setTimeout(() => setArmed(false), 4000);
    return () => window.clearTimeout(id);
  }, [armed]);

  const base = `inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-left ${mono} text-[10.5px] tracking-[0.14em] uppercase transition duration-200 lg:min-h-10 ${focusRing}`;

  if (used) {
    return (
      <button
        type="button"
        aria-pressed={linesOn}
        onClick={onToggleLines}
        className={`${base} border-baby-blue/30 text-baby-blue/90 hover:border-baby-blue/60`}
      >
        <span
          aria-hidden="true"
          className={`size-1.5 rounded-full ${linesOn ? "bg-baby-blue" : "border border-baby-blue/70"}`}
        />
        {linesOn ? t("hint.hideLines") : t("hint.showLines")}
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        if (!armed) return setArmed(true);
        setArmed(false);
        onActivate();
      }}
      onBlur={() => setArmed(false)}
      aria-live="polite"
      className={`${base} disabled:cursor-not-allowed disabled:opacity-50 ${
        armed
          ? "border-[#ffc547]/60 bg-[#ffc547]/[0.08] text-[#ffc547]"
          : "border-white/[0.08] text-muted-foreground hover:border-white/25 hover:text-foreground"
      }`}
    >
      {armed ? (
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-[#ffc547] motion-safe:animate-pulse"
        />
      ) : null}
      {disabled && disabledLabel ? disabledLabel : armed ? confirmLabel : label}
    </button>
  );
}

/** "How to play" / "Close" toggle for the help overlay. */
export function HelpButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      // Tighter on phones, so it stays on one line beside the other controls.
      className={`${puzzlePill} max-sm:px-2 max-sm:tracking-[0.08em]`}
    >
      <span aria-hidden="true" className="hidden text-baby-blue/80 sm:inline">
        ?
      </span>
      {open ? t("game.close") : t("game.howToPlay")}
    </button>
  );
}

/**
 * The "How … works" sheet both daily puzzles open from their header: a glass
 * panel floating over the sky, with a mono eyebrow and a hairline list.
 */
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
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-background/70 p-4 backdrop-blur-md sm:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="puzzle-help-title"
        className="scroll-dark relative max-h-[calc(100vh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/[0.1] bg-popover/95 px-6 pt-6 pb-7 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:px-8 sm:pt-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={`${mono} text-[10.5px] tracking-[0.28em] text-primary/80 uppercase`}>
              {t("game.howToPlay")}
            </p>
            <h2
              id="puzzle-help-title"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em]"
            >
              {title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t("game.close")}
            className={`-mt-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-muted-foreground transition hover:border-white/25 hover:text-foreground lg:size-9 ${focusRing}`}
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
        <ul className="mt-5 space-y-0 border-t border-white/[0.08] text-sm leading-relaxed text-muted-foreground [&>li]:relative [&>li]:border-b [&>li]:border-white/[0.06] [&>li]:py-3 [&>li]:pl-5 [&>li]:before:absolute [&>li]:before:top-[1.15rem] [&>li]:before:left-0 [&>li]:before:size-1 [&>li]:before:rounded-full [&>li]:before:bg-baby-blue/50">
          {children}
        </ul>
      </div>
    </div>
  );
}
