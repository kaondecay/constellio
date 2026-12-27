/**
 * Sky Gym session engine: picks questions, builds the choices and scores a
 * round. It works on plain ids and a position function, so it does not know
 * whether it trains constellations or Messier objects (or a later mode).
 */

/** Sky position in degrees. */
export type SkyPoint = { ra: number; dec: number };

export const CHOICE_COUNT = 4;

/** `choices` is null when the answer is typed. */
export type Question = { target: string; choices: string[] | null };

/** One reply; `given` is null when the question was skipped. */
export type Reply = { given: string | null };

export type Outcome = "correct" | "wrong" | "skipped" | "timedOut";
/** One question of a finished round, whatever became of it. */
export type Result = { target: string; given: string | null; outcome: Outcome };
export type Miss = Result & { outcome: Exclude<Outcome, "correct"> };

/** The summary's tabs, in order. */
export const BUCKETS = ["wrong", "correct", "skipped"] as const;
export type Bucket = (typeof BUCKETS)[number];
export const DEFAULT_BUCKET: Bucket = "wrong";

/** Fisher–Yates, on a copy. */
export function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Angular separation in degrees. */
export function separationDeg(a: SkyPoint, b: SkyPoint): number {
  const rad = Math.PI / 180;
  const c =
    Math.sin(a.dec * rad) * Math.sin(b.dec * rad) +
    Math.cos(a.dec * rad) * Math.cos(b.dec * rad) * Math.cos((a.ra - b.ra) * rad);
  return Math.acos(Math.max(-1, Math.min(1, c))) / rad;
}

export type ChoiceSource = {
  /** Items of the chosen tier: the wrong choices come from here. */
  pool: readonly string[];
  /** Every item of the mode, used only when the pool is too small. */
  all: readonly string[];
  position: (id: string) => SkyPoint;
  /** Wrong choices closer to the target than this (degrees) are left out. */
  minSeparation?: number;
};

/**
 * The target and three wrong choices, shuffled. Wrong choices are drawn from
 * the third of the pool nearest the target (at least eight), so they are
 * plausible, but never from right beside it, where the marker could not tell
 * them apart.
 */
export function buildChoices(
  target: string,
  { pool, all, position, minSeparation = 0 }: ChoiceSource,
  rng: () => number = Math.random,
): string[] {
  const at = position(target);
  const usable = (ids: readonly string[]) =>
    [...new Set(ids)]
      .filter((id) => id !== target)
      .map((id) => ({ id, d: separationDeg(at, position(id)) }))
      .filter((c) => c.d >= minSeparation)
      .sort((a, b) => a.d - b.d)
      .map((c) => c.id);
  /** Up to `n` ids drawn from the nearest third (at least eight) of `ids`. */
  const draw = (ids: string[], n: number) =>
    shuffle(ids.slice(0, Math.max(8, Math.ceil(ids.length / 3))), rng).slice(0, n);
  const need = CHOICE_COUNT - 1;
  const wrong = draw(usable(pool), need);
  if (wrong.length < need) {
    const rest = usable(all).filter((id) => !wrong.includes(id));
    wrong.push(...draw(rest, need - wrong.length));
  }
  return shuffle([target, ...wrong], rng);
}

/** A round of `count` different targets (at most all of `targets`), in random order. */
export function buildSession(
  {
    targets,
    count,
    choices,
  }: {
    targets: readonly string[];
    count: number;
    /** Multiple choice when set; null for typed answers. */
    choices: ChoiceSource | null;
  },
  rng: () => number = Math.random,
): Question[] {
  const unique = [...new Set(targets)];
  return shuffle(unique, rng)
    .slice(0, effectiveCount(count, unique.length))
    .map((target) => ({ target, choices: choices ? buildChoices(target, choices, rng) : null }));
}

/** A chosen count ("all" or a number) held to 1..available. */
export function effectiveCount(wanted: number | "all", available: number): number {
  if (wanted === "all" || wanted >= available) return available;
  return Math.max(1, Math.floor(wanted) || 1);
}

/** What became of question `i`; no reply at all means the clock ran out. */
export function outcomeOf(question: Question, reply: Reply | undefined): Outcome {
  if (!reply) return "timedOut";
  if (reply.given === null) return "skipped";
  return reply.given === question.target ? "correct" : "wrong";
}

/** Every question with its reply and outcome, in the order asked. */
export function resultsOf(questions: readonly Question[], replies: readonly Reply[]): Result[] {
  return questions.map((q, i) => ({
    target: q.target,
    given: replies[i]?.given ?? null,
    outcome: outcomeOf(q, replies[i]),
  }));
}

/** Results by summary tab; timed-out questions went unanswered, so they count as skipped. */
export function bucketResults(results: readonly Result[]): Record<Bucket, Result[]> {
  const buckets: Record<Bucket, Result[]> = { wrong: [], correct: [], skipped: [] };
  for (const r of results) buckets[r.outcome === "timedOut" ? "skipped" : r.outcome].push(r);
  return buckets;
}

export function summarize(questions: readonly Question[], replies: readonly Reply[]) {
  const missed = resultsOf(questions, replies).filter((r): r is Miss => r.outcome !== "correct");
  const total = questions.length;
  const score = total - missed.length;
  return { score, total, percent: total ? Math.round((score / total) * 100) : 0, missed };
}

/** Score per group (e.g. difficulty tier), in the order given, empty groups left out. */
export function breakdown<G>(
  questions: readonly Question[],
  replies: readonly Reply[],
  groups: readonly G[],
  groupOf: (target: string) => G,
): { group: G; score: number; total: number }[] {
  return groups
    .map((group) => {
      const own = questions
        .map((q, i) => ({ target: q.target, outcome: outcomeOf(q, replies[i]) }))
        .filter((q) => groupOf(q.target) === group);
      return {
        group,
        score: own.filter((q) => q.outcome === "correct").length,
        total: own.length,
      };
    })
    .filter((g) => g.total > 0);
}

export type ScoreBand = "perfect" | "great" | "good" | "start";

/** 100% · 80–99% · 50–79% · below 50%, on the rounded percentage shown. */
export function scoreBand(score: number, total: number): ScoreBand {
  if (total > 0 && score === total) return "perfect";
  const percent = total ? Math.round((score / total) * 100) : 0;
  return percent >= 80 ? "great" : percent >= 50 ? "good" : "start";
}

/**
 * The key of the message under the band title. With nothing wrong but something
 * unanswered (`skipped` counts timed-out questions too), "practice the ones
 * below" would not fit, so that round gets its own.
 */
export function scoreNote(band: ScoreBand, wrong: number, skipped: number) {
  if (wrong === 0 && skipped > 0) {
    return skipped === 1 ? "gym.note.skippedOne" : "gym.note.skippedMany";
  }
  return `gym.band.${band}.note` as const;
}

/** Seconds as m:ss. Countdowns round up, so 0:00 shows only when time is out. */
export function formatClock(seconds: number, countdown = false): string {
  const s = Math.max(0, countdown ? Math.ceil(seconds) : Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
