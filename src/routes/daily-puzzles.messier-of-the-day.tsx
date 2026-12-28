import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { useCallback, useEffect, useId, useMemo, useState } from "react";
import { ConstellioGlobe } from "@/components/constellio/Globe";
import { BandBadge, BandLegend, EXACT, band } from "@/components/daily/distanceBands";
import {
  DifficultyToggle,
  ForfeitButton,
  HelpButton,
  HintButton,
  HelpOverlay,
  PuzzleTopBar,
  puzzlePrimary,
} from "@/components/daily/PuzzleControls";
import { ResultPlate, Trail } from "@/components/daily/ResultPlate";
import { StreakBadge } from "@/components/daily/StreakBadge";
import { Starfield } from "@/components/Starfield";
import {
  EASY_MESSIERS,
  HARD_GUESS_LIMIT,
  MESSIER,
  MESSIER_HINT_PENALTY,
  loadMessierGame,
  messierAnswer,
  messierCounted,
  messierHintAvailable,
  messierOutOfGuesses,
  separation,
  utcDayKey,
  type Difficulty,
  type MessierObject as M,
} from "@/lib/dailyGames";
import { keepMessierGame, useDailyAttemptSync } from "@/lib/dailyAttemptStore";
import { useRecordDailyWin } from "@/lib/dailyStreakStore";
import { useI18n } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/daily-puzzles/messier-of-the-day")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/daily-puzzles/messier-of-the-day") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/daily-puzzles/messier-of-the-day") },
      { title: "Messier of the Day · Constellio" },
      {
        name: "description",
        content: "Guess the hidden Messier object of the day using angular separations on the sky.",
      },
      { property: "og:title", content: "Messier of the Day · Constellio" },
      {
        property: "og:description",
        content:
          "A daily Messier hunt: every guess tells you how far you are from the mystery object.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MessierOfTheDay,
});

const deg = (sep: number) => `${sep.toFixed(1)}°`;
const mono = "font-[family-name:var(--font-mono)]";
/**
 * The revealed answer on the end screen: Starlight Gold with a soft warm
 * glow, never a distance-band colour (the bands grade guesses, not the target).
 */
const REVEAL_GOLD = "text-[#ffc547] [text-shadow:0_0_18px_rgba(255,197,71,0.45)]";

const DIFFICULTY_KEY = "messier:difficulty";

type Guess = { m: M; sep: number };

// The Easy pool (EASY_MESSIERS), the Hard guess limit and the daily pick
// live in src/lib/dailyGames.ts (messierAnswer).
// Specific overrides for Hard mode dates (format: "YYYY-MM-DD": MessierNumber)
/*export const HARD_SCHEDULE: Record<string, number> = {
  "2026-12-01": , 
  "2026-12-02": , 
  "2026-12-03": ,
  "2026-12-04": ,
  "2026-12-05": ,
  "2026-12-06": ,
  "2026-12-07": ,
  "2026-12-08": ,
  "2026-12-09": ,
  "2026-12-10": ,
  "2026-12-11": ,
  "2026-12-12": ,
  "2026-12-13": ,
  "2026-12-14": ,
  "2026-12-15": ,
  "2026-12-16": ,
  "2026-12-17": ,
  "2026-12-18": ,
  "2026-12-19": ,
  "2026-12-20": ,
  "2026-12-21": ,
  "2026-12-22": ,
  "2026-12-23": ,
  "2026-12-24": ,
  "2026-12-25": ,
  "2026-12-26": ,
  "2026-12-27": ,
  "2026-12-28": ,
  "2026-12-29": ,
  "2026-12-30": ,
  "2026-12-31": 
,
  const answer = useMemo(() => {
    // If Hard mode has a manual pick scheduled for today's date, use it:
    if (difficulty === "hard" && HARD_SCHEDULE[key]) {
      const scheduled = MESSIER.find((m) => m.n === HARD_SCHEDULE[key]);
      if (scheduled) return scheduled;
    }

    const pool =
      difficulty === "easy" ? MESSIER.filter((m) => EASY_MESSIERS.includes(m.n)) : MESSIER;
    return pool[stringSeed(`messier-${difficulty}-${key}`) % pool.length];
  }, [key, difficulty]);

};*/

/**
 * Today's guesses are saved per difficulty (`messier:game:<difficulty>`, see
 * src/lib/dailyGames.ts) so a reload doesn't wipe the game or let the day's
 * object be hunted again from scratch. Only the Messier numbers are kept;
 * separations are recomputed from the catalogue.
 */
function MessierOfTheDay() {
  const { t } = useI18n();
  const key = useMemo(() => utcDayKey(), []);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  useEffect(() => {
    const saved = window.localStorage.getItem(DIFFICULTY_KEY);
    if (saved === "easy" || saved === "hard") setDifficulty(saved);
  }, []);
  const answer = useMemo(() => messierAnswer(difficulty, key), [key, difficulty]);
  const [guesses, setGuesses] = useState<Guess[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"playing" | "won" | "forfeited" | "failed">("playing");
  const [showHelp, setShowHelp] = useState(false);
  // Lines hint: `hintUsed` is saved with the game and adds its guesses once;
  // `linesOn` is only the show / hide switch.
  const [hintUsed, setHintUsed] = useState(false);
  const [linesOn, setLinesOn] = useState(false);
  const closeHelp = useCallback(() => setShowHelp(false), []);
  const inputId = useId();
  const errorId = useId();

  // Each difficulty has its own object of the day: resume today's saved
  // guesses for it if there are any, otherwise start fresh.
  useEffect(() => {
    const saved = loadMessierGame(difficulty, key);
    const restored = (saved?.guesses ?? [])
      .map((n) => MESSIER.find((x) => x.n === n))
      .filter((m): m is M => Boolean(m))
      .map((m) => ({ m, sep: separation(m, answer) }));
    setGuesses(restored);
    const hint = saved?.hint === true;
    setHintUsed(hint);
    setLinesOn(hint);
    const last = restored[restored.length - 1];
    setStatus(
      last && last.m.n === answer.n
        ? "won"
        : messierOutOfGuesses(difficulty, restored.length, hint)
          ? "failed"
          : saved?.forfeited
            ? "forfeited"
            : "playing",
    );
    setInput("");
    setError(null);
  }, [difficulty, key, answer]);

  function changeDifficulty(d: Difficulty) {
    setDifficulty(d);
    window.localStorage.setItem(DIFFICULTY_KEY, d);
  }

  function submit() {
    const n = Number(input.trim().replace(/^m\s*/i, ""));
    const m = MESSIER.find((x) => x.n === n);
    if (!Number.isInteger(n) || !m) return setError(t("messier.err.range"));
    if (guesses.some((g) => g.m.n === n)) return setError(t("messier.err.already", { n }));
    const sep = separation(m, answer);
    const next = [...guesses, { m, sep }];
    setGuesses(next);
    keepMessierGame(difficulty, {
      day: key,
      guesses: next.map((g) => g.m.n),
      forfeited: false,
      hint: hintUsed,
    });
    setInput("");
    setError(null);
    if (m.n === answer.n) setStatus("won");
    else if (messierOutOfGuesses(difficulty, next.length, hintUsed)) setStatus("failed");
  }

  function takeHint() {
    if (hintUsed || !messierHintAvailable(difficulty, guesses.length)) return;
    setHintUsed(true);
    setLinesOn(true);
    keepMessierGame(difficulty, {
      day: key,
      guesses: guesses.map((g) => g.m.n),
      forfeited: false,
      hint: true,
    });
  }

  useDailyAttemptSync();
  useRecordDailyWin("motd", key, status === "won");

  const revealed = status === "forfeited" || status === "failed";
  const points = [
    ...guesses.map((g) => ({
      ra: g.m.ra,
      dec: g.m.dec,
      color: g.m.n === answer.n ? EXACT.hex : band(g.sep).hex,
      label: `M${g.m.n}`,
    })),
    ...(revealed
      ? [{ ra: answer.ra, dec: answer.dec, color: EXACT.hex, label: `M${answer.n}` }]
      : []),
  ];

  const misses = guesses.filter((g) => g.m.n !== answer.n);
  const closestMiss = misses.length ? Math.min(...misses.map((g) => g.sep)) : null;
  // Counted guesses include the hint penalty (once), on both difficulties.
  const counted = messierCounted(guesses.length, hintUsed);
  const left = HARD_GUESS_LIMIT - counted;
  const penaltyNote = hintUsed ? ` (${guesses.length} ${t("hint.guessPenalty")})` : "";
  const share = `Messier of the Day ${key} · ${difficulty.toUpperCase()} · ${
    status === "won"
      ? `M${answer.n} in ${counted}`
      : status === "failed"
        ? `X/${HARD_GUESS_LIMIT}`
        : "DNF"
  }${penaltyNote}${guesses.length ? `\n${guesses.map((g) => deg(g.sep)).join(" → ")}` : ""}`;
  // Centre the sky on the latest guess each time one is made (and on the
  // last saved guess when the page opens).
  const lastGuess = guesses[guesses.length - 1];
  const focus = lastGuess
    ? {
        ra: lastGuess.m.ra,
        dec: lastGuess.m.dec,
        id: `${difficulty}:${guesses.length}:${lastGuess.m.n}`,
      }
    : undefined;
  const hintOk = messierHintAvailable(difficulty, guesses.length);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-background font-[family-name:var(--font-sans)] text-foreground">
      <Starfield />
      <PuzzleTopBar log={`Messier · ${key} UTC`}>
        <HelpButton open={showHelp} onToggle={() => setShowHelp((s) => !s)} />
        <DifficultyToggle
          value={difficulty}
          onChange={(d) => d !== difficulty && changeDifficulty(d)}
        />
      </PuzzleTopBar>
      {showHelp && <MessierHelp onClose={closeHelp} />}

      {/* Task line: same rhythm as Constellio's start → target header. */}
      <div className="relative z-10 mx-auto mt-5 w-full max-w-3xl px-4 text-center md:mt-7 md:px-10">
        <p className={`${mono} text-[10.5px] tracking-[0.28em] text-primary/80 uppercase`}>
          {t("messier.target")} · {t(difficulty === "easy" ? "game.easy" : "game.hard")}
        </p>
        {/* From md up the streak hangs off the title, which stays centred. */}
        <div className="mt-3 flex justify-center">
          <div className="relative flex min-w-0 items-center gap-3">
            <h1 className="min-w-0 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.03em] text-baby-blue md:text-4xl">
              {t("messier.title")}
            </h1>
            <StreakBadge game="motd" className="md:absolute md:left-full md:ml-4" />
          </div>
        </div>
        <dl
          className={`mt-4 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 ${mono} text-[10.5px] tracking-[0.2em] text-muted-foreground uppercase tabular-nums`}
        >
          <div className="flex items-baseline gap-2">
            <dt>{t("result.guesses")}</dt>
            <dd className="text-sm text-foreground">
              {counted}
              {difficulty === "hard" ? (
                <span className="text-muted-foreground">/{HARD_GUESS_LIMIT}</span>
              ) : null}
              {difficulty === "hard" && status === "playing" ? (
                <span
                  className={`ml-3 text-[10.5px] tracking-[0.2em] ${left <= 3 ? "text-primary" : "text-muted-foreground"}`}
                >
                  {t("messier.left", { n: left })}
                </span>
              ) : null}
              {hintUsed ? (
                <span className="ml-3 text-[10.5px] tracking-[0.14em] text-[#ffc547] normal-case">
                  ({guesses.length} {t("hint.guessPenalty")})
                </span>
              ) : null}
            </dd>
          </div>
          {closestMiss !== null ? (
            <div className="flex items-baseline gap-2 border-l border-white/[0.1] pl-5">
              <dt>{t("result.closest")}</dt>
              <dd className="text-sm">
                <BandBadge b={band(closestMiss)} value={deg(closestMiss)} showLabel={false} />
              </dd>
            </div>
          ) : null}
        </dl>
      </div>

      <div className="relative z-0 mx-auto mt-1 w-full max-w-5xl px-2 md:px-4 lg:landscape:flex-1">
        <div className="relative h-full min-h-[45vh] w-full md:min-h-[58vh]">
          <ClientOnly fallback={null}>
            <ConstellioGlobe
              start=""
              target=""
              chain={[]}
              hovered={null}
              onPick={() => {}}
              onHover={() => {}}
              points={points}
              focus={focus}
              showLines={hintUsed && linesOn}
            />
          </ClientOnly>
          {/* Soft vignette at the bottom to blend into the play panel. */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]"
            style={{
              background:
                "linear-gradient(to bottom, transparent, oklch(0.14 0.03 265 / 0.85) 60%, transparent)",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-2 flex w-full max-w-2xl flex-col gap-6 px-4 pb-10 md:px-10">
        {status === "playing" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="w-full"
          >
            <div className="flex items-end gap-3">
              <div className="relative min-w-0 flex-1">
                <label htmlFor={inputId} className="sr-only">
                  {t("messier.inputLabel")}
                </label>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 ${mono} text-sm text-baby-blue/60`}
                >
                  ›
                </span>
                <input
                  id={inputId}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    setError(null);
                  }}
                  placeholder={t("messier.placeholder")}
                  aria-describedby={error ? errorId : undefined}
                  aria-invalid={error ? true : undefined}
                  inputMode="numeric"
                  autoComplete="off"
                  spellCheck={false}
                  className={`min-h-12 w-full border-0 border-b border-white/[0.14] bg-transparent py-2.5 pr-1 pl-5 ${mono} text-base text-foreground tabular-nums transition placeholder:font-[family-name:var(--font-sans)] placeholder:text-sm placeholder:text-muted-foreground/55 focus:border-baby-blue/70 focus:ring-0 focus:outline-none`}
                />
              </div>
              <button type="submit" className={puzzlePrimary}>
                {t("messier.guess")}
              </button>
            </div>
            {error && (
              <p
                id={errorId}
                role="alert"
                className={`mt-2 ${mono} text-[11px] tracking-[0.14em] text-red-300 uppercase`}
              >
                {error}
              </p>
            )}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <ForfeitButton
                  label={t("messier.forfeit")}
                  onConfirm={() => {
                    setStatus("forfeited");
                    keepMessierGame(difficulty, {
                      day: key,
                      guesses: guesses.map((g) => g.m.n),
                      forfeited: true,
                      hint: hintUsed,
                    });
                  }}
                />
                <HintButton
                  used={hintUsed}
                  linesOn={linesOn}
                  label={t("hint.messier")}
                  confirmLabel={
                    difficulty === "hard"
                      ? t("hint.messierConfirmLeft", {
                          n: HARD_GUESS_LIMIT - guesses.length - MESSIER_HINT_PENALTY,
                        })
                      : t("hint.messierConfirm")
                  }
                  disabled={!hintOk}
                  disabledLabel={t("hint.messierNoRoom")}
                  onActivate={takeHint}
                  onToggleLines={() => setLinesOn((v) => !v)}
                />
              </div>
              <BandLegend />
            </div>
          </form>
        ) : (
          <ResultPlate
            solved={status === "won"}
            outcome={
              status === "won"
                ? t("result.solved")
                : status === "failed"
                  ? t("result.failed")
                  : t("result.forfeited")
            }
            meta={`${key} · ${difficulty.toUpperCase()}`}
            title={`M${answer.n}`}
            titleClassName={`${mono} font-medium tracking-[0.02em] ${REVEAL_GOLD}`}
            caption={answer.pos}
            stats={[
              {
                label: t("result.guesses"),
                value: counted,
                note:
                  `${difficulty === "hard" ? `/${HARD_GUESS_LIMIT}` : ""}${penaltyNote}` ||
                  undefined,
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
                                g.m.n === answer.n ? REVEAL_GOLD : "text-foreground/90"
                              }`}
                            >
                              M{g.m.n}
                              <span className="ml-1 text-xs text-muted-foreground">
                                {deg(g.sep)}
                              </span>
                            </span>
                          ))}
                        />
                      ),
                    },
                  ]
                : []),
            ]}
            share={share}
          />
        )}

        <GuessLog guesses={guesses} answer={answer.n} />
      </div>
    </div>
  );
}

/**
 * The guess log: an observing-log table, newest first, with each object's
 * catalogue position and its angular distance to the target. A thin rule on
 * the left and the distance carry the band colour. (The closest miss is
 * read out once, in the summary at the top.)
 */
function GuessLog({ guesses, answer }: { guesses: Guess[]; answer: number }) {
  const { t } = useI18n();
  const th = `py-2 font-normal ${mono} text-[10.5px] tracking-[0.2em] text-muted-foreground/70 uppercase`;
  return (
    <section aria-labelledby="messier-log-title">
      <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.12] pb-2">
        <h2
          id="messier-log-title"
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

/** "How to play": same card and list as Constellio's, from i18n strings. */
function MessierHelp({ onClose }: { onClose: () => void }) {
  const { t } = useI18n();
  return (
    <HelpOverlay title={t("messier.help.title")} onClose={onClose}>
      <li>{t("messier.help.goal")}</li>
      <li>{t("messier.help.guess")}</li>
      <li>
        {t("messier.help.distance")} <BandLegend className="mt-2" />
      </li>
      <li>{t("messier.help.triangulate")}</li>
      <li>{t("messier.help.hint", { n: HARD_GUESS_LIMIT })}</li>
      <li>
        {t("messier.help.modes")}
        <ul className="mt-2 list-[circle] space-y-2 pl-5">
          <li>
            <span className="text-foreground">{t("game.easy").toUpperCase()}</span>:{" "}
            {t("messier.help.easy", { n: EASY_MESSIERS.length })}
          </li>
          <li>
            <span className="text-foreground">{t("game.hard").toUpperCase()}</span>:{" "}
            {t("messier.help.hard", { n: HARD_GUESS_LIMIT })}
          </li>
        </ul>
      </li>
      <li>{t("messier.help.daily")}</li>
    </HelpOverlay>
  );
}
