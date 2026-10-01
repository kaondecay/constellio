export type DailyPuzzleInfo = {
  id: string;
  title: string;
  short: string;
  background: string;
  description: string;
};

const files = import.meta.glob("../../content/daily-puzzles/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function parse(id: string, raw: string): DailyPuzzleInfo {
  const text = raw.replace(/\r\n/g, "\n");
  const meta: Record<string, string> = {};
  let body = text;
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (m) {
    for (const line of m[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > -1) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    body = text.slice(m[0].length);
  }
  return {
    id,
    title: meta.title ?? id,
    short: meta.short ?? "",
    background: meta.background ?? "",
    description: body.trim(),
  };
}

export const DAILY_PUZZLES: Record<string, DailyPuzzleInfo> = Object.fromEntries(
  Object.entries(files).map(([path, raw]) => {
    const id = (path.split("/").pop() ?? path).replace(/\.md$/i, "");
    return [id, parse(id, raw)];
  }),
);
