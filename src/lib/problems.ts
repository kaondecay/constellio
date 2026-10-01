import type { ParsedProblem, ProblemSummary } from "./problemParse";

/** A problem, parsed from its Markdown file in `content/problems/`. */
export type Problem = ParsedProblem;

export type ProblemListItem = ProblemSummary;

/** Contests shown in the filter bar. Extend freely as the bank grows. */
export const CONTESTS = [
  "IOAA",
  "IOAA jr.",
  "USAAAO",
  "ONAA",
  "OJAA",
  "Other",
] as const;

export const FIRST_YEAR = 2007;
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

export function difficultyLabel(stars: number) {
  return (
    ["Very easy", "Easy", "Medium", "Hard", "Very hard"][stars - 1] ?? "Medium"
  );
}
