declare module "virtual:problem-index" {
  import type { ProblemSummary } from "@/lib/problemParse";
  const index: ProblemSummary[];
  export default index;
}

declare module "virtual:quiz-questions" {
  import type { QuizQuestion } from "@/lib/quizContent.server";
  /** Without solutions: see virtual:quiz-solutions. */
  const questions: QuizQuestion[];
  export default questions;
}

declare module "virtual:quiz-solutions" {
  import type { QuizSolutions } from "@/lib/quizContent.server";
  const solutions: QuizSolutions;
  export default solutions;
}
