/**
 * Turns a multiple-choice ("grilă", `-g-`) problem from the problem bank into
 * quiz parts: the question text, its a–d (USAAAO: up to a–e) choices and the
 * correct index.
 *
 * Pure functions: shared by the server quiz loader and its tests. Anything that
 * doesn't parse cleanly returns `null` so the caller can skip it quietly.
 */

const LETTERS = ["a", "b", "c", "d", "e"] as const;

/**
 * Index of a front-matter answer that is exactly one letter a–d (a–e with
 * `maxChoices` 5, for USAAAO papers).
 * Answers with notes, several parts or other text (`c/d`, `A-c, B-a`) are
 * rejected on purpose: they are disputed or multi-part questions.
 */
export function parseAnswerLetter(
  answer: string | null | undefined,
  maxChoices = 4,
): number | null {
  if (!answer) return null;
  const v = answer
    .trim()
    .replace(/^\*\*(.*)\*\*$/, "$1")
    .trim()
    .toLowerCase();
  const i = LETTERS.indexOf(v as (typeof LETTERS)[number]);
  return i === -1 || i >= maxChoices ? null : i;
}

/**
 * A multiple-choice ("grilă") problem id has a standalone `g` segment
 * (`ojaa-22-s1-g-07`, `usaaao-23-r1-g-05`). Theory problems (`ioaa-18-08`,
 * `ojaa-22-s1-p-01`) never do, even when their parts are labelled (a)–(d).
 */
export function isGrilaId(id: string): boolean {
  return /(?:^|-)g(?:-|$)/i.test(id);
}

/**
 * Answer rows for a problem-bank page: only for a grilă id, or a file that opts
 * in with `mcq: true`, whose statement ends in a clean a)–d) list (USAAAO: up to
 * a–e). Anything else is `null` and the statement is shown exactly as written.
 * `correct` is null when the key is disputed or has notes; the rows still work,
 * without a verdict.
 */
export function problemChoices(
  id: string,
  contest: string,
  statement: string | null | undefined,
  answer: string | null | undefined,
  mcq = false,
): { text: string; choices: string[]; correct: number | null } | null {
  if (!statement || !(mcq || isGrilaId(id))) return null;
  const max = contest === "USAAAO" ? 5 : 4;
  const split = splitChoices(statement, max);
  return split ? { ...split, correct: parseAnswerLetter(answer, max) } : null;
}

/** Replaces math and images with spaces, keeping every index in place. */
function maskNonText(text: string) {
  const blank = (m: string) => m.replace(/[^\n]/g, " ");
  return text
    .replace(/\$\$[\s\S]*?\$\$/g, blank)
    .replace(/\$[^$\n]*\$/g, blank)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, blank);
}

/**
 * Choice markers: `a)`, `a.` or `(a)` at the start of a line or after
 * whitespace (so inline lists like `a) 175; b) 177; …` work), followed by
 * whitespace. `e` is matched too, so five-option questions are rejected.
 * Lowercase markers are tried first, then uppercase (`A)`–`D)`), never mixed:
 * `A.` / `B.` often label sub-questions above lowercase choices.
 */
const MARKERS = [
  /(^|\s)(?:\(([a-e])\)|([a-e])[).])(?=\s|$)/g,
  /(^|\s)(?:\(([A-E])\)|([A-E])[).])(?=\s|$)/g,
];

export function splitChoices(
  statement: string,
  maxChoices = 4,
): { text: string; choices: string[] } | null {
  for (const marker of MARKERS) {
    const r = splitWith(statement, marker, maxChoices);
    if (r) return r;
  }
  return null;
}

function splitWith(
  statement: string,
  marker: RegExp,
  maxChoices: number,
): { text: string; choices: string[] } | null {
  const masked = maskNonText(statement);
  const marks: { letter: string; start: number; end: number }[] = [];
  for (const m of masked.matchAll(marker)) {
    const start = (m.index ?? 0) + m[1].length;
    marks.push({ letter: (m[2] ?? m[3]).toLowerCase(), start, end: (m.index ?? 0) + m[0].length });
  }

  // The choices are the last "a" marker and everything after it, which must
  // be exactly b, c, d in order (earlier a/b markers may be sub-questions).
  let first = -1;
  for (let i = marks.length - 1; i >= 0; i--) {
    if (marks[i].letter === "a") {
      first = i;
      break;
    }
  }
  if (first === -1) return null;
  const block = marks.slice(first);
  if (block.length < 4 || block.length > maxChoices || block.some((m, i) => m.letter !== LETTERS[i])) return null;

  const raw = block.map((m, i) =>
    statement.slice(m.end, i + 1 < block.length ? block[i + 1].start : undefined).trim(),
  );
  // The last choice ends at a blank line; a paragraph after the choices
  // ("Se cunosc: …") is given data and belongs to the question.
  let after = "";
  const end = raw.length - 1;
  const gap = /\n[ \t]*\n/.exec(raw[end]);
  if (gap && raw[end].slice(0, gap.index).trim()) {
    after = raw[end].slice(gap.index).trim();
    raw[end] = raw[end].slice(0, gap.index).trim();
  }
  const choices = raw.map((c) => c.replace(/\s*[;,.]$/, "").trim());
  const before = statement.slice(0, block[0].start).trim();
  const text = after ? `${before}\n\n${after}` : before;
  if (!text || choices.some((c) => !c)) return null;
  return { text, choices };
}
