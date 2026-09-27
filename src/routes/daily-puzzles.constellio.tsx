import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";

import { ConstellioGlobe } from "@/components/constellio/Globe";
import { Starfield } from "@/components/Starfield";
import {
  CONSTELLIO,
  constellationsAboveDec,
  dailySeed,
  pickPuzzle,
  resolveGuess,
  suggestions,
} from "@/lib/constellio";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/daily-puzzles/constellio")({
  head: () => ({
    meta: [
      { title: "Constellio — a nightly star-hopping puzzle" },
      {
        name: "description",
        content:
          "Hop from one constellation to another across the real night sky. Each guess must border the last. A daily observational-astronomy puzzle.",
      },
      { property: "og:title", content: "Constellio — a nightly star-hopping puzzle" },
      {
        property: "og:description",
        content:
          "A travle for the night sky. Chain constellations across their IAU borders.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Constellio,
});

type GameStatus = "playing" | "won" | "forfeited";
type Difficulty = "easy" | "hard";

function borders(a: string, b: string) {
  return (CONSTELLIO.adjacency[a] ?? []).includes(b);
}

function hopCount(chain: string[], start: string, target: string) {
  return chain.filter((code) => code !== start && code !== target).length;
}

/** BFS restricted to a set of allowed nodes. Returns the shortest path
 *  through those nodes, or null if disconnected. */
function pathThrough(
  allowed: Set<string>,
  start: string,
  target: string,
): string[] | null {
  if (!allowed.has(start) || !allowed.has(target)) return null;
  if (start === target) return [start];
  const prev = new Map<string, string | null>();
  prev.set(start, null);
  const q: string[] = [start];
  while (q.length) {
    const cur = q.shift()!;
    for (const n of CONSTELLIO.adjacency[cur] ?? []) {
      if (!allowed.has(n) || prev.has(n)) continue;
      prev.set(n, cur);
      if (n === target) {
        const out = [n];
        let p: string | null | undefined = cur;
        while (p) {
          out.unshift(p);
          p = prev.get(p);
        }
        return out;
      }
      q.push(n);
    }
  }
  return null;
}

const DIFFICULTY_KEY = "constellio:difficulty";

function Constellio() {
  const { t } = useI18n();
  const daily = useMemo(() => dailySeed(new Date()), []);
  const [difficulty, setDifficulty] = useState<Difficulty>(() => {
    if (typeof window === "undefined") return "easy";
    return window.localStorage.getItem(DIFFICULTY_KEY) === "hard"
      ? "hard"
      : "easy";
  });
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(DIFFICULTY_KEY, difficulty);
  }, [difficulty]);
  const visibleSet = useMemo(
    () => (difficulty === "easy" ? constellationsAboveDec(-45) : null),
    [difficulty],
  );
  const { seed, key } = useMemo(
    () => ({
      seed: (daily.seed ^ (difficulty === "easy" ? 0x45e45e45 : 0xa11a11a1)) >>> 0,
      key: `${daily.key} · ${difficulty.toUpperCase()}`,
    }),
    [daily, difficulty],
  );
  const puzzle = useMemo(
    () =>
      pickPuzzle(
        seed,
        visibleSet ?? undefined,
        difficulty === "easy" ? 3 : undefined,
        difficulty === "hard" ? 4 : undefined,
      ),
    [difficulty, seed, visibleSet],
  );
  const [chain, setChain] = useState<string[]>([puzzle.start]);
  const [status, setStatus] = useState<GameStatus>("playing");
  const [guess, setGuess] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  // Changing difficulty selects that mode's daily puzzle and resets play.
  useEffect(() => {
    setChain([puzzle.start]);
    setStatus("playing");
    setGuess("");
    setError(null);
  }, [puzzle]);

  const last = chain[chain.length - 1];
  const optimalLen = hopCount(puzzle.optimal, puzzle.start, puzzle.target);
  // Path found through the guessed set (if any). This drives both the win
  // check and the "your path" shown at the end — the user can guess in any
  // order and still finish, as long as their guesses form a connected
  // subgraph from start to target.
  const solvedPath = useMemo(() => {
    const allowed = new Set(chain);
    return pathThrough(allowed, puzzle.start, puzzle.target);
  }, [chain, puzzle.start, puzzle.target]);
  const stepsTaken = solvedPath
    ? hopCount(solvedPath, puzzle.start, puzzle.target)
    : hopCount(chain, puzzle.start, puzzle.target);

  // When the guessed set first forms a connected start→target path, win.
  useEffect(() => {
    if (status === "playing" && solvedPath) setStatus("won");
  }, [solvedPath, status]);

  const perfect = !!solvedPath && stepsTaken === optimalLen;

  // Constellations guessed that ended up outside the connecting chain.
  const optimalSet = useMemo(() => new Set(puzzle.optimal), [puzzle.optimal]);
  const unused = useMemo(() => {
    if (!solvedPath) return [];
    const inPath = new Set(solvedPath);
    return chain.filter(
      (c) => !inPath.has(c) && c !== puzzle.start && c !== puzzle.target,
    );
  }, [chain, solvedPath, puzzle.start, puzzle.target]);
  // Only unused picks that aren't part of an actual optimal path cost 0.5.
  const chargeable = unused.filter((c) => !optimalSet.has(c));
  const score = useMemo(() => {
    let s = 10;
    if (solvedPath) {
      s -= 2 * Math.max(0, stepsTaken - optimalLen);
      s -= 0.5 * chargeable.length;
    } else {
      const used = chain.filter(
        (c) => c !== puzzle.start && c !== puzzle.target,
      ).length;
      s -= 2 * Math.max(0, used - optimalLen);
    }
    return Math.max(0, s);
  }, [
    solvedPath,
    stepsTaken,
    optimalLen,
    chargeable.length,
    chain,
    puzzle.start,
    puzzle.target,
  ]);
  // The optimal path to *display* on the globe when the user wins non-optimally.
  const greenPath = perfect ? (solvedPath ?? puzzle.optimal) : puzzle.optimal;

  function submit(rawCode?: string) {
    if (status === "won") return;
    const code = rawCode ?? resolveGuess(guess);
    if (!code) {
      setError(t("game.err.noMatch"));
      return;
    }
    if (chain.includes(code)) {
      setError(t("game.err.already", { name: CONSTELLIO.names[code] }));
      return;
    }
    if (visibleSet && !visibleSet.has(code)) {
      setError(t("game.err.notEasy", { name: CONSTELLIO.names[code] }));
      return;
    }
    // Any constellation is allowed at any time — the win check runs on the
    // whole guessed set via the effect above. Order doesn't matter.
    let next = [...chain, code];
    // Auto-append the target when the guessed set + target already forms a
    // connected start→target path — no need to type the ending constellation.
    if (code !== puzzle.target) {
      const withTarget = new Set([...next, puzzle.target]);
      if (pathThrough(withTarget, puzzle.start, puzzle.target)) {
        next = [...next, puzzle.target];
      }
    }
    setChain(next);
    setError(null);
    setGuess("");
    setShowSuggestions(false);
  }

  const sugg = suggestions(guess, 6).filter(
    (c) => !chain.includes(c) && (!visibleSet || visibleSet.has(c)),
  );
  const bordersOfLast = CONSTELLIO.adjacency[last] ?? [];
  void borders;

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-background text-foreground font-[family-name:var(--font-sans)]">
      <Starfield />
      <header className="relative z-10 flex items-center justify-end px-6 pt-20 md:px-10">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHelp((s) => !s)}
            className="rounded-full border border-border/60 px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/60 hover:text-primary"
          >
            {showHelp ? t("game.close") : t("game.howToPlay")}
          </button>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty)}
            title={t("game.difficultyTitle")}
            className="rounded-full border border-border/60 bg-card/70 px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground outline-none transition hover:border-primary/60 hover:text-primary focus:border-primary/60"
          >
            <option value="easy">{t("game.easy")}</option>
            <option value="hard">{t("game.hard")}</option>
          </select>
        </div>
      </header>

      {/* Task line */}
      <div className="relative z-10 mx-auto mt-4 max-w-3xl px-6 text-center md:mt-6 md:px-10">
        <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
          {t("game.tagline")}
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl leading-tight md:text-4xl">
          <span className="text-[color:var(--star-warm)]">
            {CONSTELLIO.names[puzzle.start]}
          </span>{" "}
          <span className="text-muted-foreground">→</span>{" "}
          <span className="text-[color:var(--star-cool)]">
            {CONSTELLIO.names[puzzle.target]}
          </span>
        </h1>
        <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-muted-foreground">
          {status === "won" ? t("game.optimalHops", { n: optimalLen }) : ""}
          {t("game.yourHops")}{" "}
          <span className="text-foreground">{stepsTaken}</span>
        </p>
      </div>

      {/* Globe: fills the upper part of the screen. */}
      <div className="relative z-0 mx-auto mt-1 w-full max-w-5xl flex-1 px-2 md:px-4">
        <div className="relative h-full min-h-[45vh] w-full md:min-h-[58vh]">
          <ClientOnly fallback={<GlobeFallback />}>
            <ConstellioGlobe
              start={puzzle.start}
              target={puzzle.target}
              chain={chain}
              hovered={hovered}
              onPick={() => {}}
              onHover={setHovered}
              won={status !== "playing"}
              greenPath={status !== "playing" ? greenPath : undefined}
            />
          </ClientOnly>
          {/* Soft vignette at the bottom to blend into the play panel. */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
            style={{
              background:
                "linear-gradient(to bottom, transparent, oklch(0.14 0.03 265) 90%)",
            }}
          />
        </div>
      </div>

      {/* Chain display */}
      <div className="relative z-10 mx-auto mt-2 flex max-w-4xl flex-wrap items-center justify-center gap-2 px-6 md:px-10">
        {chain.map((code, i) => (
          <span
            key={`${code}-${i}`}
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-sm backdrop-blur-sm"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background:
                  code === puzzle.start
                    ? "var(--star-warm)"
                    : code === puzzle.target
                      ? "var(--star-cool)"
                      : "var(--foreground)",
              }}
            />
            {CONSTELLIO.names[code]}
            {i < chain.length - 1 && (
              <span className="ml-1 text-muted-foreground">›</span>
            )}
          </span>
        ))}
      </div>

      {/* Play panel — pinned near the bottom of the screen. */}
      <div className="relative z-10 mx-auto mt-3 flex w-full max-w-2xl flex-col gap-3 px-6 pb-6 md:px-10">
        {status === "playing" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="w-full"
          >
            <div className="relative">
              <input
                value={guess}
                onChange={(e) => {
                  setGuess(e.target.value);
                  setError(null);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                placeholder={t("game.placeholder")}
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded-xl border border-border/60 bg-card/70 px-4 py-3 font-[family-name:var(--font-display)] text-lg text-foreground placeholder:text-muted-foreground/60 outline-none backdrop-blur-md transition focus:border-primary/60 focus:ring-2 focus:ring-primary/30"
              />
              {showSuggestions && sugg.length > 0 && (
                <ul className="absolute z-20 mt-2 max-h-64 w-full overflow-auto rounded-xl border border-border/60 bg-popover/95 py-1 shadow-2xl backdrop-blur">
                  {sugg.map((code) => {
                    const adj = bordersOfLast.includes(code);
                    return (
                      <li key={code}>
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => submit(code)}
                          onMouseEnter={() => setHovered(code)}
                          onMouseLeave={() => setHovered(null)}
                          className="flex w-full items-center justify-between px-4 py-2 text-left text-sm transition hover:bg-accent/10"
                        >
                          <span>{CONSTELLIO.names[code]}</span>
                          <span
                            className={`font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest ${
                              adj
                                ? "text-primary"
                                : "text-muted-foreground/60"
                            }`}
                          >
                            {adj ? t("game.borders") : t("game.noBorder")}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            {error && (
              <p className="mt-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-destructive">
                {error}
              </p>
            )}
            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setStatus("forfeited");
                  setError(null);
                  setShowSuggestions(false);
                }}
                className="rounded-full border border-primary/60 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-primary transition hover:bg-primary/10"
              >
                {t("game.forfeit")}
              </button>
              <button
                type="submit"
                className="rounded-full bg-primary px-5 py-2 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition hover:brightness-110"
              >
                {t("game.hop")}
              </button>
            </div>
          </form>
        ) : (
          <WinCard
            optimal={optimalLen}
            steps={stepsTaken}
            chain={solvedPath ?? chain}
            optimalChain={puzzle.optimal}
            puzzleKey={key}
            perfect={perfect}
            unused={unused}
            score={score}
            forfeited={status === "forfeited"}
          />
        )}
      </div>

      {showHelp && <HelpOverlay onClose={() => setShowHelp(false)} />}

    </div>
  );
}

function WinCard({
  optimal,
  steps,
  chain,
  optimalChain,
  puzzleKey,
  perfect,
  unused,
  score,
  forfeited,
}: {
  optimal: number;
  steps: number;
  chain: string[];
  optimalChain: string[];
  puzzleKey: string;
  perfect: boolean;
  unused: string[];
  score: number;
  forfeited: boolean;
}) {
  const { t } = useI18n();
  const share = forfeited
    ? `Constellio ${puzzleKey} · DNF\n${t("win.solutionLabel")}: ${optimalChain.map((c) => CONSTELLIO.names[c]).join(" → ")}`
    : perfect
    ? `Constellio ${puzzleKey} · ${steps}/${optimal} ${t("win.hopsShare")} (${t("win.optimalShare")}) · ${score}/10\n${chain
        .map((c) => CONSTELLIO.names[c])
        .join(" → ")}`
    : `Constellio ${puzzleKey} · ${steps}/${optimal} ${t("win.hopsShare")} · ${score}/10\n${chain
        .map((c) => CONSTELLIO.names[c])
        .join(" → ")}\n${t("win.optimalLabel")}: ${optimalChain.map((c) => CONSTELLIO.names[c]).join(" → ")}`;
  return (
    <div className="mt-8 rounded-2xl border border-primary/40 bg-card/80 p-6 backdrop-blur-md">
      <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.32em] text-primary">
        {forfeited
          ? t("win.forfeited")
          : perfect
            ? t("win.optimalPath")
            : t("win.complete")}
      </p>
      <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl">
        {forfeited ? (
          <span className="text-destructive">DNF</span>
        ) : (
          <>
            {steps} {steps === 1 ? t("win.hop") : t("win.hops")}
            <span className="text-muted-foreground">
              {t("win.ofOptimal", { n: optimal })}
            </span>
            <span className="text-primary"> · {score}/10</span>
          </>
        )}
      </h2>
      {!forfeited && unused.length > 0 && (
        <p className="mt-3 text-sm text-muted-foreground">
          {t("win.notInChain")}
          {unused.map((c, i) => (
            <span key={c}>
              <span className="text-foreground">{CONSTELLIO.names[c]}</span>
              {i < unused.length - 1 && ", "}
            </span>
          ))}
          .
        </p>
      )}
      {!forfeited && (
        <p className="mt-3 text-sm text-muted-foreground">
          {t("win.youCrossed")}
          {chain.map((c, i) => (
            <span key={i}>
              <span className="text-foreground">{CONSTELLIO.names[c]}</span>
              {i < chain.length - 1 && " → "}
            </span>
          ))}
          .
        </p>
      )}
      {(forfeited || !perfect) && (
        <p className="mt-3 text-sm text-muted-foreground">
          {forfeited
            ? t("win.solutionIs")
            : t("win.optimalWas", { n: optimal })}
          {optimalChain.map((c, i) => (
            <span key={c}>
              <span className="text-foreground">{CONSTELLIO.names[c]}</span>
              {i < optimalChain.length - 1 && " → "}
            </span>
          ))}
          .
        </p>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          onClick={() => navigator.clipboard?.writeText(share)}
          className="rounded-full border border-border/60 bg-background/40 px-4 py-2 text-xs uppercase tracking-widest text-foreground transition hover:border-primary/60"
        >
          {t("win.copy")}
        </button>
      </div>
    </div>
  );
}

function HelpOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-background/70 p-6 backdrop-blur-md">
      <div className="w-full max-w-lg rounded-2xl border border-border/60 bg-card p-8 shadow-2xl">
        <div className="flex items-baseline justify-between">
          <div>
            <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl">
              How Constellio works
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-border/60 px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground"
          >
            close
          </button>
        </div>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-sm text-muted-foreground">
          <li>
            At the start of every game you will be assigned 2 constellations;
          </li>
          <li>
            The goal of the game is to connect neighboring constellations along
            their IAU borders until you form a chain between the 2 constellations
            you were assigned;
          </li>
          <li>
            At the start of every game you have 10 points;
          </li>
          <li>
            You must try to pass through as little constellations as possible.
            For every additional constellation in your chain relative to the
            shortest path, 2 points will be deducted from your score. An
            additional half a point will be deducted for every unnecessary
            constellation that you guessed and wasn't part of either your chain
            or the shortest path;
          </li>
          <li>
            The puzzle has 2 difficulties:
            <ul className="mt-2 list-[circle] space-y-2 pl-5">
              <li>
                <span className="text-foreground">EASY</span> — only uses
                constellations visible from 45° N latitude, and no required
                chain may be bigger than 3 steps, not counting the start and end
                constellations.
              </li>
              <li>
                <span className="text-foreground">HARD</span> — all
                constellations may be used and there is no upper limit for
                required steps.
              </li>
            </ul>
          </li>
          <li>A new easy and hard puzzle appears every day at midnight.</li>
        </ul>
      </div>
    </div>
  );
}

function GlobeFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Loading the sky…
      </div>
    </div>
  );
}
