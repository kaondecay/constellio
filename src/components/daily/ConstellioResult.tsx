import type { ReactNode } from "react";

import { ResultPlate, Trail, type ResultRow } from "@/components/daily/ResultPlate";
import { CONSTELLIO } from "@/lib/constellio";
import { constellioScore, hopCount, pathThrough } from "@/lib/dailyGames";
import { useI18n } from "@/lib/i18n";

const mono = "font-[family-name:var(--font-mono)]";
const name = (c: string) => CONSTELLIO.names[c];

/**
 * Constellio's end-of-game summary, for the game and for the calendar's
 * replay. `optimal` is null only for a game still being played, whose shortest
 * path must stay hidden; `score` overrides today's rules with a saved score.
 */
export function ConstellioResult({
  chain,
  start,
  target,
  optimal,
  status,
  puzzleKey,
  hintUsed,
  score: savedScore,
  footer,
}: {
  chain: string[];
  start: string;
  target: string;
  optimal: string[] | null;
  status: "won" | "forfeited" | "unfinished";
  puzzleKey: string;
  hintUsed: boolean;
  score?: number | null;
  footer?: ReactNode;
}) {
  const { t } = useI18n();
  const won = status === "won";
  const solvedPath = pathThrough(new Set(chain), start, target);
  const path = solvedPath ?? chain;
  const steps = hopCount(path, start, target);
  const optimalLen = optimal ? hopCount(optimal, start, target) : null;
  const perfect = solvedPath !== null && steps === optimalLen;
  // Constellations guessed that ended up outside the connecting chain.
  const unused = solvedPath
    ? chain.filter((c) => !solvedPath.includes(c) && c !== start && c !== target)
    : [];
  const score =
    won && optimal
      ? (savedScore ?? constellioScore(chain, { start, target, optimal }, hintUsed))
      : null;

  const names = (codes: string[]) => codes.map(name).join(" → ");
  const hintNote = hintUsed ? ` (${t("hint.share")})` : "";
  const hops = `Constellio ${puzzleKey} · ${steps}/${optimalLen} ${t("win.hopsShare")}`;
  const share = !optimal
    ? undefined
    : status === "forfeited"
      ? `Constellio ${puzzleKey} · DNF\n${t("win.solutionLabel")}: ${names(optimal)}`
      : !won
        ? undefined
        : perfect
          ? `${hops} (${t("win.optimalShare")}) · ${score}/10${hintNote}\n${names(path)}`
          : `${hops} · ${score}/10${hintNote}\n${names(path)}\n${t("win.optimalLabel")}: ${names(optimal)}`;

  const rows: ResultRow[] = [];
  if (won) {
    rows.push({ label: t("result.path"), value: <Trail items={path.map(name)} /> });
    if (!perfect && optimal) {
      rows.push({ label: t("win.optimalLabel"), value: <Trail items={optimal.map(name)} /> });
    }
    if (hintUsed) {
      rows.push({
        label: t("hint.result"),
        value: <span className="font-serif text-base">{t("hint.resultPts")}</span>,
      });
    }
    if (unused.length > 0) {
      rows.push({
        label: t("result.offPath"),
        value: <span className="font-serif text-base">{unused.map(name).join(", ")}</span>,
      });
    }
  } else if (optimal) {
    rows.push({ label: t("win.solutionLabel"), value: <Trail items={optimal.map(name)} /> });
  }

  return (
    <ResultPlate
      solved={won}
      outcome={
        status === "forfeited"
          ? t("result.forfeited")
          : status === "unfinished"
            ? t(optimal ? "cal.status.unfinished" : "daily.status.playing")
            : perfect
              ? `${t("result.solved")} · ${t("win.optimalPath")}`
              : t("result.solved")
      }
      meta={puzzleKey}
      title={name(target)}
      titleClassName="font-serif tracking-normal text-[color:var(--star-cool)]"
      caption={t("result.from", { name: name(start) })}
      stats={[
        { label: t("result.hops"), value: status === "forfeited" ? "—" : steps },
        { label: t("win.optimalLabel"), value: optimalLen ?? "—" },
        { label: t("result.score"), value: score ?? "—", note: score === null ? undefined : "/10" },
      ]}
      rows={rows}
      share={share}
      footer={footer}
    />
  );
}

/** Hop log: every pick in order, numbered like an observing log. */
export function HopLog({
  chain,
  start,
  target,
  playing,
  className = "",
}: {
  chain: string[];
  start: string;
  target: string;
  /** Marks the latest pick and, before the first one, says what to do. */
  playing: boolean;
  className?: string;
}) {
  const { t } = useI18n();
  return (
    <section aria-label={t("game.log")} className={className}>
      <ol className="flex flex-wrap items-center justify-center gap-x-1 gap-y-2">
        {chain.map((code, i) => {
          const isStart = code === start;
          const isTarget = code === target;
          const latest = i === chain.length - 1 && i > 0 && playing;
          return (
            <li key={`${code}-${i}`} className="inline-flex items-center gap-1">
              <span
                className={`inline-flex items-baseline gap-2 rounded-full border px-3 py-1 backdrop-blur-sm ${
                  latest
                    ? "border-baby-blue/40 bg-baby-blue/[0.06]"
                    : "border-white/[0.08] bg-white/[0.02]"
                }`}
              >
                <span className={`${mono} text-[10.5px] text-muted-foreground/70 tabular-nums`}>
                  {String(i).padStart(2, "0")}
                </span>
                <span
                  className={`font-serif text-sm ${
                    isStart
                      ? "text-[color:var(--star-warm)]"
                      : isTarget
                        ? "text-[color:var(--star-cool)]"
                        : "text-foreground/90"
                  }`}
                >
                  {CONSTELLIO.names[code]}
                </span>
              </span>
              {i < chain.length - 1 ? (
                <span aria-hidden="true" className="text-muted-foreground/50">
                  ›
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
      {chain.length === 1 && playing ? (
        <p
          className={`mt-2 text-center ${mono} text-[10.5px] tracking-[0.12em] text-muted-foreground/60`}
        >
          {t("game.logEmpty")}
        </p>
      ) : null}
    </section>
  );
}
