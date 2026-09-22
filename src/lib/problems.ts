import type { ParsedProblem, ProblemSummary } from "./problemParse";

/** A problem, parsed from its Markdown file in `content/problems/`. */
export type Problem = ParsedProblem;

export type ProblemListItem = ProblemSummary;

/** Contests shown in the filter bar. Extend freely as the bank grows. */
export const CONTESTS = [
  "IOAA",
  "IOAA jr.",
  "IAO",
  "USAAAO",
  "US First Round",
  "US NAC",
  "US Third Round",
  "ONAA",
  "OJAA",
  "BAAO",
  "APAO",
  "Other",
] as const;

export const FIRST_YEAR = 1996;
export const LAST_YEAR = 2026;

export const YEARS = Array.from(
  { length: LAST_YEAR - FIRST_YEAR + 1 },
  (_, i) => LAST_YEAR - i,
);

export const TOPICS = [
  "Spherical astronomy",
  "Astrometry",
  "Celestial mechanics",
  "Time",
  "Precession",
  "Distances",
  "Magnitudes",
  "Radiation",
  "Stellar physics",
  "Binary stars",
  "Compact objects",
  "Exoplanets",
  "Planetary science",
  "Photometry",
  "Spectroscopy",
  "Instruments",
  "Optics",
  "Observation",
  "Constellations",
  "Galaxies",
  "Cosmology",
  "Data analysis",
] as const;

export const PAGE_SIZE = 40;

export function difficultyLabel(stars: number) {
  return (
    ["Very easy", "Easy", "Medium", "Hard", "Very hard"][stars - 1] ?? "Medium"
  );
}
