import { createServerFn } from "@tanstack/react-start";
import type { NumericCheck } from "./numericAnswer";
import type { ParsedProblem, ProblemSummary } from "./problemParse";

export const getProblemIndex = createServerFn({ method: "GET" }).handler(
  async (): Promise<ProblemSummary[]> => {
    const { getProblemsIndex } = await import("./problemContent.server");
    return getProblemsIndex();
  },
);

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
    value: String(input?.value ?? "").slice(0, 100),
  }))
  .handler(async ({ data }): Promise<{ result: NumericCheck | "unavailable" }> => {
    const [{ loadProblem }, { checkNumericAnswer }] = await Promise.all([
      import("./problemContent.server"),
      import("./numericAnswer"),
    ]);
    const problem = await loadProblem(data.id);
    if (!problem?.numeric) return { result: "unavailable" };
    return { result: checkNumericAnswer(data.value, problem.numeric.value) };
  });
export type ProblemSearchHit = {
  id: string;
  title: string;
  contest: string;
  year: number;
  /** Statement excerpt around the match. */
  snippet: string;
};

/** Site-wide search over problem ids, titles, topics and statements. */
export const searchProblems = createServerFn({ method: "GET" })
  .inputValidator((q: string) => String(q ?? "").slice(0, 100))
  .handler(async ({ data: q }): Promise<ProblemSearchHit[]> => {
    const { searchTerms, scoreFields, snippet } = await import("./siteSearch");
    const terms = searchTerms(q);
    if (!terms.length || q.trim().length < 2) return [];
    const { getProblemSearchCorpus } = await import("./problemContent.server");
    const corpus = await getProblemSearchCorpus();
    return corpus
      .map((doc) => ({
        doc,
        score: scoreFields(terms, [
          { text: doc.id, weight: 12 },
          { text: doc.title, weight: 10 },
          { text: `${doc.contest} ${doc.year || ""}`, weight: 6 },
          { text: doc.topics.join(" · "), weight: 5 },
          { text: doc.text, weight: 2 },
        ]),
      }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.doc.id.localeCompare(b.doc.id))
      .slice(0, 8)
      .map(({ doc }) => ({
        id: doc.id,
        title: doc.title,
        contest: doc.contest,
        year: doc.year,
        snippet: snippet(doc.text, terms),
      }));
  });
