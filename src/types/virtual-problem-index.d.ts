declare module "virtual:problem-index" {
  import type { ProblemSummary } from "@/lib/problemParse";
  const index: ProblemSummary[];
  export default index;
}

declare module "virtual:quiz-questions" {
  import type { QuizQuestion } from "@/lib/quizContent.server";
  const questions: QuizQuestion[];
  export default questions;
}
