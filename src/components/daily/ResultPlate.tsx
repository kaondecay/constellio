import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Share2 } from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";

import { puzzlePrimary } from "@/components/daily/PuzzleControls";
import { useI18n } from "@/lib/i18n";
import { useSkyClock } from "@/lib/skyClock";

const mono = "font-[family-name:var(--font-mono)]";

export type ResultStat = { label: string; value: ReactNode; note?: ReactNode };
export type ResultRow = { label: string; value: ReactNode };

/**
 * End-of-game summary shared by Constellio and Messier of the Day: an open
 * atlas plate (hairline rules, corner ticks, no card) with the outcome, the
 * target (Fraunces for a constellation, by default), monospace readings and the share / next-sky /
 * back controls. Stats share the row in equal columns (Constellio passes three,
 * Messier two).
 */
export function ResultPlate({
  solved,
  outcome,
  meta,
  title,
  titleClassName = "font-serif tracking-normal",
  caption,
  stats,
  rows,
  share,
  footer,
}: {
  solved: boolean;
  outcome: string;
  meta: string;
  title: ReactNode;
  titleClassName?: string;
  caption?: ReactNode;
  stats: ResultStat[];
  rows: ResultRow[];
  /** The text the share button copies; no button without it. */
  share?: string;
  /** In place of the countdown and the link back to the hub. */
  footer?: ReactNode;
}) {
  const { t } = useI18n();
  const { left } = useSkyClock();
  const [copied, setCopied] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  async function onShare() {
    if (!share) return;
    try {
      await navigator.clipboard.writeText(share);
      setCopied(true);
    } catch {
      // Clipboard blocked (insecure context or denied): leave the label as is.
    }
  }

  return (
    <section
      aria-labelledby={titleId}
      className="relative mt-4 w-full border-t border-white/[0.12] pt-5"
    >
      {/* Plate corner ticks on the top rule. */}
      <span aria-hidden="true" className="absolute top-0 left-0 h-2 w-px bg-white/30" />
      <span aria-hidden="true" className="absolute top-0 right-0 h-2 w-px bg-white/30" />

      <div
        className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 ${mono} text-[10.5px] tracking-[0.28em] uppercase`}
      >
        <p
          className={`flex items-center gap-2 ${solved ? "text-primary" : "text-muted-foreground"}`}
        >
          <span
            aria-hidden="true"
            className={`size-1.5 shrink-0 rounded-full ${
              solved
                ? "bg-primary shadow-[0_0_8px_var(--gold-glow)]"
                : "border border-muted-foreground/70"
            }`}
          />
          {outcome}
        </p>
        <p className="text-muted-foreground/60 tabular-nums">{meta}</p>
      </div>

      <h2 id={titleId} className={`mt-3 text-3xl leading-tight md:text-4xl ${titleClassName}`}>
        {title}
      </h2>
      {caption ? (
        <p
          className={`mt-1 ${mono} text-[11px] tracking-[0.08em] text-muted-foreground tabular-nums`}
        >
          {caption}
        </p>
      ) : null}

      <dl
        className="mt-5 grid border-y border-white/[0.08]"
        style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex min-w-0 flex-col justify-between gap-1 border-l border-white/[0.08] px-3 py-3 first:border-l-0 first:pl-0 sm:px-5"
          >
            <dt
              className={`${mono} text-[10.5px] leading-snug tracking-[0.18em] text-muted-foreground/70 uppercase`}
            >
              {s.label}
            </dt>
            <dd className={`${mono} text-lg text-foreground tabular-nums sm:text-xl`}>
              {s.value}
              {s.note ? <span className="ml-1 text-xs text-muted-foreground">{s.note}</span> : null}
            </dd>
          </div>
        ))}
      </dl>

      {rows.length > 0 ? (
        <dl className="divide-y divide-white/[0.06] border-b border-white/[0.08]">
          {rows.map((r) => (
            <div key={r.label} className="grid gap-1.5 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt
                className={`${mono} text-[10.5px] tracking-[0.18em] text-muted-foreground/70 uppercase sm:pt-1`}
              >
                {r.label}
              </dt>
              <dd className="min-w-0 text-sm text-foreground/90">{r.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        {share ? (
          <button type="button" onClick={onShare} className={puzzlePrimary}>
            {copied ? (
              <Check size={13} aria-hidden="true" />
            ) : (
              <Share2 size={13} aria-hidden="true" />
            )}
            <span aria-live="polite">{copied ? t("result.copied") : t("result.share")}</span>
          </button>
        ) : null}
        {footer ?? (
          <>
            <p
              className={`order-last w-full ${mono} text-xs tracking-[0.12em] text-baby-blue/80 tabular-nums sm:order-none sm:w-auto`}
            >
              {t("daily.next", { t: left })}
            </p>
            <Link
              to="/daily-puzzles"
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-1 ${mono} text-[11px] tracking-[0.18em] text-muted-foreground uppercase transition hover:text-foreground lg:min-h-9 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none`}
            >
              <ArrowLeft size={13} aria-hidden="true" />
              {t("result.back")}
            </Link>
          </>
        )}
      </div>
    </section>
  );
}

/** Names joined by a muted chevron, in the constellation serif. */
export function Trail({ items }: { items: ReactNode[] }) {
  return (
    <span className="font-serif text-base leading-relaxed">
      {items.map((item, i) => (
        <span key={i}>
          {item}
          {i < items.length - 1 ? (
            <span aria-hidden="true" className="mx-1.5 text-muted-foreground/60">
              ›
            </span>
          ) : null}
        </span>
      ))}
    </span>
  );
}
