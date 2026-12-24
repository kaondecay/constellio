import { isProblemFile, parseProblem, splitFrontMatter, type ParsedProblem } from "./problemParse";
import { parseAnswerLetter, splitChoices } from "./quizChoices";
import type { QuizCategory } from "./quizRating";
import {
  capitalizeStart,
  parseTranslationFile,
  QUIZ_LANGS,
  versionMismatch,
  type QuizLang,
  type QuizVersion,
} from "./quizTranslations";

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
  /** Language of `text` and `choices`: the paper's (OJAA/ONAA Romanian, else English). */
  lang: QuizLang;
  /** The same question in the other language, choices in the same order. */
  alt?: QuizVersion;
  /** Set when the question is (or copies) an OJAA/ONAA/USAAAO problem-bank file. */
  problem?: QuizProblemInfo;
};

/** Original language of a quiz id (`<category>/<name>`). */
export const languageOfId = (id: string): QuizLang =>
  /\/(ojaa|onaa)-/.test(id) ? "ro" : "en";

// Server-only: answers never reach the browser bundle.
const files = import.meta.glob("../../content/quiz/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

// Translations (other language) and cleaned-up wordings (same language).
const translationFiles = import.meta.glob("../../content/quiz/translations/{en,ro}/*.md", {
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
    lang: languageOfId(`${folder}/${file}`),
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
    lang: p.contest === "OJAA" || p.contest === "ONAA" ? "ro" : "en",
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

const HANDWRITTEN_ALL = Object.entries(files)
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

// Hand-written quiz files win: their problems are not imported a second time
// (also when the hand-written copy is excluded below).
const COVERED = new Set(HANDWRITTEN_ALL.map((q) => q.problem?.id).filter(Boolean));

/**
 * Problem-bank grile kept out of the quiz, hand-written copies included, so
 * no player is marked wrong by a bad key. The problem-bank page stays up: it
 * grades the right choice, or shows a note and no verdict. Any other copy of the same question with the same key goes
 * too (see EXCLUDED_IDS).
 */
export const EXCLUDED_PROBLEMS: Record<string, string> = {
  // Wrong official keys.
  "ojaa-10-j-s-g-01": "key D shows a first-quarter Moon (~7 days), not a 25-day Moon",
  "ojaa-10-j-s-g-08": "key C says sidereal = synodic = 29.53 days; sidereal is 27.32 days (A)",
  "ojaa-12-j-s-g-04": "key A calls the ~5° tilt of the Moon's orbit false; it is true and causes eclipse seasons (C)",
  "ojaa-12-j-s-g-05": "false premise (perihelion 147 million km, not 174) and key A (aphelion ≈ double) is wrong",
  "ojaa-12-j-s-g-08": "key A (noon); the Sun is never at the zenith in Romania, so the situation is impossible (B)",
  "ojaa-15-j-s-g-05": "key B (Small Magellanic Cloud); M31 is the Andromeda Galaxy (D)",
  "ojaa-15-j-s-g-06": "key D (much more than 80%); dark matter is about 85% of all matter",
  "ojaa-17-s-g-07": "key A (29.39·10⁴ km); R₁ = 20 km·√(T₁/T₂) ≈ 18.6·10⁴ km, matching no choice",
  "ojaa-18-j-g-06": "key B (94,333 km) needs 0.7° rounded to 0.012 rad; 384,000 − 2R/tan 0.7° ≈ 99,500 km (closest D)",
  "ojaa-18-j-g-07": "key D (200 km); the outer Van Allen belt reaches about 60,000 km (B)",
  "ojaa-19-s1-g-09": "key B (4.16 m/s) is the circular orbital speed; escape speed is √2 larger, ≈ 5.9 m/s (C)",
  "ojaa-20-j-g-03": "key D (3 February); crossing the 180° meridian eastwards repeats a day: 31 January (A)",
  "ojaa-23-j2-g-07": "key D (83.91·10⁻⁴″) divides by 3600 instead of multiplying; 30 ly is 9.2 pc, a parallax of ≈ 0.109″, matching no choice",
  "onaa-25-s-g-03": "with κ = 0.2 cm²/g, L_Edd = 4πGMc/κ ≈ 4.0·10³² W against L = 3.8·10⁵ L☉ ≈ 1.46·10³² W, so L/L_Edd ≈ 0.36 (no choice); the key (2.7) is the inverse, and the star does not exceed the limit as the stem claims",
  "onaa-23-s1-g-01": "key C (in the ecliptic plane); annual aberration vanishes only toward the apex of the Earth's motion, and stars on the ecliptic still shift by up to 20.5″ along it, so no choice is right",
  "onaa-23-s1-g-08": "key B (4.16 m/s) is the circular orbital speed; escape speed is √2 larger, ≈ 5.9 m/s (C)",
  "onaa-21-s-g-03": "key D balances angular momentum with the lab's pre-impact speed; with the post-impact tangential speed m₁v₁/(m₁+m₂), v₂² = (KM/R)[3x² − 2(x+1)²], x = m₁/m₂, matching no choice",
  "ojaa-24-j1-g-08": "key B (absorption); twinkling is irregular refraction by atmospheric turbulence (C)",
  "ojaa-24-j2-g-03": "key A (Mercury); every planet listed, Mercury included, shows retrograde motion",
  "ojaa-24-s2-g-06": "key C (approaching); a redshift means the star is receding (D)",
  "onaa-18-s-g-10": "key B is m·√(v_r²+v_t²), not a kinetic energy; ½mv² = 1.3·10⁹ J is not offered",
  // Our copy of the key was wrong, the official one was right. Fixed in the bank
  // and the quiz files; still left out until each question is reviewed.
  "ojaa-16-j-g-01": "key was copied as A, the official key is D (December-January); fixed, waiting for review",
  "ojaa-16-s-g-03": "key was copied as D, the official key is B (Sagittarius); fixed, but the stem does not give the year (2016)",
  "ojaa-19-j-g-01": "key was copied as B, the official key is D (last quarter); fixed, waiting for review",
  "ojaa-17-s-g-01": "option A was copied as 3·10⁻³ AU, the official 7.23·10⁻³ AU (key A) is right; bank fixed, the hand-written quiz copy is still stale",
  // No single defensible answer.
  "ojaa-11-j-s-g-01": "the options were edited in transcription and the solution names a different key (C) than the quiz (D)",
  "ojaa-12-j-s-g-02": "key A only, but B, C and D are also valid distance methods",
  "ojaa-14-j-s-g-02": "the stem defines the draconic month (27.21 d) but names the anomalistic one (27.55 d, key C)",
  "ojaa-24-j1-g-06": "key B says the Earth's shadow is below the horizon, which makes the option false",
  "ojaa-25-j-g-09": "C (1″ parallax) is the standard definition, yet only A is accepted",
  "onaa-25-j-g-09": "asks which constellation the Sun is in 'now (on the exam date)', which a quiz player cannot know",
  "onaa-22-s2-g-01": "only the two maximum wavelengths are given, so the stars' orbital speeds do not cancel out of v_CM; the keyed formula (C) also lacks a factor 1/2 and has no derivation",
  "ojaa-26-s-g-09": "the angle between the ecliptic and the local vertical changes through the day and no time is given; the key (86.61°) has no derivation",
};

/** Quiz ids left out by EXCLUDED_PROBLEMS, copies of the same question included. */
export const EXCLUDED_IDS: string[] = [];
const excludedKeys = new Set<string>();
const keepFair = (q: QuizQuestion) => {
  if (!(q.problem && q.problem.id in EXCLUDED_PROBLEMS) && !excludedKeys.has(questionKey(q)))
    return true;
  excludedKeys.add(questionKey(q));
  EXCLUDED_IDS.push(q.id);
  return false;
};
// Their keys first, so a copy under another id is spotted whatever the order.
for (const p of PROBLEMS)
  if (p.id in EXCLUDED_PROBLEMS) {
    const q = HANDWRITTEN_ALL.find((h) => h.problem?.id === p.id) ?? problemToQuestion(p);
    if (q) excludedKeys.add(questionKey(q));
  }
const HANDWRITTEN = HANDWRITTEN_ALL.filter(keepFair);

const AUTO: QuizQuestion[] = [];
/** Grilă problems left out because their choices or answer don't parse. */
export const SKIPPED_PROBLEM_IDS: string[] = [];
for (const p of PROBLEMS) {
  if (COVERED.has(p.id)) continue;
  const q = problemToQuestion(p);
  if (!q) SKIPPED_PROBLEM_IDS.push(p.id);
  else if (keepAnswerable(q) && keepFair(q)) AUTO.push(q);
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
const UNIQUE = [...HANDWRITTEN, ...AUTO].filter((q) => {
  const key = questionKey(q);
  if (seenKeys.has(key)) {
    DUPLICATE_IDS.push(q.id);
    if (q.problem) DUPLICATE_PROBLEM_IDS.add(q.problem.id);
    return false;
  }
  seenKeys.add(key);
  return true;
});

/** Translation entries by language, then by name (quiz id without category). */
const TRANSLATIONS: Record<QuizLang, Map<string, QuizVersion>> = { en: new Map(), ro: new Map() };
/** Entries that were not used, with the reason (logged; the tests want none). */
export const TRANSLATION_PROBLEMS: string[] = [];
for (const [path, raw] of Object.entries(translationFiles)) {
  const lang = path.split("/").at(-2) as QuizLang;
  const { entries, problems } = parseTranslationFile(raw);
  for (const p of problems) TRANSLATION_PROBLEMS.push(`${path}: ${p}`);
  for (const [name, v] of entries) {
    if (TRANSLATIONS[lang].has(name)) TRANSLATION_PROBLEMS.push(`${path}: ${name}: listed twice`);
    else TRANSLATIONS[lang].set(name, v);
  }
}

const tidy = (v: QuizVersion): QuizVersion => ({
  ...v,
  text: capitalizeStart(v.text),
  // A trailing ";" is list punctuation from the paper, not part of the answer.
  choices: v.choices.map((c) => capitalizeStart(c.replace(/\s*;\s*$/, ""))),
});

const used = new Set<string>();
export const QUIZ_QUESTIONS: QuizQuestion[] = UNIQUE.map((q) => {
  const name = q.id.slice(q.id.indexOf("/") + 1);
  const solution = q.problem?.solution ?? undefined;
  let own: QuizVersion = { text: q.text, choices: q.choices, ...(solution && { solution }) };
  let alt: QuizVersion | undefined;
  for (const lang of QUIZ_LANGS) {
    const v = TRANSLATIONS[lang].get(name);
    if (!v) continue;
    used.add(`${lang}/${name}`);
    const why = versionMismatch(own, v);
    if (why) TRANSLATION_PROBLEMS.push(`${lang}/${name}: ${why}`);
    // Same language: a cleaned-up wording that keeps the original solution
    // unless it brings its own.
    else if (lang === q.lang) own = { ...own, ...v };
    else alt = v;
  }
  own = tidy(own);
  const out: QuizQuestion = { ...q, text: own.text, choices: own.choices };
  if (q.problem) out.problem = { ...q.problem, solution: own.solution ?? null };
  if (alt) out.alt = tidy(alt);
  return out;
});
for (const lang of QUIZ_LANGS)
  for (const name of TRANSLATIONS[lang].keys())
    if (!used.has(`${lang}/${name}`))
      TRANSLATION_PROBLEMS.push(`${lang}/${name}: no such question in the quiz`);
if (TRANSLATION_PROBLEMS.length) {
  console.warn(`[quiz] ${TRANSLATION_PROBLEMS.length} translation entries not used:\n  ${TRANSLATION_PROBLEMS.join("\n  ")}`);
}

/** Worked solutions by quiz id: the original's and the other language's. */
export type QuizSolutions = Record<string, { solution: string | null; solutionAlt: string | null }>;

/**
 * The questions without their solutions, and the solutions apart. Production
 * builds them into two modules, so dealing a question never parses the
 * solutions (Worker CPU limit); only grading a practice test loads them.
 */
export function splitSolutions(questions: QuizQuestion[]) {
  const solutions: QuizSolutions = {};
  const lean = questions.map((q) => {
    const solution = q.problem?.solution ?? null;
    const solutionAlt = q.alt?.solution ?? null;
    if (solution || solutionAlt) solutions[q.id] = { solution, solutionAlt };
    const out: QuizQuestion = { ...q };
    if (q.problem) out.problem = { ...q.problem, solution: null };
    if (q.alt) out.alt = { text: q.alt.text, choices: q.alt.choices };
    return out;
  });
  return { questions: lean, solutions };
}
