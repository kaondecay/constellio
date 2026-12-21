import { isProblemFile, parseProblem, splitFrontMatter, type ParsedProblem } from "./problemParse";
import { parseAnswerLetter, splitChoices } from "./quizChoices";
import type { QuizCategory } from "./quizRating";

/** Problem-bank details of a question that comes from a contest paper. */
export type QuizProblemInfo = {
  id: string;
  title: string;
  contest: string;
  year: number;
  round: string | null;
  topics: string[];
  difficulty: number;
  solution: string | null;
};

export type QuizQuestion = {
  id: string;
  category: QuizCategory;
  text: string;
  choices: string[];
  answer: number; // 0-based
  initialRating: number;
  /** Set when the question is (or copies) an OJAA/ONAA/USAAAO problem-bank file. */
  problem?: QuizProblemInfo;
};

// Server-only: answers never reach the browser bundle.
const files = import.meta.glob("../../content/quiz/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

// Multiple-choice ("grilă") problems of the Romanian olympiads and of the
// USAAAO First Round (its NAO multiple choice stays in the problem bank only).
const problemFiles = import.meta.glob(
  [
    "../../content/problems/{ojaa,onaa}-*/*-g-*.md",
    "../../content/problems/usaaao-*/*-r1-g-*.md",
  ],
  { query: "?raw", import: "default", eager: true },
) as Record<string, string>;

/** USAAAO papers have four or five options; OJAA/ONAA exactly four. */
const maxChoices = (contest: string) => (contest === "USAAAO" ? 5 : 4);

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

function info(p: ParsedProblem): QuizProblemInfo {
  return {
    id: p.id,
    title: p.title,
    contest: p.contest,
    year: p.year,
    round: p.round,
    topics: p.topics,
    difficulty: p.difficulty,
    solution: p.solution,
  };
}

/** Difficulty 1–5 → starting rating 600–1400 (3 = the usual 1000). */
export function ratingForDifficulty(difficulty: number) {
  return 1000 + (difficulty - 3) * 200;
}

/** A problem-bank grilă as a quiz question, or null if it isn't usable. */
export function problemToQuestion(p: ParsedProblem): QuizQuestion | null {
  const max = maxChoices(p.contest);
  const answer = parseAnswerLetter(p.answer, max);
  const split = splitChoices(p.statement, max);
  if (answer === null || !split || answer >= split.choices.length) return null;
  return {
    id: `short-problems/${p.id}`,
    category: "short-problems",
    text: split.text,
    choices: split.choices,
    answer,
    initialRating: ratingForDifficulty(p.difficulty),
    problem: info(p),
  };
}

const PROBLEMS: ParsedProblem[] = Object.entries(problemFiles)
  .filter(([path]) => isProblemFile(path))
  .map(([path, raw]) => {
    const id = (path.split("/").pop() ?? path).replace(/\.md$/i, "");
    return parseProblem(raw, id, path);
  })
  .filter((p) => ["OJAA", "ONAA", "USAAAO"].includes(p.contest));
const PROBLEM_BY_ID = new Map(PROBLEMS.map((p) => [p.id, p]));

/** Problem-bank id behind a hand-written quiz file (`…-g-04-a` → `…-g-04`). */
function problemIdOf(q: QuizQuestion) {
  const name = q.id.slice(q.id.indexOf("/") + 1);
  if (PROBLEM_BY_ID.has(name)) return name;
  const base = name.replace(/-[ab]$/, "");
  return PROBLEM_BY_ID.has(base) ? base : null;
}

/**
 * A figure placeholder such as `(imagine lipsă)` or `(missing image)` in the
 * text or any choice: the question can't be answered, so it never reaches
 * players. Image paths are checked against `public/` by quizContent.test.ts.
 */
const MISSING_IMAGE = /imagine\s+lips[ăa]|missing\s+image|image\s+missing/i;
export function hasMissingImage(q: Pick<QuizQuestion, "text" | "choices">) {
  return [q.text, ...q.choices].some((s) => MISSING_IMAGE.test(s));
}

/** Ids left out because a figure is missing (hand-written and imported). */
export const MISSING_IMAGE_IDS: string[] = [];
const keepAnswerable = (q: QuizQuestion) => {
  if (!hasMissingImage(q)) return true;
  MISSING_IMAGE_IDS.push(q.id);
  return false;
};

const HANDWRITTEN = Object.entries(files)
  .map(([p, raw]) => parse(p, raw))
  .filter((q): q is QuizQuestion => q !== null)
  // Before COVERED: a broken copy must not block the problem-bank grilă,
  // which may carry the figure.
  .filter(keepAnswerable)
  .map((q) => {
    // Either folder: a conceptual grilă moved to general-knowledge must still
    // block its auto-import, or it would come back under short-problems.
    const pid = problemIdOf(q);
    const p = pid ? PROBLEM_BY_ID.get(pid) : undefined;
    return p ? { ...q, problem: info(p) } : q;
  });

// Hand-written quiz files win: their problems are not imported a second time.
const COVERED = new Set(HANDWRITTEN.map((q) => q.problem?.id).filter(Boolean));

/**
 * Problem-bank grile kept out of the quiz on purpose, with the reason. The
 * problem-bank page still shows them.
 */
export const EXCLUDED_PROBLEMS: Record<string, string> = {
  // Barem key is D, but picture D shows a ~7-day (first-quarter) Moon, not 25 days.
  "ojaa-10-j-s-g-01": "official key contradicts the figure",
};

const AUTO: QuizQuestion[] = [];
/** Grilă problems left out because their choices or answer don't parse. */
export const SKIPPED_PROBLEM_IDS: string[] = [];
for (const p of PROBLEMS) {
  if (COVERED.has(p.id) || p.id in EXCLUDED_PROBLEMS) continue;
  const q = problemToQuestion(p);
  if (!q) SKIPPED_PROBLEM_IDS.push(p.id);
  else if (keepAnswerable(q)) AUTO.push(q);
}
if (MISSING_IMAGE_IDS.length) {
  console.warn(
    `[quiz] ${MISSING_IMAGE_IDS.length} questions left out (missing image): ${MISSING_IMAGE_IDS.join(", ")}`,
  );
}
SKIPPED_PROBLEM_IDS.sort();
if (SKIPPED_PROBLEM_IDS.length) {
  console.warn(
    `[quiz] ${SKIPPED_PROBLEM_IDS.length} grilă problems left out (need a)–d) (USAAAO: a)–e)) choices and a one-letter answer): ${SKIPPED_PROBLEM_IDS.join(", ")}`,
  );
}

/** Lowercase, no punctuation or quote marks, single spaces: for spotting copies. */
function normalize(text: string) {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[.,;:!?"'`„”“«»()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * The same question asked twice: equal statement and equal correct answer,
 * whatever the wrong choices or their order. Papers often reuse a question
 * (Seniori 1 and 2, OJAA and ONAA), and it must reach players only once, in
 * one category. The first copy wins: hand-written files (so a grilă moved to
 * general-knowledge) before auto-imported ones.
 */
export function questionKey(q: Pick<QuizQuestion, "text" | "choices" | "answer">) {
  return `${normalize(q.text)}\n=> ${normalize(q.choices[q.answer] ?? "")}`;
}

/** Ids left out because an earlier question is the same one. */
export const DUPLICATE_IDS: string[] = [];
/** Problem-bank ids behind those left-out copies. */
export const DUPLICATE_PROBLEM_IDS = new Set<string>();
const seenKeys = new Set<string>();
export const QUIZ_QUESTIONS: QuizQuestion[] = [...HANDWRITTEN, ...AUTO].filter((q) => {
  const key = questionKey(q);
  if (seenKeys.has(key)) {
    DUPLICATE_IDS.push(q.id);
    if (q.problem) DUPLICATE_PROBLEM_IDS.add(q.problem.id);
    return false;
  }
  seenKeys.add(key);
  return true;
});
