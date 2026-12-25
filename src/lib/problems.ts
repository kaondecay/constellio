import type { ParsedProblem, ProblemSummary } from "./problemParse";
import { isGrilaId } from "./quizChoices";

/** A problem, parsed from its Markdown file in `content/problems/`. */
export type Problem = ParsedProblem;

export type ProblemListItem = ProblemSummary;

/**
 * Contests shown in the filter bar and, without "Other", in the header's
 * Problems menu (SiteNav). Extend freely as the bank grows.
 */
export const CONTESTS = [
  "IOAA",
  "IOAA Jr.",
  "USAAAO",
  "ONAA",
  "OJAA",
  "Other",
] as const;

/** The olympiads themselves, without the catch-all "Other". */
export const OLYMPIADS = CONTESTS.filter((c) => c !== "Other");
export type Olympiad = (typeof OLYMPIADS)[number];

export const FIRST_YEAR = 2007;
export const LAST_YEAR = 2026;

export const YEARS = Array.from(
  { length: LAST_YEAR - FIRST_YEAR + 1 },
  (_, i) => LAST_YEAR - i,
);

export const TOPICS = [
  "Spherical astronomy",
  "Celestial mechanics",
  "Time",
  "Coordinates",
  "Distance Ladder",
  "Magnitudes",
  "Radiation",
  "Stellar physics",
  "Binaries and Variables",
  "Black Holes",
  "Exoplanets",
  "Planetary science",
  "Photometry",
  "Spectroscopy",
  "Instruments",
  "Optics and Detectors",
  "Galaxies",
  "Cosmology",
  "Data analysis",
] as const;

export const PAGE_SIZE = 40;

/** Multiple choice: a grilă id (`-g-`) or `mcq: true`, as on the problem page. */
export function isMcqProblem(p: Pick<ProblemListItem, "id" | "mcq">) {
  return p.mcq === true || isGrilaId(p.id);
}

export function difficultyLabel(stars: number) {
  return (
    ["Very easy", "Easy", "Medium", "Hard", "Very hard"][stars - 1] ?? "Medium"
  );
}

/**
 * Problem-bank filters as they appear in the URL. Lists are comma-separated
 * (`?contest=OJAA,ONAA&year=2021,2022`). A purely numeric value is kept as a
 * number so the router writes `year=2022` instead of a quoted string.
 */
export type ProblemBankSearch = {
  contest?: string;
  year?: string | number;
  category?: string;
  difficulty?: string | number;
  /** One round/category, matched exactly (it may contain commas, e.g. "Juniori, Seniori"). */
  round?: string;
  q?: string;
  /** 1: multiple-choice problems are left out. Absent when off. */
  nonmcq?: 1;
};

export type ProblemBankFilters = {
  contests: string[];
  years: number[];
  topics: string[];
  difficulties: number[];
  round: string;
  search: string;
  nonMcq: boolean;
};

function listOf(value: unknown): string[] {
  const parts = Array.isArray(value) ? value : value == null ? [] : [value];
  return parts
    .flatMap((v) => String(v).split(","))
    .map((v) => v.trim())
    .filter(Boolean);
}

function joinParam(values: (string | number)[]): string | number | undefined {
  if (!values.length) return undefined;
  const joined = values.join(",");
  return /^\d+$/.test(joined) ? Number(joined) : joined;
}

/** Normalises raw URL search params (also `edition` → year, `topic` → category). */
export function parseProblemBankSearch(raw: Record<string, unknown>): ProblemBankSearch {
  const filters = readProblemBankFilters({
    contest: listOf(raw.contest).join(","),
    year: listOf(raw.year ?? raw.edition).join(","),
    category: listOf(raw.category ?? raw.topic).join(","),
    difficulty: listOf(raw.difficulty).join(","),
    round: raw.round == null ? undefined : String(raw.round).trim() || undefined,
    q: raw.q == null ? undefined : String(raw.q),
    nonmcq: String(raw.nonmcq) === "1" ? 1 : undefined,
  });
  return toProblemBankSearch(filters);
}

/** Turns URL params into filter lists; contests match case-insensitively. */
export function readProblemBankFilters(search: ProblemBankSearch): ProblemBankFilters {
  const contests = listOf(search.contest)
    .map((c) => CONTESTS.find((known) => known.toLowerCase() === c.toLowerCase()) ?? c)
    .filter((c, i, all) => all.indexOf(c) === i);
  const years = listOf(search.year)
    .map(Number)
    .filter((y) => Number.isInteger(y) && y > 0);
  const topics = listOf(search.category)
    .map((t) => TOPICS.find((known) => known.toLowerCase() === t.toLowerCase()) ?? t)
    .filter((t, i, all) => all.indexOf(t) === i);
  const difficulties = listOf(search.difficulty)
    .map(Number)
    .filter((d) => Number.isInteger(d) && d >= 1 && d <= 5);
  return {
    contests,
    years: [...new Set(years)],
    topics,
    difficulties: [...new Set(difficulties)],
    round: search.round ?? "",
    search: search.q ?? "",
    nonMcq: search.nonmcq === 1,
  };
}

export function toProblemBankSearch(f: ProblemBankFilters): ProblemBankSearch {
  const out: ProblemBankSearch = {};
  const contest = joinParam(f.contests);
  const year = joinParam(f.years);
  const category = joinParam(f.topics);
  const difficulty = joinParam(f.difficulties);
  if (contest !== undefined) out.contest = String(contest);
  if (year !== undefined) out.year = year;
  if (category !== undefined) out.category = String(category);
  if (difficulty !== undefined) out.difficulty = difficulty;
  if (f.round) out.round = f.round;
  if (f.search) out.q = f.search;
  if (f.nonMcq) out.nonmcq = 1;
  return out;
}
