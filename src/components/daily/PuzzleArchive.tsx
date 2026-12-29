import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Flag,
  Hourglass,
  X,
  type LucideIcon,
} from "lucide-react";
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";

import { ConstellioResult, HopLog } from "@/components/daily/ConstellioResult";
import { GuessLog, MessierResult } from "@/components/daily/MessierResult";
import { DifficultyToggle, puzzlePill, puzzlePrimary } from "@/components/daily/PuzzleControls";
import { SkyPreview } from "@/components/daily/SkyPreview";
import { useAuthUser } from "@/hooks/use-auth-user";
import { useReturnTo } from "@/hooks/use-return-to";
import { supabase } from "@/integrations/supabase/client";
import {
  ARCHIVE_COLUMNS,
  WINS_GAME,
  archiveMonth,
  daysOf,
  leadingBlanks,
  monthOf,
  shiftMonth,
  type ArchiveDay,
  type ArchivePuzzle,
  type ArchivedGame,
} from "@/lib/dailyArchive";
import { utcDayKey, type Difficulty } from "@/lib/dailyGames";
import { useI18n, type TKey } from "@/lib/i18n";

// The globe brings three.js along, so it loads with the first day opened.
const ReplayGlobe = lazy(() => import("@/components/daily/ReplayGlobe"));

const mono = "font-[family-name:var(--font-mono)]";
const focusRing =
  "focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";
const iconButton = `inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/[0.1] text-muted-foreground transition hover:border-white/25 hover:text-foreground disabled:pointer-events-none disabled:opacity-30 lg:size-9 ${focusRing}`;

const PATH = {
  constellio: "/daily-puzzles/constellio",
  messier: "/daily-puzzles/messier-of-the-day",
} as const;
const NAME: Record<ArchivePuzzle, TKey> = {
  constellio: "nav.daily.constellio",
  messier: "nav.daily.messier",
};

type Badge = { label: TKey; icon: LucideIcon; tone: string };
const BADGE = {
  won: { label: "cal.status.won", icon: Check, tone: "text-primary" },
  lost: { label: "cal.status.lost", icon: X, tone: "text-[#fca5a5]" },
  forfeited: { label: "cal.status.forfeited", icon: Flag, tone: "text-muted-foreground" },
  unfinished: { label: "cal.status.unfinished", icon: Hourglass, tone: "text-baby-blue" },
} satisfies Record<string, Badge>;
const badgeOf = (game: ArchivedGame): Badge =>
  game.status === "in_progress" ? BADGE.unfinished : BADGE[game.status];

/** The result in a few characters, only for a finished game that has one. */
function shortScore(game: ArchivedGame) {
  if (game.score === null || (game.status !== "won" && game.status !== "lost")) return null;
  return game.puzzle === "constellio" ? `${game.score}/10` : String(game.score);
}

/** Today's UTC day, following midnight while the calendar is open. */
function useUtcToday() {
  const [today, setToday] = useState(() => utcDayKey());
  useEffect(() => {
    const id = window.setInterval(() => setToday(utcDayKey()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return today;
}

function useDates() {
  const { t } = useI18n();
  const months = t("cal.months").split(",");
  return {
    month: (month: string) => `${months[Number(month.slice(5)) - 1]} ${month.slice(0, 4)}`,
    day: (day: string) =>
      t("cal.date", {
        d: Number(day.slice(8)),
        month: months[Number(day.slice(5, 7)) - 1],
        y: day.slice(0, 4),
      }),
  };
}

/** One month of one puzzle: both modes' games, and the wins from before games were saved. */
async function loadMonth(userId: string, puzzle: ArchivePuzzle, month: string) {
  const days = daysOf(month);
  const [from, to] = [days[0], days[days.length - 1]];
  const [attempts, wins] = await Promise.all([
    supabase
      .from("daily_puzzle_attempts")
      .select(ARCHIVE_COLUMNS)
      .eq("user_id", userId)
      .eq("puzzle_type", puzzle)
      .gte("puzzle_date", from)
      .lte("puzzle_date", to),
    supabase
      .from("daily_puzzle_wins")
      .select("day")
      .eq("user_id", userId)
      .eq("game", WINS_GAME[puzzle])
      .gte("day", from)
      .lte("day", to),
  ]);
  if (attempts.error) throw attempts.error;
  if (wins.error) throw wins.error;
  return { rows: attempts.data, wins: wins.data.map((w) => w.day) };
}

/**
 * A puzzle's calendar, inside the dialog of ArchiveButton: a month of small sky
 * maps, and the finish screen of the day that was picked. Read-only.
 */
export default function PuzzleArchive({
  puzzle,
  difficulty: initial,
  onPlay,
}: {
  puzzle: ArchivePuzzle;
  difficulty?: Difficulty;
  onPlay?: (difficulty: Difficulty) => void;
}) {
  const { t } = useI18n();
  const { user, ready } = useAuthUser();
  const returnTo = useReturnTo();
  const today = useUtcToday();
  const dates = useDates();
  const [difficulty, setDifficulty] = useState<Difficulty>(
    () =>
      initial ?? (window.localStorage.getItem(`${puzzle}:difficulty`) === "hard" ? "hard" : "easy"),
  );
  const [month, setMonth] = useState(() => monthOf(utcDayKey()));
  /** The day opened from the grid: a replay, or a note for an old win. */
  const [picked, setPicked] = useState<string | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const cameFrom = useRef<string | null>(null);

  const userId = user?.id;
  const query = useQuery({
    queryKey: ["daily-archive", userId, puzzle, month],
    queryFn: () => loadMonth(userId!, puzzle, month),
    enabled: Boolean(userId),
    retry: 1,
  });
  const days = useMemo(
    () =>
      archiveMonth({
        puzzle,
        difficulty,
        month,
        today,
        rows: query.data?.rows ?? [],
        wins: query.data?.wins ?? [],
      }),
    [puzzle, difficulty, month, today, query.data],
  );
  const open = days.find((d) => d.day === picked);
  const game = open?.kind === "game" ? open.game : null;
  const replaying = game !== null;

  // Keyboard focus follows into the replay and back to the day it came from.
  useEffect(() => {
    if (replaying) {
      backRef.current?.focus();
    } else if (cameFrom.current) {
      grid.current?.querySelector<HTMLElement>(`[data-day="${cameFrom.current}"]`)?.focus();
      cameFrom.current = null;
    }
  }, [replaying]);

  const close = (
    <DialogPrimitive.Close aria-label={t("search.keys.close")} className={iconButton}>
      <X size={16} aria-hidden="true" />
    </DialogPrimitive.Close>
  );

  if (game) {
    const back = () => {
      cameFrom.current = game.day;
      setPicked(null);
    };
    return (
      <>
        <div className="flex items-center justify-between gap-3">
          <button ref={backRef} type="button" onClick={back} className={puzzlePill}>
            <ArrowLeft size={13} aria-hidden="true" />
            {t("cal.back")}
          </button>
          {close}
        </div>
        <Replay game={game} today={today} onBack={back} onPlay={onPlay} />
      </>
    );
  }

  const tried = days.some((d) => d.kind === "game" || d.kind === "solved");
  const header = (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="eyebrow text-primary/80">{t("cal.open")}</p>
        <DialogPrimitive.Title className="mt-1.5 text-2xl leading-tight font-semibold tracking-[-0.02em] text-foreground">
          {t(NAME[puzzle])}
        </DialogPrimitive.Title>
      </div>
      {close}
    </div>
  );

  if (!ready) return <div className="min-h-72">{header}</div>;
  if (!user) {
    return (
      <>
        {header}
        <div className="mt-5 border-t border-white/[0.08] pt-5 pb-2">
          <h3 className="text-lg font-semibold text-foreground">{t("cal.signIn.title")}</h3>
          <p className="mt-2 max-w-md text-[15px] leading-relaxed text-pretty text-muted-foreground">
            {t("cal.signIn.body")}
          </p>
          <Link
            to="/quiz"
            search={{ mode: "in", returnTo }}
            className={`${puzzlePrimary} mt-5`}
          >
            {t("cal.signIn.cta")}
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </>
    );
  }

  const goTo = (next: string) => {
    setMonth(next);
    setPicked(null);
  };
  return (
    <>
      {header}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 max-sm:justify-center">
        <div className="flex items-center gap-1.5 max-sm:w-full max-sm:justify-between">
          <button
            type="button"
            aria-label={t("cal.prev")}
            title={t("cal.prev")}
            onClick={() => goTo(shiftMonth(month, -1))}
            className={iconButton}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <h3
            aria-live="polite"
            className="min-w-[10.5rem] text-center text-base font-semibold text-foreground tabular-nums first-letter:uppercase"
          >
            {dates.month(month)}
          </h3>
          <button
            type="button"
            aria-label={t("cal.next")}
            title={t("cal.next")}
            disabled={month >= monthOf(today)}
            onClick={() => goTo(shiftMonth(month, 1))}
            className={iconButton}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
        <DifficultyToggle
          value={difficulty}
          onChange={(d) => {
            setDifficulty(d);
            setPicked(null);
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className={`mt-4 grid grid-cols-7 gap-1 text-center sm:gap-1.5 ${mono} text-[10.5px] tracking-[0.1em] text-muted-foreground/70 uppercase`}
      >
        {t("cal.weekdays")
          .split(",")
          .map((d) => (
            <span key={d}>{d}</span>
          ))}
      </div>
      <div
        ref={grid}
        role="group"
        aria-label={dates.month(month)}
        aria-busy={query.isPending}
        className={`mt-1.5 grid grid-cols-7 gap-1 transition-opacity sm:gap-1.5 ${
          query.isPending ? "opacity-50 motion-safe:animate-pulse" : ""
        }`}
      >
        {days.map((d, i) => (
          <Cell
            key={d.day}
            cell={d}
            today={d.day === today}
            selected={d.day === picked}
            column={i === 0 ? leadingBlanks(month) + 1 : undefined}
            onPick={() => setPicked(d.day === picked ? null : d.day)}
          />
        ))}
      </div>

      <div aria-live="polite" className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
        {query.isError ? (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {t("cal.error")}
            <button
              type="button"
              onClick={() => void query.refetch()}
              className={`min-h-11 rounded-sm text-baby-blue underline underline-offset-4 hover:text-foreground lg:min-h-0 ${focusRing}`}
            >
              {t("rated.tryAgain")}
            </button>
          </p>
        ) : open?.kind === "solved" ? (
          <p className="text-foreground/85">
            <span className="font-medium text-primary">
              {dates.day(open.day)} · {t("result.solved")}
            </span>
            <br />
            {t("cal.solvedNote")}
          </p>
        ) : query.isPending ? (
          <p>{t("cal.loading")}</p>
        ) : !tried ? (
          <p>{t("cal.empty")}</p>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-white/[0.08] pt-3 text-xs text-muted-foreground">
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
          {[
            BADGE.won,
            ...(puzzle === "messier" ? [BADGE.lost] : []),
            BADGE.forfeited,
            BADGE.unfinished,
          ].map(({ label, icon: Icon, tone }) => (
            <li key={label} className="inline-flex items-center gap-1.5">
              <Icon size={12} strokeWidth={2.5} aria-hidden="true" className={tone} />
              {t(label)}
            </li>
          ))}
        </ul>
        <p>{t("cal.utc")}</p>
      </div>
    </>
  );
}

function Cell({
  cell,
  today,
  selected,
  column,
  onPick,
}: {
  cell: ArchiveDay;
  today: boolean;
  selected: boolean;
  /** Where the 1st goes; the other days follow it. */
  column?: number;
  onPick: () => void;
}) {
  const { t } = useI18n();
  const dates = useDates();
  const number = Number(cell.day.slice(8));
  const base = `relative aspect-square min-w-0 overflow-hidden rounded-md border sm:rounded-lg ${
    today ? "ring-1 ring-primary/70" : ""
  }`;
  const corner = `absolute top-0.5 left-1 sm:top-1 sm:left-1.5 ${mono} text-[10.5px] leading-tight tabular-nums sm:text-xs`;
  const name = `${dates.day(cell.day)}${today ? ` (${t("cal.today")})` : ""}`;
  const style = { gridColumnStart: column };

  if (cell.kind === "empty" || cell.kind === "future") {
    return (
      <div
        style={style}
        aria-label={today ? name : undefined}
        className={`${base} ${cell.kind === "future" ? "border-white/[0.03]" : "border-white/[0.06]"}`}
      >
        <span
          className={`${corner} ${
            cell.kind === "future" ? "text-muted-foreground/30" : "text-muted-foreground/70"
          }`}
        >
          {number}
        </span>
      </div>
    );
  }

  const button = `${base} cursor-pointer transition hover:border-baby-blue/60 ${focusRing}`;
  if (cell.kind === "solved") {
    return (
      <button
        type="button"
        style={style}
        data-day={cell.day}
        data-kind="solved"
        aria-label={`${name}: ${t("result.solved")}`}
        aria-pressed={selected}
        title={t("cal.solvedNote")}
        onClick={onPick}
        className={`${button} ${selected ? "border-primary/60" : "border-white/[0.1]"} bg-primary/[0.04]`}
      >
        <span className={`${corner} text-muted-foreground`}>{number}</span>
        <Check
          aria-hidden="true"
          strokeWidth={2}
          className="absolute top-1/2 left-1/2 size-[38%] -translate-x-1/2 -translate-y-[35%] text-primary/75"
        />
      </button>
    );
  }

  const { game } = cell;
  const { label, icon: Icon, tone } = badgeOf(game);
  const score = shortScore(game);
  const spoken = [
    t(today && game.status === "in_progress" ? "daily.status.playing" : label),
    score && `${t(game.puzzle === "constellio" ? "result.score" : "result.guesses")} ${score}`,
  ].filter(Boolean);
  return (
    <button
      type="button"
      style={style}
      data-day={cell.day}
      data-kind={game.status}
      aria-label={`${name}: ${spoken.join(", ")}`}
      title={spoken.join(" · ")}
      onClick={onPick}
      className={`${button} border-white/[0.14] bg-[oklch(0.17_0.035_265)]`}
    >
      <SkyPreview game={game} className="absolute inset-0 size-full" />
      <span
        className={`${corner} text-foreground [text-shadow:0_0_3px_#000,0_0_3px_#000,0_1px_2px_#000]`}
      >
        {number}
      </span>
      {score ? (
        <span
          className={`absolute bottom-1 left-1.5 hidden ${mono} text-[10.5px] leading-tight text-foreground/90 tabular-nums [text-shadow:0_0_3px_#000,0_0_3px_#000] sm:block`}
        >
          {score}
        </span>
      ) : null}
      <span className="absolute right-0.5 bottom-0.5 grid size-3.5 place-items-center rounded-full bg-background/85 sm:right-1 sm:bottom-1 sm:size-4">
        <Icon aria-hidden="true" strokeWidth={3} className={`size-2.5 sm:size-3 ${tone}`} />
      </span>
    </button>
  );
}

/** The finish screen of one saved game, with its globe and its log. */
function Replay({
  game,
  today,
  onBack,
  onPlay,
}: {
  game: ArchivedGame;
  today: string;
  onBack: () => void;
  onPlay?: (difficulty: Difficulty) => void;
}) {
  const { t } = useI18n();
  const dates = useDates();
  const { day, difficulty, puzzle } = game;
  const stillOpen = game.status === "in_progress" && day === today;
  const { label, icon: Icon, tone } = badgeOf(game);
  const pill = `inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-2.5 py-1 ${mono} text-[10.5px] tracking-[0.12em] uppercase`;

  const footer = (
    <button
      type="button"
      onClick={onBack}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-1 ${mono} text-[11px] tracking-[0.18em] text-muted-foreground uppercase transition hover:text-foreground lg:min-h-9 ${focusRing}`}
    >
      <ArrowLeft size={13} aria-hidden="true" />
      {t("cal.back")}
    </button>
  );
  const play = (
    <>
      {t("cal.play")}
      <ArrowRight size={13} aria-hidden="true" />
    </>
  );

  return (
    <div data-replay={day}>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
        <div>
          <p className="eyebrow text-primary/80">{t(NAME[puzzle])}</p>
          <DialogPrimitive.Title className="mt-1.5 text-xl leading-tight font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
            {dates.day(day)}{" "}
            <span className={`${mono} text-xs font-normal text-muted-foreground`}>UTC</span>
          </DialogPrimitive.Title>
        </div>
        <ul className="flex flex-wrap gap-1.5">
          <li className={`${pill} text-foreground/85`}>
            {t(difficulty === "easy" ? "game.easy" : "game.hard")}
          </li>
          <li className={`${pill} ${tone}`}>
            <Icon size={11} strokeWidth={2.5} aria-hidden="true" />
            {t(stillOpen ? "daily.status.playing" : label)}
          </li>
          {game.hint ? <li className={`${pill} text-[#ffc547]`}>{t("cal.hintUsed")}</li> : null}
        </ul>
      </div>

      {stillOpen ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-baby-blue/25 bg-baby-blue/[0.05] px-4 py-3">
          <p className="min-w-0 flex-1 basis-56 text-[13px] leading-relaxed text-foreground/85">
            {t("cal.stillOpen")}
          </p>
          {onPlay ? (
            <button type="button" onClick={() => onPlay(difficulty)} className={puzzlePrimary}>
              {play}
            </button>
          ) : (
            <Link
              to={PATH[puzzle]}
              // The game opens in the mode last chosen, so choose this one.
              onClick={() => window.localStorage.setItem(`${puzzle}:difficulty`, difficulty)}
              className={puzzlePrimary}
            >
              {play}
            </Link>
          )}
        </div>
      ) : null}

      <div className="mt-4">
        <Suspense
          fallback={
            <div className="grid h-[min(46svh,26rem)] min-h-60 place-items-center rounded-xl border border-white/[0.08]">
              <p className="eyebrow text-muted-foreground">{t("game.loading")}</p>
            </div>
          }
        >
          <ReplayGlobe key={`${puzzle} ${difficulty} ${day}`} game={game} />
        </Suspense>
      </div>

      {game.puzzle === "constellio" ? (
        <>
          <ConstellioResult
            chain={game.chain}
            start={game.start}
            target={game.target}
            optimal={game.optimal}
            status={
              game.status === "won" || game.status === "forfeited" ? game.status : "unfinished"
            }
            puzzleKey={`${day} · ${difficulty.toUpperCase()}`}
            hintUsed={game.hint}
            score={game.score}
            footer={footer}
          />
          <h3
            className={`mt-6 mb-3 ${mono} text-[10.5px] tracking-[0.28em] text-primary/80 uppercase`}
          >
            {t("game.log")}
          </h3>
          <HopLog chain={game.chain} start={game.start} target={game.target} playing={false} />
        </>
      ) : (
        <>
          <MessierResult
            guesses={game.guesses}
            answer={game.answer}
            status={
              game.status === "in_progress"
                ? "unfinished"
                : game.status === "lost"
                  ? "failed"
                  : game.status
            }
            difficulty={difficulty}
            day={day}
            hintUsed={game.hint}
            footer={footer}
          />
          <div className="mt-6">
            <GuessLog guesses={game.guesses} answer={game.answer?.n ?? null} />
          </div>
        </>
      )}
    </div>
  );
}
