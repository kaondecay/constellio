/**
 * Practice tests: options and pool filtering, shared by the setup screen
 * (live count) and the server (picking the questions). No answers in here.
 */
import { TOPICS } from "./problems";
import { MAX_QUIZ_DURATION_MS } from "./quizTimeLimit";

export type Topic = (typeof TOPICS)[number];

export const PRACTICE_CONTESTS = ["all", "ONAA", "OJAA", "USAAAO"] as const;
export const PRACTICE_COUNTS = [5, 10, 15, 20] as const;
/** Upper bound for a custom count; the server then deals at most what matches. */
export const MAX_PRACTICE_COUNT = 1000;
/** Preset countdowns in minutes; 0 = no timer. Any whole minute count up to the max also works. */
export const PRACTICE_TIMERS = [0, 5, 10, 15] as const;
/** A test never runs past the one-hour cap on every quiz, so neither can its timer. */
export const MAX_PRACTICE_MINUTES = MAX_QUIZ_DURATION_MS / 60_000;

export function isValidMinutes(m: unknown): m is number {
  return Number.isInteger(m) && (m as number) >= 0 && (m as number) <= MAX_PRACTICE_MINUTES;
}

/** A whole number of questions, 1–MAX_PRACTICE_COUNT. */
export function isValidCount(n: unknown): n is number {
  return Number.isInteger(n) && (n as number) >= 1 && (n as number) <= MAX_PRACTICE_COUNT;
}

/**
 * A typed custom count made safe to start with: rounded, then held between 1
 * and `max` (the questions available). Empty or non-numeric text keeps `fallback`.
 */
export function clampCount(text: string, max: number, fallback: number) {
  const n = text.trim() === "" ? NaN : Math.round(Number(text));
  const v = Number.isFinite(n) ? n : fallback;
  return Math.max(1, Math.min(Math.max(1, max), v));
}

/**
 * The languages a player can pick on /quiz, for the rated quiz and practice
 * tests alike. Every question has both versions, so there is no "both".
 */
export const QUIZ_LANGS = ["en", "ro"] as const;
export type QuizLang = (typeof QUIZ_LANGS)[number];
const isQuizLang = (l: unknown): l is QuizLang => QUIZ_LANGS.includes(l as QuizLang);

/**
 * The page's language: the player's choice, else the interface language
 * (`constellio:lang`), else English. A saved "both" counts as no choice.
 */
export function quizLang(choice: unknown, uiLang: unknown): QuizLang {
  return isQuizLang(choice) ? choice : isQuizLang(uiLang) ? uiLang : "en";
}

/**
 * A language sent to the server. "both" (offered before) and a missing value
 * become English, so a tab opened before the change keeps working; anything
 * else is a hand-edited request.
 */
export function coerceLang(input: unknown): QuizLang {
  if (input === undefined || input === "both") return "en";
  if (!isQuizLang(input)) throw new Error("Bad language");
  return input;
}

/** Original language: USAAAO papers are in English, OJAA and ONAA in Romanian. */
export function contestLanguage(contest: string): "en" | "ro" {
  return contest === "OJAA" || contest === "ONAA" ? "ro" : "en";
}

/** Language of a quiz question, from its id (`<category>/<name>`). */
export function questionLanguage(id: string): "en" | "ro" {
  return /\/(ojaa|onaa)-/.test(id) ? "ro" : "en";
}

/** A question as the browser gets it: its own language plus, if translated, the other. */
export type Bilingual = {
  lang: "en" | "ro";
  text: string;
  choices: string[];
  alt?: { text: string; choices: string[] };
};

/** Whether a question can be shown in `lang` (in its own language or translated). */
export function readableIn(q: { lang: "en" | "ro"; alt?: unknown }, lang: QuizLang) {
  return q.lang === lang || !!q.alt;
}

/**
 * The wording to show for the player's choice: EN or RO when the question has
 * it, the original otherwise. The choices keep their order, so answer
 * indices are the same in both.
 */
export function shownVersion(q: Bilingual, lang: QuizLang) {
  if (lang === q.lang || !q.alt) return { lang: q.lang, text: q.text, choices: q.choices };
  return { lang, text: q.alt.text, choices: q.alt.choices };
}

/**
 * A filter can leave a category with a single question. Re-dealing the one
 * just answered would let a player farm rating, so then there is nothing to
 * deal.
 */
export function withoutImmediateRepeat<T>(candidates: T[], isLast: (c: T) => boolean) {
  return candidates.every(isLast) ? [] : candidates;
}

export type PracticeFilters = {
  /**
   * Language the questions are shown in. With "all" contests it also keeps
   * out questions not yet translated into it.
   */
  lang?: QuizLang;
  contest: (typeof PRACTICE_CONTESTS)[number];
  topic: Topic | "all";
  difficulty: number | "mixed"; // 1–5
};

export type PracticeSettings = PracticeFilters & {
  /** A preset or a custom count, 1–MAX_PRACTICE_COUNT. */
  count: number;
  /** 0 = untimed; otherwise 1–MAX_PRACTICE_MINUTES. */
  minutes: number;
};

/** What the setup screen needs to count matches: no ids, no answers. */
export type PoolEntry = {
  contest: string;
  topics: string[];
  difficulty: number;
  /** Languages the question can be shown in; absent = its contest's only. */
  langs?: ("en" | "ro")[];
};

/**
 * Whether a quiz question can be in a practice test. Both categories count:
 * a grilă moved to general-knowledge is still a contest question. Only
 * questions with problem-bank details (contest, chapters, difficulty) can be
 * filtered, so hand-written ones without them stay out. Missing-image and
 * wrong-key questions are dropped earlier, when the quiz is loaded.
 */
export function practiceEligible(q: { problem?: unknown }) {
  return !!q.problem;
}

export function matchesFilters(q: PoolEntry, f: PracticeFilters) {
  const langs = q.langs ?? [contestLanguage(q.contest)];
  return (
    (f.contest === "all"
      ? !f.lang || langs.includes(f.lang)
      : q.contest === f.contest) &&
    (f.topic === "all" || q.topics.includes(f.topic)) &&
    (f.difficulty === "mixed" || q.difficulty === f.difficulty)
  );
}

/** Throws on anything a hand-edited request could send that the UI can't. */
export function validateSettings(input: PracticeSettings): PracticeSettings {
  const {
    contest,
    topic,
    difficulty,
    count,
    minutes,
    lang: rawLang,
  } = input ?? ({} as PracticeSettings);
  const lang = coerceLang(rawLang);
  if (!PRACTICE_CONTESTS.includes(contest)) throw new Error("Bad contest");
  if (topic !== "all" && !(TOPICS as readonly string[]).includes(topic))
    throw new Error("Bad topic");
  if (
    difficulty !== "mixed" &&
    !(Number.isInteger(difficulty) && difficulty >= 1 && difficulty <= 5)
  )
    throw new Error("Bad difficulty");
  if (!isValidCount(count)) throw new Error("Bad count");
  if (!isValidMinutes(minutes)) throw new Error("Bad timer");
  return { contest, topic, difficulty, count, minutes, lang };
}
