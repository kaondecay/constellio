/**
 * Parser for the Markdown problem files in `content/problems/`.
 *
 * Runs both at build time (Vite plugin that builds the summary index) and in
 * the browser (when a single problem page is opened), so it must stay free of
 * any Node-only or browser-only APIs.
 */

export type ParsedProblem = {
  id: string;
  title: string;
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
};

export type ProblemSummary = Pick<
  ParsedProblem,
  "id" | "title" | "contest" | "year" | "topics" | "difficulty"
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
  const meta: Record<string, string> = {};

  if (!text.startsWith("---")) return { meta, body: text };

  const end = text.indexOf("\n---", 3);
  if (end === -1) return { meta, body: text };

  const header = text.slice(3, end);
  const body = text.slice(text.indexOf("\n", end + 1) + 1);

  for (const line of header.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const colon = trimmed.indexOf(":");
    if (colon === -1) continue;
    meta[trimmed.slice(0, colon).trim()] = trimmed.slice(colon + 1).trim();
  }

  return { meta, body };
}

const IMAGE_RE = /!\[[^\]]*\]\(([^)\s]+)[^)]*\)/g;

function extractImages(text: string) {
  const images: string[] = [];
  const stripped = text.replace(IMAGE_RE, (_m, src: string) => {
    images.push(src);
    return "";
  });
  return { images, text: stripped.trim() };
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

export function parseProblem(raw: string, fallbackId: string): ParsedProblem {
  const { meta, body } = splitFrontMatter(raw);
  const blocks = sections(body);

  const statementRaw = blocks
    .filter((b) => b.name === "problem" || b.name === "statement")
    .map((b) => b.content.trim())
    .join("\n\n");

  const { images, text: statement } = extractImages(statementRaw);

  const hints = blocks
    .filter((b) => b.name === "hint" || b.name.startsWith("hint "))
    .map((b) => b.content.trim())
    .filter(Boolean);

  const solution =
    blocks
      .filter((b) => b.name === "solution")
      .map((b) => b.content.trim())
      .join("\n\n") || null;

  const answerSection =
    blocks
      .filter((b) => b.name === "answer" || b.name === "final answer")
      .map((b) => b.content.trim())
      .join("\n\n") || null;

  const difficulty = Number(meta["difficulty"] ?? 3);

  return {
    id: stripQuotes(meta["id"] ?? fallbackId),
    title: stripQuotes(meta["title"] ?? fallbackId),
    contest: stripQuotes(meta["contest"] ?? "Other"),
    year: Number(meta["year"] ?? 0),
    round: meta["round"] ? stripQuotes(meta["round"]) : null,
    topics: parseList(meta["topics"] ?? ""),
    difficulty:
      Number.isFinite(difficulty) && difficulty >= 1 && difficulty <= 5
        ? Math.round(difficulty)
        : 3,
    statement,
    images: [...images, ...parseList(meta["images"] ?? "")],
    hints,
    answer: meta["answer"] ? stripQuotes(meta["answer"]) : answerSection,
    solution,
    sourceUrl: meta["sourceUrl"] ? stripQuotes(meta["sourceUrl"]) : null,
  };
}

export function toSummary(p: ParsedProblem): ProblemSummary {
  return {
    id: p.id,
    title: p.title,
    contest: p.contest,
    year: p.year,
    topics: p.topics,
    difficulty: p.difficulty,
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
