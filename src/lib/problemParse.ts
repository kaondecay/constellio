/**
 * Parser for the Markdown problem files in `content/problems/`.
 *
 * Runs both at build time (Vite plugin that builds the summary index) and in
 * the browser (when a single problem page is opened), so it must stay free of
 * any Node-only or browser-only APIs.
 */

import {
  NUMERIC_FIELDS,
  resolveNumericCheck,
  type NumericAnswer,
  type NumericFields,
  type NumericPart,
} from "./numericAnswer";

export type ParsedProblem = {
  id: string;
  title: string;
  /** Romanian versions; absent when the file has none (the page shows English). */
  titleRo?: string;
  statementRo?: string;
  solutionRo?: string;
  contest: string;
  year: number;
  round: string | null;
  topics: string[];
  difficulty: number;
  statement: string;
  images: string[];
  hints: string[];
  answer: string | null;
  solution: string | null;
  sourceUrl: string | null;
  /** `mcq: true`: multiple choice although the id has no `-g-` (`quizChoices.ts`). */
  mcq?: true;
  /**
   * Target of the numerical answer checker, and its labelled targets when a
   * problem has several (`numeric…` fields, described in `numericAnswer.ts`).
   * Server only: `getProblemById` strips both before the problem reaches the
   * browser. At most one of the two is set.
   */
  numeric: NumericAnswer | null;
  numericParts: NumericPart[] | null;
};

export type ProblemSummary = Pick<
  ParsedProblem,
  "id" | "title" | "titleRo" | "contest" | "year" | "round" | "topics" | "difficulty" | "mcq"
>;

function stripQuotes(value: string) {
  const v = value.trim();
  if (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    return v.slice(1, -1);
  }
  return v;
}

function parseList(value: string): string[] {
  const v = value.trim();
  if (!v) return [];
  const inner = v.startsWith("[") && v.endsWith("]") ? v.slice(1, -1) : v;
  return inner
    .split(",")
    .map((s) => stripQuotes(s))
    .filter(Boolean);
}

/** Splits `---` front matter from the Markdown body. */
export function splitFrontMatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const trimmedStart = text.trimStart();
  const meta: Record<string, string> = {};

  if (!trimmedStart.startsWith("---")) return { meta, body: text };

  const end = trimmedStart.indexOf("\n---", 3);
  if (end === -1) return { meta, body: text };

  const header = trimmedStart.slice(3, end);
  const newlineAfterEnd = trimmedStart.indexOf("\n", end + 1);
  const body =
    newlineAfterEnd === -1 ? "" : trimmedStart.slice(newlineAfterEnd + 1);

  for (const line of header.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const colon = trimmed.indexOf(":");
    if (colon === -1) continue;
    meta[trimmed.slice(0, colon).trim()] = trimmed.slice(colon + 1).trim();
  }

  return { meta, body };
}

/**
 * Normalises an image reference written in a problem file to a URL the browser
 * can resolve. Files live in `public/problems/`, which is served from
 * `/problems/...`, so both `public/problems/x.png` and `problems/x.png` need a
 * leading slash and no `public` segment. Absolute URLs are left alone.
 */
export function normaliseImageSrc(src: string) {
  const value = src.trim().replace(/^<|>$/g, "");
  if (/^(https?:)?\/\//i.test(value) || value.startsWith("data:")) return value;
  const withoutPublic = value.replace(/^\/?public\//, "/");
  return withoutPublic.startsWith("/") ? withoutPublic : `/${withoutPublic}`;
}

/** Splits the body into `## Section` blocks (case-insensitive headings). */
function sections(body: string) {
  const out: { name: string; content: string }[] = [];
  const lines = body.split("\n");
  let current: { name: string; content: string[] } | null = null;

  for (const line of lines) {
    const m = /^##\s+(.+?)\s*$/.exec(line);
    if (m) {
      if (current)
        out.push({ name: current.name, content: current.content.join("\n") });
      current = { name: m[1].trim().toLowerCase(), content: [] };
    } else if (current) {
      current.content.push(line);
    } else if (line.trim()) {
      // Text before any heading counts as the problem statement.
      current = { name: "problem", content: [line] };
    }
  }
  if (current)
    out.push({ name: current.name, content: current.content.join("\n") });

  return out;
}

/**
 * The id prefix decides the contest, so files can't be filed under the wrong
 * one by mistake (e.g. `ioaajr-25-01` is always IOAA Jr.).
 */
const CONTEST_BY_PREFIX: [string, string][] = [
  ["ioaajr-", "IOAA Jr."],
  ["ioaa-jr-", "IOAA Jr."],
  ["ioaa-", "IOAA"],
  ["usaaao-", "USAAAO"],
  ["ojaa-", "OJAA"],
  ["onaa-", "ONAA"],
];

export function contestFromId(id: string): string | null {
  const lower = id.toLowerCase();
  return CONTEST_BY_PREFIX.find(([p]) => lower.startsWith(p))?.[1] ?? null;
}

/**
 * Extracts contest and year from a folder segment like `ojaa-15` (OJAA, 2015)
 * or `ojaa-2015` (OJAA, 2015). Works for both relative paths (`ojaa-15/p1.md`)
 * and Vite glob keys (`../../content/problems/ojaa-15/p1.md`).
 */
export function contestAndYearFromPath(
  filePath?: string,
): { contest: string; year: number } | null {
  if (!filePath) return null;
  const normalized = filePath.replace(/\\/g, "/");
  const marker = "content/problems/";
  const idx = normalized.lastIndexOf(marker);
  const rel = idx >= 0 ? normalized.slice(idx + marker.length) : normalized;
  const dirs = rel.split("/").slice(0, -1);

  for (const dir of dirs) {
    const lower = dir.toLowerCase();
    for (const [prefix, contest] of CONTEST_BY_PREFIX) {
      if (!lower.startsWith(prefix)) continue;
      const rest = lower.slice(prefix.length);
      if (!/^(\d{2}|\d{4})$/.test(rest)) continue;
      const n = Number(rest);
      const year = rest.length === 2 ? (n < 70 ? 2000 + n : 1900 + n) : n;
      return { contest, year };
    }
  }
  return null;
}

const warned = new Set<string>();

/**
 * Tells editors about a field that is wrong or has no effect, once per message:
 * in dev and while building, not on the deployed site.
 */
function warnField(id: string, message: string) {
  if (import.meta.env?.PROD) return;
  const text = `[problems] ${id}: ${message}`;
  if (warned.has(text)) return;
  warned.add(text);
  console.warn(text);
}

/** The `numeric…` fields of a file; a misspelt one is reported, not skipped. */
function numericFields(id: string, meta: Record<string, string>): NumericFields {
  const fields: NumericFields = {};
  for (const [key, value] of Object.entries(meta)) {
    if (!/^numeric/i.test(key)) continue;
    const name = NUMERIC_FIELDS.find((field) => field === key);
    if (name) fields[name] = stripQuotes(value);
    else warnField(id, `unknown field "${key}" is ignored.`);
  }
  return fields;
}

/**
 * The `mcq` field: `true` grades the a)–d) options of a file whose id has no
 * `-g-` segment. Anything but `true` or `false` is reported and counts as unset.
 */
function mcqField(id: string, meta: Record<string, string>): boolean {
  const value = meta["mcq"] === undefined ? "false" : stripQuotes(meta["mcq"]);
  if (value !== "true" && value !== "false") {
    warnField(id, `mcq ${JSON.stringify(value)} is not true or false: it is ignored.`);
  }
  return value === "true";
}

function joinSections(blocks: ReturnType<typeof sections>, names: string[]) {
  return blocks
    .filter((b) => names.includes(b.name))
    .map((b) => b.content.trim())
    .filter(Boolean)
    .join("\n\n");
}

export function parseProblem(
  raw: string,
  fallbackId: string,
  filePath?: string,
): ParsedProblem {
  const { meta, body } = splitFrontMatter(raw);
  const blocks = sections(body);

  const statementRaw = blocks
    .filter((b) => b.name === "problem" || b.name === "statement")
    .map((b) => b.content.trim())
    .join("\n\n");

  // Images stay inline in the statement text; MathText renders them where the
  // author put them.
  const statement = statementRaw;

  const hints = blocks
    .filter((b) => b.name === "hint" || b.name.startsWith("hint "))
    .map((b) => b.content.trim())
    .filter(Boolean);

  const solution =
    blocks
      .filter((b) => b.name === "solution")
      .map((b) => b.content.trim())
      .join("\n\n") || null;

  const titleRo = stripQuotes(meta["title_ro"] ?? "");
  const statementRo = joinSections(blocks, ["problem ro", "statement ro"]);
  const solutionRo = joinSections(blocks, ["solution ro"]);

  const answerSection =
    blocks
      .filter((b) => b.name === "answer" || b.name === "final answer")
      .map((b) => b.content.trim())
      .join("\n\n") || null;

  const difficulty = Number(meta["difficulty"] ?? 3);

  const id = stripQuotes(meta["id"] ?? fallbackId);
  const fromFolder = contestAndYearFromPath(filePath);
  const parsedYear = Number(meta["year"] ?? 0);
  const answer = meta["answer"] ? formatAnswer(stripQuotes(meta["answer"])) : answerSection;

  const mcq = mcqField(id, meta);
  const numeric = numericFields(id, meta);
  if (mcq && Object.keys(numeric).length) {
    warnField(id, `${Object.keys(numeric).join(", ")} ignored: mcq replaces it.`);
  }

  const contest =
    fromFolder?.contest ?? contestFromId(id) ?? stripQuotes(meta["contest"] ?? "Other");

  return {
    id,
    title: stripQuotes(meta["title"] ?? fallbackId),
    ...(titleRo && { titleRo }),
    ...(statementRo && { statementRo }),
    ...(solutionRo && { solutionRo }),
    contest,
    year: fromFolder?.year ?? (Number.isFinite(parsedYear) ? parsedYear : 0),
    round: meta["round"] ? stripQuotes(meta["round"]) : null,
    topics: parseList(meta["topics"] ?? ""),
    difficulty:
      Number.isFinite(difficulty) && difficulty >= 1 && difficulty <= 5
        ? Math.round(difficulty)
        : 3,
    statement,
    images: parseList(meta["images"] ?? "").map(normaliseImageSrc),
    hints,
    answer,
    solution,
    sourceUrl: meta["sourceUrl"] ? stripQuotes(meta["sourceUrl"]) : null,
    ...(mcq && { mcq }),
    // The options are the check: never a number box beside them.
    ...(mcq
      ? { numeric: null, numericParts: null }
      : resolveNumericCheck(numeric, answer, {
          // Romanian papers use a decimal comma ("3,64").
          decimalComma: contest === "OJAA" || contest === "ONAA",
          warn: (message) => warnField(id, message),
        })),
  };
}

/**
 * Front-matter answers are often written as raw LaTeX without `$` delimiters
 * (e.g. `a) 1.6 \times 10^{-11} M_\odot, b) 4 \text{ T}`). Wrap each part's
 * value in inline math and put each labelled part on its own line.
 */
function formatAnswer(raw: string): string {
  if (raw.includes("$")) return raw;
  if (!/[\\^_{}]/.test(raw)) return raw;
  const labelRe = /(?:^|,\s*)(\(?[A-Za-z]?\d*[A-Za-z0-9.]*\)\s)/g;
  const parts: { label: string; value: string }[] = [];
  let last = 0;
  let label = "";
  let m: RegExpExecArray | null;
  while ((m = labelRe.exec(raw))) {
    if (m.index > last || parts.length || label) {
      const value = raw.slice(last, m.index).trim();
      if (value || label) parts.push({ label, value });
    }
    label = m[1].trim();
    last = m.index + m[0].length;
  }
  parts.push({ label, value: raw.slice(last).trim() });
  return parts
    .filter((p) => p.label || p.value)
    .map((p) => {
      const v = p.value ? `$${p.value}$` : "";
      return p.label ? `${p.label} ${v}` : v;
    })
    .join("\n");
}

export function toSummary(p: ParsedProblem): ProblemSummary {
  return {
    id: p.id,
    title: p.title,
    ...(p.titleRo && { titleRo: p.titleRo }),
    contest: p.contest,
    year: p.year,
    round: p.round,
    topics: p.topics,
    difficulty: p.difficulty,
    ...(p.mcq && { mcq: p.mcq }),
  };
}

/** Files that are documentation, not problems. */
export function isProblemFile(fileName: string) {
  const base = fileName.split("/").pop() ?? fileName;
  return (
    base.endsWith(".md") &&
    base.toUpperCase() !== "README.MD" &&
    base.toUpperCase() !== "TEMPLATE.MD"
  );
}
