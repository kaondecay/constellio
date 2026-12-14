import problemIndex from "virtual:problem-index";

import {
  isProblemFile,
  parseProblem,
  toSummary,
  type ParsedProblem,
  type ProblemSummary,
} from "./problemParse";

const files = import.meta.glob("../../content/problems/**/*.md", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;

function idOf(filePath: string) {
  return (filePath.split("/").pop() ?? filePath).replace(/\.md$/i, "");
}

/**
 * Returns the summary index for all problems.
 * In dev, reads `content/problems/` directly so newly added folders/files show
 * up immediately without waiting on virtual-module or client bundle caches.
 * In production (Cloudflare Workers), uses the build-time `virtual:problem-index`.
 */
export async function getProblemsIndex(): Promise<ProblemSummary[]> {
  if (import.meta.env.DEV) {
    const [{ default: fs }, { default: path }] = await Promise.all([
      import("node:fs"),
      import("node:path"),
    ]);
    const dir = path.resolve(process.cwd(), "content/problems");
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir, { recursive: true, encoding: "utf8" })
      .filter(isProblemFile)
      .map((file) => {
        const raw = fs.readFileSync(path.join(dir, file), "utf8");
        const fallbackId = path.basename(file).replace(/\.md$/i, "");
        return toSummary(parseProblem(raw, fallbackId, file));
      })
      .sort((a, b) => a.id.localeCompare(b.id))
      .filter((p, i, all) => i === 0 || all[i - 1]?.id !== p.id);
  }
  return problemIndex;
}

/** Loads one problem's full text on demand on the server. */
export async function loadProblem(id: string): Promise<ParsedProblem | null> {
  if (import.meta.env.DEV) {
    const [{ default: fs }, { default: path }] = await Promise.all([
      import("node:fs"),
      import("node:path"),
    ]);
    const dir = path.resolve(process.cwd(), "content/problems");
    if (!fs.existsSync(dir)) return null;
    const match = fs
      .readdirSync(dir, { recursive: true, encoding: "utf8" })
      .find(
        (file) =>
          isProblemFile(file) &&
          path.basename(file).replace(/\.md$/i, "") === id,
      );
    if (!match) return null;
    const raw = fs.readFileSync(path.join(dir, match), "utf8");
    return parseProblem(raw, id, match);
  }

  const entry = Object.entries(files).find(
    ([filePath]) => isProblemFile(filePath) && idOf(filePath) === id,
  );
  if (!entry) return null;
  const raw = await entry[1]();
  return parseProblem(raw, id, entry[0]);
}
/** Plain text of a problem, lower-cased, for the site-wide search. */
export type ProblemSearchDoc = {
  id: string;
  title: string;
  contest: string;
  year: number;
  topics: string[];
  /** Statement with Markdown/LaTeX noise removed, original case. */
  text: string;
};

let corpusCache: { at: number; docs: ProblemSearchDoc[] } | null = null;
const DEV_CORPUS_TTL_MS = 10_000;

/** Strips images, links, emphasis and math delimiters so snippets read as prose. */
export function plainStatement(markdown: string) {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^#+\s*/gm, "")
    .replace(/[*_`]+/g, "")
    .replace(/\$\$?/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Every problem's searchable text. Cached per server instance (in dev only
 * for a few seconds, so edits to `content/problems/` show up quickly).
 */
export async function getProblemSearchCorpus(): Promise<ProblemSearchDoc[]> {
  const now = Date.now();
  if (corpusCache && (!import.meta.env.DEV || now - corpusCache.at < DEV_CORPUS_TTL_MS)) {
    return corpusCache.docs;
  }

  let problems: ParsedProblem[];
  if (import.meta.env.DEV) {
    const [{ default: fs }, { default: path }] = await Promise.all([
      import("node:fs"),
      import("node:path"),
    ]);
    const dir = path.resolve(process.cwd(), "content/problems");
    problems = fs.existsSync(dir)
      ? fs
          .readdirSync(dir, { recursive: true, encoding: "utf8" })
          .filter(isProblemFile)
          .map((file) =>
            parseProblem(
              fs.readFileSync(path.join(dir, file), "utf8"),
              path.basename(file).replace(/\.md$/i, ""),
              file,
            ),
          )
      : [];
  } else {
    problems = await Promise.all(
      Object.entries(files)
        .filter(([filePath]) => isProblemFile(filePath))
        .map(async ([filePath, load]) => parseProblem(await load(), idOf(filePath), filePath)),
    );
  }

  const seen = new Set<string>();
  const docs = problems
    .sort((a, b) => a.id.localeCompare(b.id))
    .filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)))
    .map((p) => ({
      id: p.id,
      title: p.title,
      contest: p.contest,
      year: p.year,
      topics: p.topics,
      text: plainStatement(p.statement),
    }));
  corpusCache = { at: now, docs };
  return docs;
}
