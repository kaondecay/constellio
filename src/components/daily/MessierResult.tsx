import { useId, type ReactNode } from "react";

import { BandBadge, EXACT, band } from "@/components/daily/distanceBands";
import { ResultPlate, Trail } from "@/components/daily/ResultPlate";
import {
  HARD_GUESS_LIMIT,
  messierCounted,
  type Difficulty,
  type MessierObject,
} from "@/lib/dailyGames";
import { useI18n } from "@/lib/i18n";

export type Guess = { m: MessierObject; sep: number };

const deg = (sep: number) => `${sep.toFixed(1)}°`;
const mono = "font-[family-name:var(--font-mono)]";
/**
 * The revealed answer on the end screen: Starlight Gold with a soft warm
 * glow, never a distance-band colour (the bands grade guesses, not the target).
 */
const REVEAL_GOLD = "text-[#ffc547] [text-shadow:0_0_18px_rgba(255,197,71,0.45)]";

/**
 * Messier of the Day's end-of-game summary, for the game and for the
 * calendar's replay. `answer` is null only for a game still being played,
 * whose object must stay hidden.
 */
export function MessierResult({
  guesses,
  answer,
  status,
  difficulty,
  day,
  hintUsed,
  footer,
}: {
  guesses: Guess[];
  answer: MessierObject | null;
  status: "won" | "failed" | "forfeited" | "unfinished";
  difficulty: Difficulty;
  day: string;
  hintUsed: boolean;
  footer?: ReactNode;
}) {
  const { t } = useI18n();
  // Counted guesses include the hint penalty (once), on both difficulties.
  const counted = messierCounted(guesses.length, hintUsed);
  const penaltyNote = hintUsed ? ` (${guesses.length} ${t("hint.guessPenalty")})` : "";
  const share =
    answer && status !== "unfinished"
      ? `Messier of the Day ${day} · ${difficulty.toUpperCase()} · ${
          status === "won"
            ? `M${answer.n} in ${counted}`
            : status === "failed"
              ? `X/${HARD_GUESS_LIMIT}`
              : "DNF"
        }${penaltyNote}${guesses.length ? `\n${guesses.map((g) => deg(g.sep)).join(" → ")}` : ""}`
      : undefined;

  return (
    <ResultPlate
      solved={status === "won"}
      outcome={
        status === "won"
          ? t("result.solved")
          : status === "failed"
            ? t("result.failed")
            : status === "forfeited"
              ? t("result.forfeited")
              : t(answer ? "cal.status.unfinished" : "daily.status.playing")
      }
      meta={`${day} · ${difficulty.toUpperCase()}`}
      title={answer ? `M${answer.n}` : "M?"}
      titleClassName={`${mono} font-medium tracking-[0.02em] ${
        answer ? REVEAL_GOLD : "text-muted-foreground"
      }`}
      caption={answer?.pos}
      stats={[
        {
          label: t("result.guesses"),
          value: counted,
          note: `${difficulty === "hard" ? `/${HARD_GUESS_LIMIT}` : ""}${penaltyNote}` || undefined,
        },
        { label: t("result.firstGuess"), value: guesses.length ? deg(guesses[0].sep) : "—" },
      ]}
      rows={[
        ...(hintUsed ? [{ label: t("hint.result"), value: t("hint.resultGuesses") }] : []),
        ...(guesses.length
          ? [
              {
                label: t("result.trail"),
                value: (
                  <Trail
                    items={guesses.map((g) => (
                      <span
                        key={g.m.n}
                        className={`whitespace-nowrap ${mono} text-sm ${
                          g.m.n === answer?.n ? REVEAL_GOLD : "text-foreground/90"
                        }`}
                      >
                        M{g.m.n}
                        <span className="ml-1 text-xs text-muted-foreground">{deg(g.sep)}</span>
                      </span>
                    ))}
                  />
                ),
              },
            ]
          : []),
      ]}
      share={share}
      footer={footer}
    />
  );
}

/**
 * The guess log: an observing-log table, newest first, with each object's
 * catalogue position and its angular distance to the target. A thin rule on
 * the left and the distance carry the band colour. (The closest miss is
 * read out once, in the summary at the top.)
 */
export function GuessLog({ guesses, answer }: { guesses: Guess[]; answer: number | null }) {
  const { t } = useI18n();
  const titleId = useId();
  const th = `py-2 font-normal ${mono} text-[10.5px] tracking-[0.2em] text-muted-foreground/70 uppercase`;
  return (
    <section aria-labelledby={titleId}>
      <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.12] pb-2">
        <h2
          id={titleId}
          className={`${mono} text-[10.5px] tracking-[0.28em] text-primary/80 uppercase`}
        >
          {t("messier.log")}
        </h2>
        <span
          className={`${mono} text-[10.5px] tracking-[0.14em] text-muted-foreground tabular-nums`}
        >
          {String(guesses.length).padStart(2, "0")}
        </span>
      </div>
      {guesses.length === 0 ? (
        <p className={`py-4 ${mono} text-[11px] tracking-[0.08em] text-muted-foreground/70`}>
          {t("messier.logEmpty")}
        </p>
      ) : (
        <table className={`w-full ${mono} text-[13px] tabular-nums`}>
          <caption className="sr-only">{t("messier.log")}</caption>
          <thead>
            <tr className="border-b border-white/[0.08] text-left">
              <th scope="col" className={`${th} w-10 pl-3`}>
                #
              </th>
              <th scope="col" className={th}>
                {t("messier.col.object")}
              </th>
              <th scope="col" className={`${th} hidden sm:table-cell`}>
                {t("messier.col.ra")}
              </th>
              <th scope="col" className={`${th} hidden sm:table-cell`}>
                {t("messier.col.dec")}
              </th>
              <th scope="col" className={`${th} text-right`}>
                {t("messier.col.sep")}
              </th>
            </tr>
          </thead>
          <tbody>
            {guesses
              .map((g, i) => ({ ...g, i }))
              .reverse()
              .map((g) => {
                const found = g.m.n === answer;
                const b = found ? EXACT : band(g.sep);
                return (
                  <tr
                    key={g.m.n}
                    className="border-b border-white/[0.06]"
                    style={found ? { background: b.tint } : undefined}
                  >
                    <td
                      className="py-2.5 pl-3 text-muted-foreground/70"
                      style={{ boxShadow: `inset 2px 0 0 ${b.line}` }}
                    >
                      {String(g.i + 1).padStart(2, "0")}
                    </td>
                    <td className="py-2.5 text-foreground">M{g.m.n}</td>
                    <td className="hidden py-2.5 text-muted-foreground sm:table-cell">
                      {g.m.raText}
                    </td>
                    <td className="hidden py-2.5 text-muted-foreground sm:table-cell">
                      {g.m.decText}
                    </td>
                    <td className="py-2 pr-1 text-right whitespace-nowrap">
                      <BandBadge b={b} value={deg(g.sep)} />
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      )}
    </section>
  );
}
