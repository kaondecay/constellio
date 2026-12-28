import { createFileRoute } from "@tanstack/react-router";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { ClientOnly } from "@tanstack/react-router";

import { ConstellioGlobe } from "@/components/constellio/Globe";
import { Starfield } from "@/components/Starfield";
import { CONSTELLIO, dailySeed, resolveGuess, suggestions } from "@/lib/constellio";
import {
  constellioPuzzle,
  constellioScore,
  constellioVisibleSet,
  hopCount,
  loadConstellioGame,
  pathThrough,
  type Difficulty,
} from "@/lib/dailyGames";
import {
  DifficultyToggle,
  ForfeitButton,
  HelpButton,
  HintButton,
  HelpOverlay,
  PuzzleTopBar,
  puzzlePrimary,
} from "@/components/daily/PuzzleControls";
import { ResultPlate, Trail, type ResultRow } from "@/components/daily/ResultPlate";
import { StreakBadge } from "@/components/daily/StreakBadge";
import { keepConstellioGame, useDailyAttemptSync } from "@/lib/dailyAttemptStore";
import { useRecordDailyWin } from "@/lib/dailyStreakStore";
import { useI18n } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/daily-puzzles/constellio")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/daily-puzzles/constellio") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/daily-puzzles/constellio") },
      { title: "Constellio: a nightly star-hopping puzzle" },
      {
        name: "description",
        content:
          "Hop from one constellation to another across the real night sky. Each guess must border your chain so far. A daily observational-astronomy puzzle.",
      },
      { property: "og:title", content: "Constellio: a nightly star-hopping puzzle" },
      {
        property: "og:description",
        content: "A travle for the night sky. Chain constellations across their IAU borders.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Constellio,
});

type GameStatus = "playing" | "won" | "forfeited";

const DIFFICULTY_KEY = "constellio:difficulty";
const mono = "font-[family-name:var(--font-mono)]";

/**
 * Today's game is saved per difficulty (`constellio:game:<difficulty>`, see
 * src/lib/dailyGames.ts) so a reload or a trip to another page doesn't wipe
 * it, and the day's puzzle can't be replayed from scratch.
 */
function Constellio() {
  const { t } = useI18n();
  const daily = useMemo(() => dailySeed(new Date()), []);
  const [difficulty, setDifficulty] = useState<Difficulty>(() => {
    if (typeof window === "undefined") return "easy";
    return window.localStorage.getItem(DIFFICULTY_KEY) === "hard" ? "hard" : "easy";
  });
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(DIFFICULTY_KEY, difficulty);
  }, [difficulty]);
  const visibleSet = useMemo(() => constellioVisibleSet(difficulty), [difficulty]);
  const key = `${daily.key} · ${difficulty.toUpperCase()}`;
  const puzzle = useMemo(
    () => constellioPuzzle(difficulty, daily.seed, visibleSet),
    [difficulty, daily.seed, visibleSet],
  );
  const [chain, setChain] = useState<string[]>([puzzle.start]);
  const [status, setStatus] = useState<GameStatus>("playing");
  const [guess, setGuess] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [active, setActive] = useState(-1);
  const [showHelp, setShowHelp] = useState(false);
  // Lines hint: `hintUsed` is saved with the game and charged once;
  // `linesOn` is only the show / hide switch and never charges.
  const [hintUsed, setHintUsed] = useState(false);
  const [linesOn, setLinesOn] = useState(false);
  const closeHelp = useCallback(() => setShowHelp(false), []);
  const listId = useId();
  const hintId = useId();
  const errorId = useId();
  const listRef = useRef<HTMLUListElement>(null);

  // Changing difficulty selects that mode's daily puzzle: resume today's
  // saved game for it if there is one, otherwise start fresh.
  useEffect(() => {
    const saved = loadConstellioGame(difficulty, daily.key, puzzle.start);
    setChain(saved?.chain ?? [puzzle.start]);
    // A solved chain flips to "won" through the win effect below.
    setStatus(saved?.forfeited ? "forfeited" : "playing");
    setHintUsed(saved?.hint === true);
    setLinesOn(saved?.hint === true);
    setGuess("");
    setError(null);
  }, [puzzle, difficulty, daily.key]);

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

  useDailyAttemptSync();
  // `solvedPath` too: right after a difficulty switch the status can still be
  // the other game's.
  useRecordDailyWin("constellio", daily.key, status === "won" && solvedPath !== null);

  const perfect = !!solvedPath && stepsTaken === optimalLen;

  // Constellations guessed that ended up outside the connecting chain.
  const unused = useMemo(() => {
    if (!solvedPath) return [];
    const inPath = new Set(solvedPath);
    return chain.filter((c) => !inPath.has(c) && c !== puzzle.start && c !== puzzle.target);
  }, [chain, solvedPath, puzzle.start, puzzle.target]);
  // Scoring rules (incl. the one-time hint penalty) live in dailyGames.ts.
  const score = useMemo(() => constellioScore(chain, puzzle, hintUsed), [chain, puzzle, hintUsed]);
  // The optimal path to *display* on the globe when the user wins non-optimally.
  // Centre the sky on today's starting constellation when the puzzle opens
  // (and when switching difficulty selects another puzzle).
  const focus = useMemo(() => {
    const c = CONSTELLIO.centers[puzzle.start];
    return c ? { ra: c.ra * 15, dec: c.dec, id: `${difficulty}:${puzzle.start}` } : undefined;
  }, [difficulty, puzzle.start]);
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
    keepConstellioGame(difficulty, {
      day: daily.key,
      chain: next,
      forfeited: false,
      hint: hintUsed,
    });
    setError(null);
    setGuess("");
    setShowSuggestions(false);
    setActive(-1);
    setHovered(null);
  }

  const sugg = suggestions(guess, 6).filter(
    (c) => !chain.includes(c) && (!visibleSet || visibleSet.has(c)),
  );
  // A pick extends the chain when it borders any constellation already in it.
  const bordersChain = useMemo(
    () => new Set(chain.flatMap((c) => CONSTELLIO.adjacency[c] ?? [])),
    [chain],
  );
  const open = showSuggestions && sugg.length > 0;
  const activeCode = open && active >= 0 ? sugg[active] : undefined;

  // Keep the keyboard-chosen option in view and lit on the globe.
  useEffect(() => {
    if (!activeCode) return;
    setHovered(activeCode);
    listRef.current
      ?.querySelector<HTMLElement>(`[data-code="${activeCode}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeCode]);

  function onInputKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!sugg.length) return;
      e.preventDefault();
      setShowSuggestions(true);
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => {
        if (!open || i < 0) return step === 1 ? 0 : sugg.length - 1;
        return (i + step + sugg.length) % sugg.length;
      });
    } else if (e.key === "Enter" && activeCode) {
      e.preventDefault();
      submit(activeCode);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setShowSuggestions(false);
      setActive(-1);
      setHovered(null);
    }
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-background font-[family-name:var(--font-sans)] text-foreground">
      <Starfield />
      <PuzzleTopBar>
        <HelpButton open={showHelp} onToggle={() => setShowHelp((s) => !s)} />
        <DifficultyToggle value={difficulty} onChange={setDifficulty} />
      </PuzzleTopBar>

      {/* Task line: subtitle, start → target, and the hop counter. */}
      <div className="relative z-10 mx-auto mt-1 w-full max-w-3xl px-4 text-center md:mt-2 md:px-10">
        <p className={`${mono} text-[10.5px] tracking-[0.28em] text-primary/80 uppercase`}>
          {t("game.tagline")}
        </p>
        {/* Constellation names keep the serif display face (Fraunces). */}
        {/* From md up the streak hangs off the heading, which stays centred. */}
        <div className="mt-2 flex justify-center">
          <div className="relative flex min-w-0 items-center gap-3">
            <h1 className="flex min-w-0 flex-wrap items-center justify-center gap-x-4 gap-y-1 font-serif text-xl leading-tight tracking-normal md:gap-x-5 md:text-[1.75rem]">
              <span className="text-[color:var(--star-warm)]">
                {CONSTELLIO.names[puzzle.start]}
              </span>
              <span aria-hidden="true" className="flex items-center">
                <span className="size-1 rounded-full bg-[color:var(--star-warm)]/70" />
                <span className="h-px w-8 border-t border-dashed border-white/25 md:w-12" />
                <span className="size-1 rotate-45 border-t border-r border-[color:var(--star-cool)]/80" />
              </span>
              <span className="sr-only"> → </span>
              <span className="text-[color:var(--star-cool)]">
                {CONSTELLIO.names[puzzle.target]}
              </span>
            </h1>
            <StreakBadge game="constellio" className="md:absolute md:left-full md:ml-4" />
          </div>
        </div>
        <dl
          className={`mt-1.5 inline-flex items-center gap-x-4 ${mono} text-[10.5px] tracking-[0.2em] text-muted-foreground uppercase tabular-nums`}
        >
          <div className="flex items-baseline gap-2">
            <dt>{t("game.yourHops")}</dt>
            <dd className="text-[13px] text-foreground">{stepsTaken}</dd>
          </div>
          {hintUsed ? (
            <div className="flex items-baseline gap-2 border-l border-white/[0.1] pl-4">
              <dt>{t("hint.hud")}</dt>
              <dd className="text-[13px] text-[#ffc547]">{t("hint.pts")}</dd>
            </div>
          ) : null}
          {status === "won" ? (
            <div className="flex items-baseline gap-2 border-l border-white/[0.1] pl-4">
              <dt>{t("win.optimalLabel")}</dt>
              <dd className="text-[13px] text-foreground">{optimalLen}</dd>
            </div>
          ) : null}
        </dl>
      </div>

      {/* Globe: fills the upper part of the screen. It takes the spare height only
          on wide landscape screens, so elsewhere the panel stays right below it. */}
      <div className="relative z-0 mx-auto mt-1 w-full max-w-5xl px-2 md:px-4 lg:landscape:flex-1">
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

      {/* Hop log: every pick in order, numbered like an observing log. */}
      <section
        aria-label={t("game.log")}
        className="relative z-10 mx-auto mt-2 w-full max-w-4xl px-4 md:px-10"
      >
        <ol className="flex flex-wrap items-center justify-center gap-x-1 gap-y-2">
          {chain.map((code, i) => {
            const isStart = code === puzzle.start;
            const isTarget = code === puzzle.target;
            const latest = i === chain.length - 1 && i > 0 && status === "playing";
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
        {chain.length === 1 && status === "playing" ? (
          <p
            className={`mt-2 text-center ${mono} text-[10.5px] tracking-[0.12em] text-muted-foreground/60`}
          >
            {t("game.logEmpty")}
          </p>
        ) : null}
      </section>

      {/* Play panel — pinned near the bottom of the screen. */}
      <div className="relative z-10 mx-auto mt-4 flex w-full max-w-2xl flex-col gap-3 px-4 pb-8 md:px-10">
        {status === "playing" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="w-full"
          >
            <div className="relative flex items-end gap-3">
              <div className="relative min-w-0 flex-1">
                <label htmlFor={`${listId}-input`} className="sr-only">
                  {t("game.inputLabel")}
                </label>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 ${mono} text-sm text-baby-blue/60`}
                >
                  ›
                </span>
                <input
                  id={`${listId}-input`}
                  role="combobox"
                  aria-expanded={open}
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-activedescendant={activeCode ? `${listId}-${activeCode}` : undefined}
                  aria-describedby={error ? `${hintId} ${errorId}` : hintId}
                  aria-invalid={error ? true : undefined}
                  value={guess}
                  onChange={(e) => {
                    setGuess(e.target.value);
                    setError(null);
                    setShowSuggestions(true);
                    setActive(-1);
                  }}
                  onKeyDown={onInputKey}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() =>
                    setTimeout(() => {
                      setShowSuggestions(false);
                      setActive(-1);
                    }, 150)
                  }
                  placeholder={t("game.placeholder")}
                  autoComplete="off"
                  spellCheck={false}
                  className="min-h-12 w-full border-0 border-b border-white/[0.14] bg-transparent py-2.5 pr-1 pl-5 font-serif text-lg text-foreground transition placeholder:text-muted-foreground/55 focus:border-baby-blue/70 focus:ring-0 focus:outline-none"
                />
                <p id={hintId} className="sr-only">
                  {t("game.comboHint")}
                </p>
                <ul
                  ref={listRef}
                  id={listId}
                  role="listbox"
                  aria-label={t("game.suggestions")}
                  hidden={!open}
                  className="absolute inset-x-0 bottom-full z-20 mb-2 max-h-64 overflow-auto rounded-xl border border-white/[0.1] bg-popover/95 py-1 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] backdrop-blur-xl"
                >
                  {sugg.map((code, i) => {
                    const adj = bordersChain.has(code);
                    const on = i === active;
                    return (
                      <li
                        key={code}
                        id={`${listId}-${code}`}
                        data-code={code}
                        role="option"
                        aria-selected={on}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => submit(code)}
                        onMouseEnter={() => {
                          setActive(i);
                          setHovered(code);
                        }}
                        onMouseLeave={() => setHovered(null)}
                        className={`relative flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 py-2 text-left text-sm transition-colors before:absolute before:top-2 before:bottom-2 before:left-0 before:w-0.5 lg:min-h-0 ${
                          on
                            ? "bg-baby-blue/[0.07] text-foreground before:bg-baby-blue/80"
                            : "text-foreground/85 before:bg-transparent"
                        }`}
                      >
                        <span className="font-serif">{CONSTELLIO.names[code]}</span>
                        <span
                          className={`inline-flex items-center gap-1.5 ${mono} text-[10.5px] tracking-[0.18em] uppercase ${
                            adj ? "text-baby-blue" : "text-muted-foreground/60"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`size-1 rounded-full ${adj ? "bg-baby-blue" : "border border-muted-foreground/50"}`}
                          />
                          {adj ? t("game.borders") : t("game.noBorder")}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <button type="submit" className={puzzlePrimary}>
                {t("game.hop")}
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
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <ForfeitButton
                  label={t("game.forfeit")}
                  onConfirm={() => {
                    setStatus("forfeited");
                    keepConstellioGame(difficulty, {
                      day: daily.key,
                      chain,
                      forfeited: true,
                      hint: hintUsed,
                    });
                    setError(null);
                    setShowSuggestions(false);
                  }}
                />
                <HintButton
                  used={hintUsed}
                  linesOn={linesOn}
                  label={t("hint.constellio")}
                  confirmLabel={t("hint.constellioConfirm")}
                  onActivate={() => {
                    if (hintUsed) return;
                    setHintUsed(true);
                    setLinesOn(true);
                    keepConstellioGame(difficulty, {
                      day: daily.key,
                      chain,
                      forfeited: false,
                      hint: true,
                    });
                  }}
                  onToggleLines={() => setLinesOn((v) => !v)}
                />
              </div>
              <p
                aria-hidden="true"
                className={`hidden ${mono} text-[10.5px] tracking-[0.14em] text-muted-foreground/60 sm:block`}
              >
                ↑ ↓ · Enter
              </p>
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
            hintUsed={hintUsed}
          />
        )}
      </div>

      {showHelp && <ConstellioHelp onClose={closeHelp} />}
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
  hintUsed,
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
  hintUsed: boolean;
}) {
  const { t } = useI18n();
  const hintNote = hintUsed ? ` (${t("hint.share")})` : "";
  const share = forfeited
    ? `Constellio ${puzzleKey} · DNF\n${t("win.solutionLabel")}: ${optimalChain.map((c) => CONSTELLIO.names[c]).join(" → ")}`
    : perfect
      ? `Constellio ${puzzleKey} · ${steps}/${optimal} ${t("win.hopsShare")} (${t("win.optimalShare")}) · ${score}/10${hintNote}\n${chain
          .map((c) => CONSTELLIO.names[c])
          .join(" → ")}`
      : `Constellio ${puzzleKey} · ${steps}/${optimal} ${t("win.hopsShare")} · ${score}/10${hintNote}\n${chain
          .map((c) => CONSTELLIO.names[c])
          .join(
            " → ",
          )}\n${t("win.optimalLabel")}: ${optimalChain.map((c) => CONSTELLIO.names[c]).join(" → ")}`;
  const name = (c: string) => CONSTELLIO.names[c];
  const start = optimalChain[0];
  const target = optimalChain[optimalChain.length - 1];
  const rows: ResultRow[] = [];
  if (forfeited) {
    rows.push({ label: t("win.solutionLabel"), value: <Trail items={optimalChain.map(name)} /> });
  } else {
    rows.push({ label: t("result.path"), value: <Trail items={chain.map(name)} /> });
    if (!perfect) {
      rows.push({ label: t("win.optimalLabel"), value: <Trail items={optimalChain.map(name)} /> });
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
  }

  return (
    <ResultPlate
      solved={!forfeited}
      outcome={
        forfeited
          ? t("result.forfeited")
          : perfect
            ? `${t("result.solved")} · ${t("win.optimalPath")}`
            : t("result.solved")
      }
      meta={puzzleKey}
      title={name(target)}
      titleClassName="font-serif tracking-normal text-[color:var(--star-cool)]"
      caption={t("result.from", { name: name(start) })}
      stats={[
        { label: t("result.hops"), value: forfeited ? "—" : steps },
        { label: t("win.optimalLabel"), value: optimal },
        {
          label: t("result.score"),
          value: forfeited ? "—" : score,
          note: forfeited ? undefined : "/10",
        },
      ]}
      rows={rows}
      share={share}
    />
  );
}

function ConstellioHelp({ onClose }: { onClose: () => void }) {
  const { t } = useI18n();
  return (
    <HelpOverlay title={t("help.title")} onClose={onClose}>
      <li>{t("help.b1")}</li>
      <li>{t("help.b2")}</li>
      <li>{t("help.rule")}</li>
      <li>{t("help.b3")}</li>
      <li>{t("help.b4")}</li>
      <li>{t("help.hint")}</li>
      <li>
        {t("help.b5")}
        <ul className="mt-2 list-[circle] space-y-2 pl-5">
          <li>
            <span className="text-foreground">{t("help.easyName")}</span>: {t("help.easyText")}
          </li>
          <li>
            <span className="text-foreground">{t("help.hardName")}</span>: {t("help.hardText")}
          </li>
        </ul>
      </li>
      <li>{t("help.b6")}</li>
    </HelpOverlay>
  );
}

function GlobeFallback() {
  const { t } = useI18n();
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.28em] text-muted-foreground uppercase">
        {t("game.loading")}
      </div>
    </div>
  );
}
