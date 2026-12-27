// Writes sitemap.xml into the deployed static folder after `vite build`.
//
// Run by `npm run build` / `bun run build`. Nitro's cloudflare preset serves
// static files from .output/public (there is no dist/), so that is where the
// sitemap goes; public/robots.txt is copied there by the build itself.
//
// URLs: the indexable static pages plus one /problem-bank/<id> per problem
// file, with ids and duplicate handling taken from src/lib/problemParse.ts
// (the same rules the problem index uses). Redirect-only routes (/astronews,
// /daily-puzzle, /our-contest, /onaa-archive) and filtered views (?contest=,
// ?topic=, ?tab=) are left out: they are not separate pages.
//
// <lastmod> is written only for problem pages and only from full git history
// (date of the last commit touching the file). In a shallow clone those dates
// would all be the checkout commit, so lastmod is omitted instead.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runnerImport } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(root, ".output", "public");
const PROBLEMS_DIR = path.join(root, "content", "problems");

const { module: seo } = await runnerImport(path.join(root, "src/lib/seo.ts"));
const { module: parse } = await runnerImport(path.join(root, "src/lib/problemParse.ts"));

const STATIC_PAGES = [
  "/",
  "/problem-bank",
  "/quiz",
  "/daily-puzzles",
  "/daily-puzzles/constellio",
  "/daily-puzzles/messier-of-the-day",
  "/sky-gym",
  "/sky-gym/constellations",
  "/sky-gym/messiers",
  "/our-contests",
  "/resources",
  "/meet-the-team",
  "/contact",
  "/privacy",
  "/credits",
];

/** Last commit date (YYYY-MM-DD) per repo-relative path, or null if unreliable. */
function gitLastModified() {
  const git = (...args) =>
    execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
  try {
    if (git("rev-parse", "--is-shallow-repository").trim() === "true") {
      console.warn("[sitemap] Shallow git clone: <lastmod> omitted.");
      return null;
    }
    const out = git("log", "--format=%x00%cs", "--name-only", "--no-renames", "--", "content/problems");
    const dates = new Map();
    let current = "";
    for (const line of out.split("\n")) {
      if (line.startsWith("\0")) current = line.slice(1).trim();
      else if (line.trim() && !dates.has(line.trim())) dates.set(line.trim(), current);
    }
    return dates;
  } catch {
    console.warn("[sitemap] git unavailable: <lastmod> omitted.");
    return null;
  }
}

function problemEntries(dates) {
  const files = fs
    .readdirSync(PROBLEMS_DIR, { recursive: true, encoding: "utf8" })
    .map((f) => f.split(path.sep).join("/"))
    .filter(parse.isProblemFile);

  const problems = files
    .map((file) => {
      const raw = fs.readFileSync(path.join(PROBLEMS_DIR, file), "utf8");
      const fallbackId = path.posix.basename(file).replace(/\.md$/i, "");
      const { id } = parse.parseProblem(raw, fallbackId, file);
      return { id, lastmod: dates?.get(`content/problems/${file}`) };
    })
    // Same order and first-wins dedupe as vite-plugins/problem-index.ts.
    .sort((a, b) => a.id.localeCompare(b.id))
    .filter((p, i, all) => i === 0 || all[i - 1].id !== p.id);

  return problems.map((p) => ({
    loc: seo.canonicalUrl(`/problem-bank/${encodeURIComponent(p.id)}`),
    lastmod: p.lastmod,
  }));
}

const escapeXml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);

const entries = [
  ...STATIC_PAGES.map((p) => ({ loc: seo.canonicalUrl(p) })),
  ...problemEntries(gitLastModified()),
];

for (const { loc } of entries) {
  if (!loc.startsWith("https://") || (loc !== seo.SITE_URL && !loc.startsWith(`${seo.SITE_URL}/`))) {
    throw new Error(`[sitemap] Non-canonical URL: ${loc}`);
  }
}
if (entries.length > 50000) throw new Error("[sitemap] Over 50,000 URLs: split into a sitemap index.");

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  entries
    .map(
      ({ loc, lastmod }) =>
        `  <url>\n    <loc>${escapeXml(loc)}</loc>\n` +
        (lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : "") +
        "  </url>\n",
    )
    .join("") +
  "</urlset>\n";

if (!fs.existsSync(OUT_DIR)) {
  throw new Error(`[sitemap] ${OUT_DIR} not found: run vite build first.`);
}
fs.writeFileSync(path.join(OUT_DIR, "sitemap.xml"), xml, "utf8");
const dated = entries.filter((e) => e.lastmod).length;
console.log(`[sitemap] Wrote ${entries.length} URLs (${dated} with lastmod) to .output/public/sitemap.xml`);
