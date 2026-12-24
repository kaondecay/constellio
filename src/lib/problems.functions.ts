import { createIsomorphicFn, createServerFn } from "@tanstack/react-start";
import type { NumericCheck } from "./numericAnswer";
import type { ParsedProblem, ProblemSummary } from "./problemParse";

/**
 * Problem files change only with a deploy, so in production a loaded index or
 * problem stays fresh for the whole visit: returning to the bank, changing a
 * filter or going back to a problem reuses it instead of calling the Worker
 * again. Dev refetches every time, so edits to content/ show on the next click.
 */
export const PROBLEM_STALE_TIME = import.meta.env.DEV ? 0 : Infinity;

/**
 * The problem list as a static file, built by vite-plugins/problem-index.ts
 * (and served live by its dev middleware). Same fields as ProblemSummary.
 */
export const PROBLEM_INDEX_URL = "/problem-index.json";

export const getProblemIndex = createServerFn({ method: "GET" }).handler(
  async (): Promise<ProblemSummary[]> => {
    const { getProblemsIndex } = await import("./problemContent.server");
    return getProblemsIndex();
  },
);

/**
 * The /problem-bank list. Server rendering (and prerendering) reads it in
 * process; the browser downloads the static PROBLEM_INDEX_URL, which
 * Cloudflare serves from its assets without running the Worker. Asset
 * responses are revalidated by ETag, so a new deploy is picked up at once.
 */
export const loadProblemIndex = createIsomorphicFn()
  .server(() => getProblemIndex())
  .client(async (): Promise<ProblemSummary[]> => {
    const res = await fetch(PROBLEM_INDEX_URL);
    if (!res.ok) throw new Error(`${PROBLEM_INDEX_URL}: ${res.status}`);
    return (await res.json()) as ProblemSummary[];
  });

/**
 * A problem as the page receives it: the numerical checker's target stays on
 * the server; the page only learns that a check exists and its unit.
 */
export type ProblemView = Omit<ParsedProblem, "numeric"> & {
  numericCheck: { unit: string | null } | null;
};

export const getProblemById = createServerFn({ method: "GET" })
  .inputValidator((id: string) => id)
  .handler(
    async ({
      data: id,
    }): Promise<{ problem: ProblemView | null; siblings: ProblemSummary[] }> => {
      const { loadProblem, getProblemsIndex } = await import("./problemContent.server");
      const [problem, index] = await Promise.all([loadProblem(id), getProblemsIndex()]);
      if (!problem) return { problem: null, siblings: [] };
      const siblings = index.filter(
        (p) => p.contest === problem.contest && p.year === problem.year,
      );
      const { numeric, ...rest } = problem;
      return {
        problem: { ...rest, numericCheck: numeric ? { unit: numeric.unit } : null },
        siblings,
      };
    },
  );

/**
 * Grades a typed numerical answer (10% relative tolerance) on the server, so
 * the target value never reaches the browser before the answer is revealed.
 */
export const checkProblemAnswer = createServerFn({ method: "POST" })
  .inputValidator((input: { id: string; value: string }) => ({
    id: String(input?.id ?? "").slice(0, 200),
    // Longer than the parser accepts, so a cut value is rejected, not graded.
    value: String(input?.value ?? "").slice(0, 200),
  }))
  .handler(async ({ data }): Promise<NumericCheck | { result: "unavailable" }> => {
    const [{ loadProblem }, { checkNumericAnswer }] = await Promise.all([
      import("./problemContent.server"),
      import("./numericAnswer"),
    ]);
    const problem = await loadProblem(data.id);
    if (!problem?.numeric) return { result: "unavailable" };
    return checkNumericAnswer(data.value, problem.numeric);
  });
