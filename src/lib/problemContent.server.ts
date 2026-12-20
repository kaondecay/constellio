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
