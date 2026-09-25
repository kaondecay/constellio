import type { ParsedProblem } from "./problemParse";

/** A contest, parsed from its Markdown file in `content/contests/`. */
export type ContestInfo = {
  /** File name without .md, used as the sort key. */
  id: string;
  name: string;
  /** One-line summary shown under the name. */
  short: string;
  /** Web path of the logo, e.g. /contests/ojaa-sim.png — empty when not set. */
  logo: string;
  /** Dates split on `;`, each shown on its own line. */
  dates: string[];
  /** Categories split on `,`, each shown as a tag. */
  categories: string[];
  /** Body text of the markdown file (the longer description). */
  description: string;
};

const files = import.meta.glob("../../content/contests/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function idOf(filePath: string) {
  return (filePath.split("/").pop() ?? filePath).replace(/\.md$/i, "");
}

/** Very small front-matter reader: `key: value` lines before the closing ---. */
function parseFrontMatter(raw: string) {
  const meta: Record<string, string> = {};
  let body = raw;
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (match) {
    for (const line of match[1].split("\n")) {
      const index = line.indexOf(":");
      if (index === -1) continue;
      const key = line.slice(0, index).trim();
      const value = line.slice(index + 1).trim();
      if (key) meta[key] = value;
    }
    body = raw.slice(match[0].length);
  }
  return { meta, body: body.trim() };
}

export const CONTESTS_INFO: ContestInfo[] = Object.entries(files)
  .filter(([filePath]) => idOf(filePath).toLowerCase() !== "readme")
  .map(([filePath, raw]) => {
    const { meta, body } = parseFrontMatter(raw);
    const id = idOf(filePath);
    return {
      id,
      name: meta.name || id,
      short: meta.short || "",
      logo: meta.logo || "",
      dates: (meta.dates || "")
        .split(";")
        .map((d) => d.trim())
        .filter(Boolean),
      categories: (meta.categories || "")
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),
      description: body,
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));
