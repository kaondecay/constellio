import * as Tabs from "@radix-ui/react-tabs";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock, Minus, X } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";

import { PageShell } from "@/components/PageShell";
import {
  btnGhost,
  btnPrimary,
  focusRing,
  mono,
  monoLabel,
  RIGHT,
  segment,
  segmentTrack,
  WRONG,
} from "@/components/quiz/styles";
import { Figure } from "@/components/skygym/Figure";
import { ReviewDialog } from "@/components/skygym/ReviewDialog";
import { ScoreRing } from "@/components/skygym/ScoreRing";
import { useGymText } from "@/components/skygym/text";
import { TIER_COLOR, TierBadge } from "@/components/skygym/TierBadge";
import type { FinishedRound } from "@/components/skygym/Trainer";
import { homeTier, SKY_GYM_TIERS, type SkyGymMode } from "@/data/skyGymTiers";
import {
  breakdown,
  bucketResults,
  BUCKETS,
  DEFAULT_BUCKET,
  formatClock,
  resultsOf,
  scoreBand,
  scoreNote,
  summarize,
  type Bucket,
  type Miss,
  type Question,
  type Result,
} from "@/lib/skyGym";
import { itemSeparation } from "@/lib/skyGymCatalog";

export function Summary({
  mode,
  questions,
  result,
  timed,
  onRetryMissed,
  onAgain,
  onSettings,
}: {
  mode: SkyGymMode;
  questions: Question[];
  result: FinishedRound;
  timed: boolean;
  onRetryMissed: (targets: string[]) => void;
  onAgain: () => void;
  onSettings: () => void;
}) {
  const { t } = useGymText(mode);
  const { score, total, percent, missed } = summarize(questions, result.replies);
  const count = (outcome: Miss["outcome"]) => missed.filter((m) => m.outcome === outcome).length;
  const [wrong, skipped, timedOut] = [count("wrong"), count("skipped"), count("timedOut")];
  const band = scoreBand(score, total);
  const [tab, setTab] = useState<Bucket>(DEFAULT_BUCKET);
  const buckets = useMemo(
    () => bucketResults(resultsOf(questions, result.replies)),
    [questions, result],
  );
  // Always by the objects' own tiers, whatever difficulty was played.
  const tiers = breakdown(questions, result.replies, SKY_GYM_TIERS, (id) => homeTier(mode, id));

  return (
    <PageShell
      eyebrow={t(mode === "constellations" ? "nav.gym.constellations" : "nav.gym.messiers")}
      title={t(result.timedOut ? "gym.timeUp" : "gym.done")}
    >
      <div className="grid items-center gap-x-10 gap-y-6 border-y border-white/[0.08] py-7 md:grid-cols-[auto_minmax(0,1fr)]">
        <ScoreRing
          score={score}
          wrong={wrong}
          unanswered={skipped + timedOut}
          percent={percent}
          label={`${t("gym.score")}: ${score} / ${total}, ${percent}%`}
        />
        <div className="min-w-0">
          <h2
            className={`text-2xl font-semibold tracking-[-0.02em] md:text-3xl ${
              band === "perfect" ? "text-primary" : "text-foreground"
            }`}
          >
            {t(`gym.band.${band}`)}
          </h2>
          <p className="mt-1.5 max-w-prose text-[15px] leading-relaxed text-muted-foreground">
            {t(scoreNote(band, buckets.wrong.length, buckets.skipped.length))}
          </p>
          <dl className="mt-4 flex flex-wrap gap-2">
            <Pill label={t("pt.correct")} value={score} className={RIGHT} />
            <Pill
              label={t("gym.missed")}
              value={missed.length}
              className={missed.length ? WRONG : undefined}
            />
            {skipped ? <Pill label={t("gym.stat.ofSkipped")} value={skipped} /> : null}
            {timedOut ? <Pill label={t("gym.stat.ofTimedOut")} value={timedOut} /> : null}
            {skipped || timedOut ? null : <Pill label={t("gym.stat.skipped")} value={0} />}
            <Pill label={t("gym.stat.accuracy")} value={`${percent}%`} />
            {timed ? (
              <Pill
                label={t("gym.stat.time")}
                value={formatClock(result.seconds)}
                className="text-baby-blue"
              />
            ) : null}
          </dl>
          {tiers.length > 1 ? (
            <div className="mt-5">
              <h3 className={monoLabel}>{t("gym.byTier")}</h3>
              <dl className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(6.5rem,1fr))] gap-x-4 gap-y-3">
                {tiers.map(({ group, score: right, total: asked }) => (
                  <div key={group} className="flex min-w-0 flex-col-reverse justify-end gap-1.5">
                    <div aria-hidden="true" className="h-1 rounded-full bg-white/[0.08]">
                      <div
                        className="h-1 rounded-full"
                        style={{
                          width: `${(right / asked) * 100}%`,
                          backgroundColor: TIER_COLOR[group],
                        }}
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
                      <dt className="min-w-0 text-muted-foreground">{t(`pb.diff.${group}`)}</dt>
                      <dd className={`${mono} text-foreground tabular-nums`}>
                        {right}/{asked}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {missed.length ? (
          <button
            type="button"
            onClick={() => onRetryMissed(missed.map((m) => m.target))}
            className={btnPrimary}
          >
            {t("gym.retryMissed", { n: missed.length })}
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </button>
        ) : null}
        <button type="button" onClick={onAgain} className={missed.length ? btnGhost : btnPrimary}>
          {t("gym.again")}
        </button>
        <button type="button" onClick={onSettings} className={btnGhost}>
          {t("pt.change")}
        </button>
        <Link to="/sky-gym" className={btnGhost}>
          {t("gym.back")}
        </Link>
      </div>

      <Tabs.Root value={tab} onValueChange={(v) => setTab(v as Bucket)} className="pt-4">
        <h2 className="sr-only">{t("gym.results")}</h2>
        <Tabs.List
          aria-label={t("gym.results")}
          className={`${segmentTrack} grid-cols-3 sm:max-w-md`}
        >
          {BUCKETS.map((bucket) => (
            <Tabs.Trigger key={bucket} value={bucket} className={segment(tab === bucket)}>
              <span>
                {t(`gym.tab.${bucket}`)}{" "}
                <span className={`${mono} text-[11.5px] tabular-nums opacity-75`}>
                  ({buckets[bucket].length})
                </span>
              </span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {BUCKETS.map((bucket) => (
          <Tabs.Content key={bucket} value={bucket} className={`mt-4 rounded-xl ${focusRing}`}>
            {buckets[bucket].length ? (
              <ul className="grid gap-3 md:grid-cols-2">
                {buckets[bucket].map((item) => (
                  <ResultCard key={item.target} mode={mode} result={item} />
                ))}
              </ul>
            ) : (
              <p className="surface flex items-center justify-center gap-2 px-4 py-6 text-center text-sm text-muted-foreground">
                {bucket === "wrong" ? (
                  <Check size={15} aria-hidden="true" className={`shrink-0 ${RIGHT}`} />
                ) : null}
                {t(`gym.tab.${bucket}.empty`)}
              </p>
            )}
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </PageShell>
  );
}

function Pill({
  label,
  value,
  className = "text-foreground",
}: {
  label: string;
  value: ReactNode;
  className?: string;
}) {
  return (
    <div className="flex items-baseline gap-2 rounded-full border border-white/[0.1] bg-white/[0.02] px-3 py-1">
      <dt className="text-[12.5px] text-muted-foreground">{label}</dt>
      <dd className={`${mono} text-sm tabular-nums ${className}`}>{value}</dd>
    </div>
  );
}

const OUTCOME = {
  correct: { key: "pt.correct", icon: Check, tone: RIGHT },
  wrong: { key: "pt.wrong", icon: X, tone: WRONG },
  skipped: { key: "gym.skipped", icon: Minus, tone: "text-muted-foreground" },
  timedOut: { key: "gym.timedOut", icon: Clock, tone: "text-amber-200/85" },
} as const;

/** Hydra touches 14 constellations; the rest of a long list is only counted. */
const NEIGHBOURS_SHOWN = 6;

/** One item of the round: what it is, how hard, where it lies and what was answered. */
function ResultCard({ mode, result }: { mode: SkyGymMode; result: Result }) {
  const { t, lang, catalog, typeName, degrees } = useGymText(mode);
  const { target, given, outcome } = result;
  const { key, icon: Icon, tone } = OUTCOME[outcome];
  const facts = catalog.facts(target);
  const host = catalog.host(target);
  const type = typeName(target);
  const secondName =
    catalog.commonName(target, lang) ?? (lang === "ro" ? catalog.romanianName(target) : null);
  return (
    <li className="surface group/card relative flex min-w-0 flex-col p-4 transition-colors hover:border-baby-blue/35">
      <div className="flex min-w-0 gap-4">
        <Figure
          codes={catalog.figures(target)}
          mark={mode === "messiers" ? catalog.position(target) : undefined}
          label={t("gym.figure", { name: host ?? catalog.label(target) })}
          className="size-24 shrink-0 self-start rounded-xl border border-white/[0.07] bg-background/60"
        />
        <div className="min-w-0 flex-1">
          <p className={`flex items-center gap-1.5 text-xs font-medium ${tone}`}>
            <Icon size={13} strokeWidth={2.5} aria-hidden="true" />
            {t(key)}
          </p>
          <h3 className="mt-0.5 text-lg leading-tight font-semibold text-foreground">
            {catalog.label(target)}
            {mode === "constellations" ? (
              <span className={`ml-2 ${mono} text-xs font-normal text-muted-foreground`}>
                {target}
              </span>
            ) : null}
          </h3>
          {secondName ? (
            <p className="text-[13px] leading-snug text-foreground/80">{secondName}</p>
          ) : null}
          <div className="mt-2 flex flex-wrap gap-1.5">
            <TierBadge tier={homeTier(mode, target)} />
            {type ? (
              <span className="inline-flex items-center rounded-full border border-white/[0.12] px-2 py-0.5 text-[11px] whitespace-nowrap text-foreground/80">
                {type}
              </span>
            ) : null}
          </div>
          {host ? <p className="mt-2 text-[13px] text-muted-foreground">{host}</p> : null}
        </div>
      </div>

      {facts ? (
        <div className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
          <p>
            {t(`gym.fact.${facts.sky}`)},{" "}
            {t("gym.fact.dec", { d: `${facts.dec < 0 ? "−" : "+"}${Math.abs(facts.dec)}` })}
          </p>
          <p>
            {t("gym.fact.neighbours", { n: facts.neighbours.length })}:{" "}
            {(facts.neighbours.length <= NEIGHBOURS_SHOWN + 1
              ? facts.neighbours
              : [
                  ...facts.neighbours.slice(0, NEIGHBOURS_SHOWN),
                  t("gym.fact.more", { n: facts.neighbours.length - NEIGHBOURS_SHOWN }),
                ]
            ).join(", ")}
          </p>
        </div>
      ) : null}

      <div className="mt-auto pt-3">
        <dl className="grid grid-cols-2 gap-x-4 border-t border-white/[0.07] pt-3 text-sm">
          <div className="min-w-0">
            <dt className="text-xs text-muted-foreground">{t("gym.yourAnswer")}</dt>
            <dd
              className={outcome === "correct" ? RIGHT : given ? WRONG : "text-muted-foreground"}
            >
              {given ? catalog.label(given) : t("gym.noAnswer")}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs text-muted-foreground">{t("gym.correctAnswer")}</dt>
            <dd className={RIGHT}>{catalog.label(target)}</dd>
          </div>
        </dl>
        {given && given !== target && mode === "messiers" ? (
          <p className="mt-2 text-[13px] text-foreground/80">
            {t("gym.guessAway", {
              name: catalog.label(given),
              d: degrees(itemSeparation(catalog, target, given)),
            })}
          </p>
        ) : null}
        <ReviewDialog mode={mode} result={result} />
      </div>
    </li>
  );
}
