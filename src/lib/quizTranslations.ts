/**
 * Quiz translations: `content/quiz/translations/<lang>/<batch>.md`.
 *
 * Each file holds several questions, each starting with a line
 * `=== <name>` (the quiz id without its category, e.g. `usaaao-19-r1-g-03`
 * or `brightest-star`), then the question text, a `## Choices` list in the
 * original order and an optional `## Solution`:
 *
 *     === usaaao-19-r1-g-03
 *     Un quasar …
 *
 *     ## Choices
 *     - $6{,}0\times10^{11}\,L_\odot$
 *     - …
 *
 *     ## Solution
 *     …
 *
 * A file in the question's own language replaces its wording (a cleaned-up
 * original); one in the other language is its translation. Pure: shared by
 * the server loader and its tests. No answers here: the order of the choices
 * is the original's, so the answer index carries over.
 */

export type QuizLang = "en" | "ro";
export const QUIZ_LANGS: readonly QuizLang[] = ["en", "ro"];

export type QuizVersion = {
  text: string;
  choices: string[];
  /** Absent: the solution is shown in the original language. */
  solution?: string;
};

const ENTRY = /^===[ \t]+(\S+)[ \t]*$/gm;

/** Every entry of one translation file, by name. Later duplicates are reported. */
export function parseTranslationFile(raw: string): {
  entries: Map<string, QuizVersion>;
  problems: string[];
} {
  const entries = new Map<string, QuizVersion>();
  const problems: string[] = [];
  const text = raw.replace(/\r\n/g, "\n");
  const heads = [...text.matchAll(ENTRY)];
  heads.forEach((h, i) => {
    const name = h[1];
    const body = text.slice((h.index ?? 0) + h[0].length, heads[i + 1]?.index ?? text.length);
    const v = parseEntry(body);
    if (!v) problems.push(`${name}: needs text and a "## Choices" list`);
    else if (entries.has(name)) problems.push(`${name}: listed twice`);
    else entries.set(name, v);
  });
  return { entries, problems };
}

function parseEntry(body: string): QuizVersion | null {
  const choicesAt = /^##[ \t]+choices[ \t]*$/im.exec(body);
  if (!choicesAt) return null;
  const solutionAt = /^##[ \t]+solution[ \t]*$/im.exec(body);
  const text = body.slice(0, choicesAt.index).trim();
  const choicesEnd =
    solutionAt && solutionAt.index > choicesAt.index ? solutionAt.index : body.length;
  const choices: string[] = [];
  for (const line of body.slice(choicesAt.index + choicesAt[0].length, choicesEnd).split("\n")) {
    const item = /^[-*][ \t]+(.*)$/.exec(line);
    if (item) choices.push(item[1].trim());
    else if (line.trim() && choices.length)
      // An indented line continues the choice above it.
      choices[choices.length - 1] += `\n${line.trim()}`;
  }
  const solution =
    solutionAt && solutionAt.index > choicesAt.index
      ? body.slice(solutionAt.index + solutionAt[0].length).trim()
      : "";
  if (!text || choices.length < 2 || choices.some((c) => !c)) return null;
  return solution ? { text, choices, solution } : { text, choices };
}

/** Image paths in Markdown (`![alt](/path)`), in order. */
export function imagePaths(s: string) {
  return [...s.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)].map((m) => m[1]);
}

/**
 * Why a translation doesn't fit its question, or null if it does: the same
 * number of choices and the same pictures, so the answer index and the figure
 * still match.
 */
export function versionMismatch(original: QuizVersion, version: QuizVersion): string | null {
  if (version.choices.length !== original.choices.length)
    return `${version.choices.length} choices instead of ${original.choices.length}`;
  const a = imagePaths([original.text, ...original.choices].join("\n")).sort();
  const b = imagePaths([version.text, ...version.choices].join("\n")).sort();
  if (a.join("|") !== b.join("|")) return "its images differ from the original's";
  return null;
}

/**
 * Upper-cases the first letter when the text starts with an ordinary
 * lower-case word ("planetele …" → "Planetele …"). Symbols and notation are
 * left alone: `m = 0`, `f/10`, `pH`, `e$^-$`, `iv-ii-i-iii`, LaTeX, and
 * Greek letters, which start Bayer designations (`α And`).
 */
export function capitalizeStart(s: string) {
  const m = /^(?![\u0370-\u03ff])(\p{Ll}+)(?=$|[\s,;.:!?)])/u.exec(s);
  if (!m) return s;
  // A lone letter counts as a word only before another word ("o stea", "a star").
  if (m[1].length === 1 && !/^\p{Ll}\s+\p{L}{2}/u.test(s)) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Punctuation dashes left in a quiz text: an em dash anywhere, or an en dash
 * or a hyphen standing alone between spaces. Math (`$…$`), numeric ranges
 * (`3–5`), minus signs and compounds (`O-type`, `H-R`) don't count.
 */
export function punctuationDashes(s: string) {
  const prose = s.replace(/\$\$[\s\S]*?\$\$/g, " ").replace(/\$[^$\n]*\$/g, " ");
  return prose.match(/—|\s–\s|\s-\s/g) ?? [];
}
