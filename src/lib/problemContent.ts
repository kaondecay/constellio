import problemIndex from "virtual:problem-index";

import {
  isProblemFile,
  parseProblem,
  type ParsedProblem,
  type ProblemSummary,
} from "./problemParse";

/** Summary rows for the list page (built at compile time, no network call). */
export const PROBLEM_INDEX: ProblemSummary[] = problemIndex;

const files = import.meta.glob("../../content/problems/**/*.md", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;

function idOf(filePath: string) {
  return (filePath.split("/").pop() ?? filePath).replace(/\.md$/i, "");
}

/** Loads one problem's full text on demand. */
export async function loadProblem(id: string): Promise<ParsedProblem | null> {
  const entry = Object.entries(files).find(
    ([filePath]) => isProblemFile(filePath) && idOf(filePath) === id,
  );
  if (!entry) return null;
  const raw = await entry[1]();
  return parseProblem(raw, id);
}
