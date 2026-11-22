import { createServerFn } from "@tanstack/react-start";
import type { ParsedProblem, ProblemSummary } from "./problemParse";

export const getProblemIndex = createServerFn({ method: "GET" }).handler(
  async (): Promise<ProblemSummary[]> => {
    const { getProblemsIndex } = await import("./problemContent.server");
    return getProblemsIndex();
  },
);

export const getProblemById = createServerFn({ method: "GET" })
  .inputValidator((id: string) => id)
  .handler(
    async ({
      data: id,
    }): Promise<{ problem: ParsedProblem | null; siblings: ProblemSummary[] }> => {
      const { loadProblem, getProblemsIndex } = await import("./problemContent.server");
      const [problem, index] = await Promise.all([loadProblem(id), getProblemsIndex()]);
      if (!problem) return { problem: null, siblings: [] };
      const siblings = index.filter(
        (p) => p.contest === problem.contest && p.year === problem.year,
      );
      return { problem, siblings };
    },
  );