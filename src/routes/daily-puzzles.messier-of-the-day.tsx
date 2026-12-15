import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ConstellioGlobe } from "@/components/constellio/Globe";
import {
  DifficultyToggle,
  ForfeitButton,
  HelpButton,
  HelpOverlay,
  type Difficulty,
} from "@/components/daily/PuzzleControls";
import { ResultPlate, Trail } from "@/components/daily/ResultPlate";
import { Starfield } from "@/components/Starfield";
import { stringSeed } from "@/lib/constellio";
import { useI18n } from "@/lib/i18n";
import messierData from "@/data/messier.json";

export const Route = createFileRoute("/daily-puzzles/messier-of-the-day")({
  head: () => ({
    meta: [
      { title: "Messier of the Day · Constellio" },
      { name: "description", content: "Guess the hidden Messier object of the day using angular separations on the sky." },
      { property: "og:title", content: "Messier of the Day · Constellio" },
      { property: "og:description", content: "A daily Messier hunt: every guess tells you how far you are from the mystery object." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MessierOfTheDay,
});

/** `pos` is the catalogue position as printed: "RA 00h 42m 44s · Dec +41° 16′". */
type M = { n: number; ra: number; dec: number; pos: string };
const MESSIER: M[] = (
  messierData as Array<{
    target: { name: string };
    ra: { decimal: number; h: string; m: string; s: string };
    dec: { decimal: number; d: string; m: string };
  }>
).map((m) => ({
  n: Number(m.target.name.slice(1)),
  ra: m.ra.decimal,
  dec: m.dec.decimal,
  pos: `RA ${m.ra.h}h ${m.ra.m}m ${String(Math.floor(Number(m.ra.s))).padStart(2, "0")}s · Dec ${m.dec.d}° ${m.dec.m}′`,
}));

const rad = Math.PI / 180;
function separation(a: M, b: M) {
  const c =
    Math.sin(a.dec * rad) * Math.sin(b.dec * rad) +
    Math.cos(a.dec * rad) * Math.cos(b.dec * rad) * Math.cos((a.ra - b.ra) * rad);
  return Math.acos(Math.max(-1, Math.min(1, c))) / rad;
}

function band(sep: number) {
  if (sep <= 5) return { color: 0x22c55e, css: "#22c55e" };
  if (sep <= 15) return { color: 0xa3e635, css: "#a3e635" };
  if (sep <= 30) return { color: 0xfacc15, css: "#facc15" };
  if (sep <= 60) return { color: 0xfb923c, css: "#fb923c" };
  return { color: 0xef4444, css: "#ef4444" };
}

const deg = (sep: number) => `${sep.toFixed(1)}°`;

function todayKey() {
  const d = new Date();
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

const DIFFICULTY_KEY = "messier:difficulty";

/**
 * Today's guesses, saved per difficulty so a reload doesn't wipe the game
 * (or let the day's object be hunted again from scratch). Only the Messier
 * numbers are kept; separations are recomputed from the catalogue.
 */
type SavedGame = { day: string; guesses: number[]; forfeited: boolean };
const gameKey = (difficulty: Difficulty) => `messier:game:${difficulty}`;

function loadGame(difficulty: Difficulty, day: string): SavedGame | null {
  try {
    const raw = window.localStorage.getItem(gameKey(difficulty));
    if (!raw) return null;
    const g = JSON.parse(raw) as Partial<SavedGame>;
    if (g.day !== day || !Array.isArray(g.guesses)) return null;
    if (!g.guesses.every((n) => Number.isInteger(n))) return null;
    return { day, guesses: g.guesses, forfeited: g.forfeited === true };
  } catch {
    return null;
  }
}

function saveGame(difficulty: Difficulty, game: SavedGame) {
  try {
    window.localStorage.setItem(gameKey(difficulty), JSON.stringify(game));
  } catch {
    // Storage full or blocked: the game still plays, it just isn't kept.
  }
}
const HARD_GUESS_LIMIT = 10;
/** Well-known Messier objects commonly required for ONAA (Easy rotation). */
export const EASY_MESSIERS = [
  1, 8, 11, 13, 16, 17, 20, 21, 24, 27, 31, 32, 33, 41, 42, 43, 44, 45, 47, 51, 52, 57, 65, 66, 81, 82, 101, 104,
];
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

function MessierOfTheDay() {
  const { t } = useI18n();
  const key = useMemo(todayKey, []);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  useEffect(() => {
    const saved = window.localStorage.getItem(DIFFICULTY_KEY);
    if (saved === "easy" || saved === "hard") setDifficulty(saved);
  }, []);
  const answer = useMemo(() => {
    const pool =
      difficulty === "easy" ? MESSIER.filter((m) => EASY_MESSIERS.includes(m.n)) : MESSIER;
    return pool[stringSeed(`messier-${difficulty}-${key}`) % pool.length];
  }, [key, difficulty]);
  const [guesses, setGuesses] = useState<Array<{ m: M; sep: number }>>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"playing" | "won" | "forfeited" | "failed">("playing");
  const [showHelp, setShowHelp] = useState(false);
  const closeHelp = useCallback(() => setShowHelp(false), []);

  // Each difficulty has its own object of the day: resume today's saved
  // guesses for it if there are any, otherwise start fresh.
  useEffect(() => {
    const saved = loadGame(difficulty, key);
    const restored = (saved?.guesses ?? [])
      .map((n) => MESSIER.find((x) => x.n === n))
      .filter((m): m is M => Boolean(m))
      .map((m) => ({ m, sep: separation(m, answer) }));
    setGuesses(restored);
    const last = restored[restored.length - 1];
    setStatus(
      last && last.m.n === answer.n
        ? "won"
        : difficulty === "hard" && restored.length >= HARD_GUESS_LIMIT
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
    const count = guesses.length + 1;
    const next = [...guesses, { m, sep }];
    setGuesses(next);
    saveGame(difficulty, { day: key, guesses: next.map((g) => g.m.n), forfeited: false });
    setInput("");
    setError(null);
    if (m.n === answer.n) setStatus("won");
    else if (difficulty === "hard" && count >= HARD_GUESS_LIMIT) setStatus("failed");
  }

  const points = [
    ...guesses.map((g) => ({
      ra: g.m.ra,
      dec: g.m.dec,
      color: g.m.n === answer.n ? 0x22c55e : band(g.sep).color,
      label: `M${g.m.n}`,
    })),
    ...(status === "forfeited" || status === "failed"
      ? [{ ra: answer.ra, dec: answer.dec, color: 0x7ec8ff, label: `M${answer.n}` }]
      : []),
  ];

  const misses = guesses.filter((g) => g.m.n !== answer.n);
  const closestMiss = misses.length ? Math.min(...misses.map((g) => g.sep)) : null;
  const share = `Messier of the Day ${key} · ${difficulty.toUpperCase()} · ${
    status === "won"
      ? `M${answer.n} in ${guesses.length}`
      : status === "failed"
        ? `X/${HARD_GUESS_LIMIT}`
        : "DNF"
  }${guesses.length ? `\n${guesses.map((g) => deg(g.sep)).join(" → ")}` : ""}`;

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-background text-foreground font-[family-name:var(--font-sans)]">
      <Starfield />
      <header className="relative z-10 flex items-center justify-end px-6 pt-5 md:px-10">
        <div className="flex items-center gap-2">
          <HelpButton open={showHelp} onToggle={() => setShowHelp((s) => !s)} />
          <DifficultyToggle
            value={difficulty}
            onChange={(d) => d !== difficulty && changeDifficulty(d)}
          />
        </div>
      </header>
      {showHelp && <MessierHelp onClose={closeHelp} />}

      {/* Task line: same spacing and type as Constellio's Start → Target header. */}
      <div className="relative z-10 mx-auto mt-4 max-w-3xl px-6 text-center md:mt-6 md:px-10">
        <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
          {key} · UTC · {difficulty.toUpperCase()}
        </p>
        <h1 className="mt-2 font-serif text-2xl leading-tight tracking-normal text-baby-blue md:text-4xl">
          {t("messier.title")}
        </h1>
        <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-muted-foreground">
          {t("messier.guesses")} <span className="text-foreground">{guesses.length}</span>
          {difficulty === "hard" && <> / {HARD_GUESS_LIMIT}</>}
        </p>
      </div>

      <div className="relative z-0 mx-auto mt-1 w-full max-w-5xl flex-1 px-2 md:px-4">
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
            />
          </ClientOnly>
          {/* Soft vignette at the bottom to blend into the play panel. */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
            style={{
              background: "linear-gradient(to bottom, transparent, oklch(0.14 0.03 265) 90%)",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-2 flex max-w-4xl flex-wrap items-center justify-center gap-2 px-6 md:px-10">
        {[...guesses].reverse().map((g) => (
          <span
            key={g.m.n}
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1 font-serif text-sm backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: band(g.sep).css }} />
            M{g.m.n}
            <span className="font-[family-name:var(--font-mono)] text-xs text-muted-foreground">
              {g.sep.toFixed(1)}°
            </span>
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto mt-3 flex w-full max-w-2xl flex-col gap-3 px-6 pb-6 md:px-10">
        {status === "playing" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="w-full"
          >
            <input
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setError(null);
              }}
              placeholder={t("messier.placeholder")}
              aria-label={t("messier.placeholder")}
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              className="w-full rounded-xl border border-border/60 bg-card/70 px-4 py-3 font-serif text-lg text-foreground placeholder:text-muted-foreground/60 outline-none backdrop-blur-md transition focus:border-primary/60 focus:ring-2 focus:ring-primary/30"
            />
            {error && (
              <p
                role="alert"
                className="mt-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-destructive"
              >
                {error}
              </p>
            )}
            <div className="mt-3 flex items-center justify-between gap-3">
              <ForfeitButton
                label={t("messier.forfeit")}
                onConfirm={() => {
                  setStatus("forfeited");
                  saveGame(difficulty, {
                    day: key,
                    guesses: guesses.map((g) => g.m.n),
                    forfeited: true,
                  });
                }}
              />
              <button
                type="submit"
                className="min-h-11 rounded-full bg-primary px-5 py-2 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition hover:brightness-110 lg:min-h-9"
              >
                {t("messier.guess")}
              </button>
            </div>
            <p className="mt-3 text-center font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-muted-foreground">
              <span style={{ color: "#22c55e" }}>≤5°</span> · <span style={{ color: "#a3e635" }}>≤15°</span> ·{" "}
              <span style={{ color: "#facc15" }}>≤30°</span> · <span style={{ color: "#fb923c" }}>≤60°</span> ·{" "}
              <span style={{ color: "#ef4444" }}>&gt;60°</span>
            </p>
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
            titleClassName="text-baby-blue"
            caption={answer.pos}
            stats={[
              {
                label: t("result.guesses"),
                value: guesses.length,
                note: difficulty === "hard" ? `/${HARD_GUESS_LIMIT}` : undefined,
              },
              { label: t("result.firstGuess"), value: guesses.length ? deg(guesses[0].sep) : "—" },
              { label: t("result.closest"), value: closestMiss === null ? "—" : deg(closestMiss) },
            ]}
            rows={
              guesses.length
                ? [
                    {
                      label: t("result.trail"),
                      value: (
                        <Trail
                          items={guesses.map((g) => (
                            <span key={g.m.n} className="whitespace-nowrap">
                              M{g.m.n}
                              <span className="ml-1 font-[family-name:var(--font-mono)] text-xs text-muted-foreground">
                                {deg(g.sep)}
                              </span>
                            </span>
                          ))}
                        />
                      ),
                    },
                  ]
                : []
            }
            share={share}
          />
        )}
      </div>
    </div>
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
        {t("messier.help.distance")}{" "}
        <span className="font-[family-name:var(--font-mono)] text-xs whitespace-nowrap">
          <span style={{ color: "#22c55e" }}>≤5°</span> ·{" "}
          <span style={{ color: "#a3e635" }}>≤15°</span> ·{" "}
          <span style={{ color: "#facc15" }}>≤30°</span> ·{" "}
          <span style={{ color: "#fb923c" }}>≤60°</span> ·{" "}
          <span style={{ color: "#ef4444" }}>&gt;60°</span>
        </span>
      </li>
      <li>{t("messier.help.triangulate")}</li>
      <li>
        {t("messier.help.modes")}
        <ul className="mt-2 list-[circle] space-y-2 pl-5">
          <li>
            <span className="text-foreground">{t("game.easy").toUpperCase()}</span> —{" "}
            {t("messier.help.easy", { n: EASY_MESSIERS.length })}
          </li>
          <li>
            <span className="text-foreground">{t("game.hard").toUpperCase()}</span> —{" "}
            {t("messier.help.hard", { n: HARD_GUESS_LIMIT })}
          </li>
        </ul>
      </li>
      <li>{t("messier.help.daily")}</li>
    </HelpOverlay>
  );
}
