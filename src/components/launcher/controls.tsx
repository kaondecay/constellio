import { Minus, Plus } from "lucide-react";
import { useId, useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";

import { focusRing, mono, monoLabel } from "@/components/quiz/styles";
import { useI18n } from "@/lib/i18n";
import { share, stepNumber } from "@/lib/launcher";

/** One group of settings, open on the sky under a hairline: its label, with a live readout at the right. */
export function Panel({
  title,
  aside,
  order = 0,
  className = "",
  children,
}: {
  title: string;
  aside?: ReactNode;
  /** Place in the entrance order. */
  order?: number;
  className?: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div
      role="group"
      aria-labelledby={id}
      className={`console-in flex min-w-0 flex-col border-t border-white/[0.08] py-4 lg:py-[1.125rem] ${className}`}
      style={{ "--i": order } as React.CSSProperties}
    >
      <div className="mb-3 flex min-h-5 items-center justify-between gap-3">
        <h2 id={id} className={`${monoLabel} font-normal`}>
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </div>
  );
}

/**
 * Two sections side by side from sm up, with a hairline between them. The uneven columns make up for the gutter at the right, so the contents match.
 */
export function Pair({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`grid sm:grid-cols-2 lg:grid-cols-[calc(50%-0.75rem)_calc(50%+0.75rem)] lg:[&>*:nth-child(even)]:pr-6 sm:[&>*:nth-child(even)]:border-l sm:[&>*:nth-child(even)]:pl-5 sm:[&>*:nth-child(odd)]:pr-5 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * The readout at the right of a panel's title: a figure, or why a typed value
 * can't be used as it is. Up here, coming and going, it moves no control.
 */
export function PanelNote({
  id,
  tone = "muted",
  children,
}: {
  id?: string;
  tone?: "muted" | "data" | "warn" | "error";
  children: ReactNode;
}) {
  const tones = {
    muted: "text-muted-foreground",
    data: "text-baby-blue/90",
    warn: "text-amber-200/90",
    error: "text-[#fca5a5]",
  };
  return (
    <span
      id={id}
      role={tone === "warn" || tone === "error" ? "status" : undefined}
      className={`text-right text-xs leading-5 whitespace-nowrap tabular-nums ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

/**
 * The lit outline of a single choice. It lives inside the chosen button, so it
 * needs no measuring to be in the right place; when the choice moves,
 * `useSlide` plays it over from where it was.
 */
export function Thumb({ className = "inset-0 rounded-md" }: { className?: string }) {
  return (
    <span
      data-thumb=""
      aria-hidden="true"
      className={`console-lit pointer-events-none absolute origin-top-left ${className}`}
    />
  );
}

/** Slides the `Thumb` inside `ref` (transform only) whenever `chosen` changes. */
export function useSlide(ref: RefObject<HTMLElement | null>, chosen: unknown) {
  const last = useRef<{ chosen: unknown; x: number; y: number; w: number; h: number } | null>(null);
  useLayoutEffect(() => {
    const thumb = ref.current?.querySelector<HTMLElement>("[data-thumb]");
    const host = thumb?.parentElement;
    if (!thumb || !host) {
      last.current = null;
      return;
    }
    const from = last.current;
    const to = {
      chosen,
      x: host.offsetLeft,
      y: host.offsetTop,
      w: host.offsetWidth,
      h: host.offsetHeight,
    };
    last.current = to;
    if (!from || from.chosen === chosen || !to.w || !to.h || !from.w) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    thumb.animate(
      [
        {
          transform: `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${from.w / to.w}, ${from.h / to.h})`,
        },
        { transform: "none" },
      ],
      { duration: 240, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
    );
  });
}

export type SegmentOption<T> = {
  value: T;
  label: ReactNode;
  /** When the label alone doesn't say it ("5" for "5 min"). */
  name?: string;
  disabled?: boolean;
  /** Still selectable, but more than the pool holds. */
  faint?: boolean;
};

/** One choice out of a few short ones, in a hairline frame. */
export function Segmented<T extends string | number | boolean>({
  value,
  options,
  onChange,
  label,
  numeric = false,
  className = "",
}: {
  /** null: none of them (a custom value is in use). */
  value: T | null;
  options: SegmentOption<T>[];
  onChange: (v: T) => void;
  label: string;
  /** Set the options in the mono figures. */
  numeric?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useSlide(ref, value);
  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={`relative flex min-w-0 gap-0.5 rounded-lg border border-white/[0.08] p-0.5 ${className}`}
    >
      {options.map((o) => {
        const on = value === o.value;
        return (
          <button
            key={String(o.value)}
            type="button"
            disabled={o.disabled}
            aria-pressed={on}
            aria-label={o.name}
            title={o.name}
            onClick={() => onChange(o.value)}
            className={`relative inline-flex min-h-10 min-w-0 flex-auto items-center justify-center rounded-md px-1.5 text-[13px] whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:text-muted-foreground/40 lg:min-h-8 ${focusRing} ${
              numeric && typeof o.label === "number" ? `${mono} basis-0 tabular-nums` : ""
            } ${
              on
                ? "text-baby-blue"
                : `text-muted-foreground enabled:hover:bg-white/[0.03] enabled:hover:text-foreground ${o.faint ? "opacity-90" : ""}`
            }`}
          >
            {on ? <Thumb /> : null}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** A thin rule showing how much of the pool an option holds; `inner` marks a part it already contains. */
export function ShareRule({
  value,
  inner = 0,
  color = "bg-baby-blue",
  strong = false,
}: {
  value: number;
  inner?: number;
  color?: string;
  strong?: boolean;
}) {
  const fill = "absolute inset-0 origin-left transition-[transform,opacity] duration-500 ease-out";
  return (
    <span
      aria-hidden="true"
      className="relative block h-0.5 w-full overflow-hidden bg-white/[0.08]"
    >
      <span
        className={`${fill} ${color} ${strong ? "opacity-100" : "opacity-70"}`}
        style={{ transform: `scaleX(${value})` }}
      />
      {inner ? (
        <span
          className={`${fill} bg-background opacity-45`}
          style={{ transform: `scaleX(${inner})` }}
        />
      ) : null}
    </span>
  );
}

/**
 * An option that brings part of the pool: its name, how many items, and that
 * number as a share of the whole. `thumb` marks a single choice (the plate
 * slides); otherwise the tile itself lights up, as several can be on.
 */
export function PoolTile({
  on,
  label,
  name,
  n,
  figure,
  total,
  inner,
  color,
  thumb = false,
  onClick,
}: {
  on: boolean;
  label: ReactNode;
  /** Accessible name, when the label is drawn. */
  name?: string;
  /** null while the pool is loading. */
  n: number | null;
  /** Shown in place of the plain count. */
  figure?: ReactNode;
  total: number;
  inner?: number;
  color?: string;
  thumb?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={name}
      title={name}
      onClick={onClick}
      className={`relative flex min-w-0 flex-col items-stretch rounded-md px-2.5 pt-2 pb-2.5 text-left sm:px-3 ${focusRing} ${
        on && !thumb ? "console-tile console-lit" : "console-tile"
      } ${on ? "text-foreground" : "text-foreground/80 hover:text-foreground"}`}
    >
      {on && thumb ? <Thumb className="-inset-px rounded-md" /> : null}
      <span className="relative flex min-h-5 items-center gap-1.5 text-xs leading-tight sm:text-[13px]">
        {label}
      </span>
      <span
        className={`relative mt-1.5 mb-2.5 ${mono} text-base leading-none tabular-nums ${on ? "text-baby-blue" : "text-muted-foreground"}`}
      >
        {figure ?? n ?? "–"}
      </span>
      <span className="relative mt-auto">
        <ShareRule
          value={share(n ?? 0, total)}
          inner={share(inner ?? 0, total)}
          color={color}
          strong={on}
        />
      </span>
    </button>
  );
}

/**
 * The custom value: a line in the log that, once chosen, lights up and
 * holds a − number + field in place, so nothing below it moves.
 */
export function CustomNumber({
  on,
  onSelect,
  disabled = false,
  hint,
  text,
  onText,
  onStep,
  onCommit,
  valid,
  min = 1,
  max,
  fallback,
  label,
  unit,
  describedBy,
}: {
  on: boolean;
  onSelect: () => void;
  disabled?: boolean;
  /** The range it takes, shown until it is chosen. */
  hint: string;
  text: string;
  /** Free typing: the owner takes only what is valid. */
  onText: (text: string) => void;
  /** A press of − or +: always a valid number. */
  onStep: (n: number) => void;
  onCommit?: () => void;
  valid: boolean;
  min?: number;
  max: number;
  /** Where − and + start from when the text is no number. */
  fallback: number;
  label: string;
  unit?: string;
  /** Id of the note about an unusable value. */
  describedBy?: string;
}) {
  const { t } = useI18n();
  const step = (by: 1 | -1) => (
    <button
      type="button"
      aria-label={t(by === 1 ? "launch.more" : "launch.less")}
      disabled={valid && (by === 1 ? Number(text) >= max : Number(text) <= min)}
      // Keeps the field focused, so its blur doesn't rewrite the text first.
      onPointerDown={(e) => e.preventDefault()}
      onClick={() => onStep(stepNumber(text, by, { min, max, fallback }))}
      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-md text-baby-blue transition-colors hover:bg-white/[0.04] disabled:cursor-not-allowed disabled:text-muted-foreground/40 disabled:hover:bg-transparent lg:size-8 ${focusRing}`}
    >
      {by === 1 ? <Plus size={14} aria-hidden="true" /> : <Minus size={14} aria-hidden="true" />}
    </button>
  );
  return (
    <div
      className={`mt-2 flex min-w-0 items-center border-b transition-colors ${on ? "border-baby-blue/50" : "border-white/[0.08] hover:border-white/20"} ${disabled ? "pointer-events-none opacity-40" : ""}`}
    >
      <button
        type="button"
        disabled={disabled}
        aria-pressed={on}
        onClick={onSelect}
        className={`flex min-h-10 min-w-0 flex-1 items-center justify-between gap-3 rounded-md px-1 text-left text-[13px] lg:min-h-8 ${focusRing} ${
          on ? "text-baby-blue" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        {t("pt.custom")}
        {on ? null : <span className={`${mono} text-xs tabular-nums`}>{hint}</span>}
      </button>
      {on && !disabled ? (
        <div className="flex shrink-0 animate-in items-center fade-in-0 duration-200">
          {step(-1)}
          <input
            type="number"
            inputMode="numeric"
            min={min}
            max={max}
            step={1}
            autoFocus
            value={text}
            onChange={(e) => onText(e.target.value)}
            onBlur={onCommit}
            onKeyDown={(e) => {
              if (e.key === "Enter") onCommit?.();
            }}
            aria-invalid={!valid}
            aria-describedby={valid ? undefined : describedBy}
            aria-label={label}
            className={`no-spin h-10 w-12 scroll-mb-32 rounded-sm border-0 bg-transparent px-0 text-center ${mono} text-base tabular-nums ring-1 outline-none ring-inset sm:text-sm lg:h-7 ${
              valid
                ? "text-foreground ring-white/[0.12] focus:ring-baby-blue/70"
                : "text-[#fca5a5] ring-[#fca5a5]/70"
            }`}
          />
          {step(1)}
          {unit ? <span className="pr-2 pl-0.5 text-xs text-foreground/80">{unit}</span> : null}
        </div>
      ) : null}
    </div>
  );
}

/** A two-way choice shown as two drawings. */
export function ChoiceCards({
  value,
  options,
  onChange,
}: {
  value: boolean;
  options: { value: boolean; label: string; glyph: ReactNode }[];
  onChange: (v: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useSlide(ref, value);
  return (
    // Takes up whatever height its panel has to spare, the drawings staying centred.
    <div ref={ref} className="relative grid flex-1 grid-cols-2 gap-2">
      {options.map((o) => {
        const on = value === o.value;
        return (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.value)}
            className={`console-tile relative flex min-w-0 flex-col items-center justify-center gap-2 rounded-md px-2 pt-3.5 pb-2.5 text-center text-[13px] leading-snug ${focusRing} ${
              on ? "text-baby-blue" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {on ? <Thumb className="-inset-px rounded-md" /> : null}
            <span
              className={`relative block h-12 w-full max-w-28 transition-colors duration-200 ${on ? "text-baby-blue" : "text-muted-foreground"}`}
            >
              {o.glyph}
            </span>
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
