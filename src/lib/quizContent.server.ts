import { splitFrontMatter } from "./problemParse";
import type { QuizCategory } from "./quizRating";

export type QuizQuestion = {
  id: string;
  category: QuizCategory;
  text: string;
  choices: string[];
  answer: number; // 0-based
  initialRating: number;
};

// Server-only: answers never reach the browser bundle.
const files = import.meta.glob("../../content/quiz/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function parseChoices(value: string) {
  const v = value.trim();
  const inner = v.startsWith("[") && v.endsWith("]") ? v.slice(1, -1) : v;
  return inner
    .split(",")
    .map((s) => s.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

function parse(path: string, raw: string): QuizQuestion | null {
  const parts = path.split("/");
  const file = parts.pop() ?? "";
  const folder = parts.pop() ?? "";
  if (/^(readme|template)\.md$/i.test(file)) return null;
  if (folder !== "general-knowledge" && folder !== "short-problems") return null;
  const { meta, body } = splitFrontMatter(raw);

  let text = body;
  let choices = meta["choices"] ? parseChoices(meta["choices"]) : [];
  // Alternative: a "## Choices" section with one "- choice" per line.
  const m = /^##\s+choices\s*$/im.exec(body);
  if (m) {
    text = body.slice(0, m.index);
    choices = body
      .slice(m.index + m[0].length)
      .split("\n")
      .map((l) => /^\s*[-*]\s+(.*)$/.exec(l)?.[1]?.trim())
      .filter((c): c is string => !!c);
  }
  const answer = Number(meta["answer"]) - 1;
  if (choices.length < 2 || !Number.isInteger(answer) || answer < 0 || answer >= choices.length) {
    console.warn(`[quiz] Skipping ${path}: needs 2+ choices and a valid answer number.`);
    return null;
  }
  const rating = Number(meta["rating"]);
  return {
    id: `${folder}/${file.replace(/\.md$/i, "")}`,
    category: folder,
    text: text.trim(),
    choices,
    answer,
    initialRating: Number.isFinite(rating) ? Math.min(5000, Math.max(0, Math.round(rating))) : 1000,
  };
}

export const QUIZ_QUESTIONS: QuizQuestion[] = Object.entries(files)
  .map(([p, raw]) => parse(p, raw))
  .filter((q): q is QuizQuestion => q !== null);
