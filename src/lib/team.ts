export type TeamMember = {
  /** File name without .md, used as the sort key and fallback name. */
  id: string;
  name: string;
  /** Optional line under the name (e.g. "Puzzle designer"). */
  role?: string;
  /** Web path of the photo, e.g. /team/ana.jpg — empty when not set. */
  photo: string;
  /** Body text of the markdown file. */
  bio: string;
};

const files = import.meta.glob("../../content/team/*.md", {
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

export const TEAM_MEMBERS: TeamMember[] = Object.entries(files)
  .filter(([filePath]) => idOf(filePath).toLowerCase() !== "readme")
  .map(([filePath, raw]) => {
    const { meta, body } = parseFrontMatter(raw);
    const id = idOf(filePath);
    return {
      id,
      name: meta.name || id,
      role: meta.role || undefined,
      photo: meta.photo || "",
      bio: body,
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));
