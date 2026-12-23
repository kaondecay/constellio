// Saves finished HTML for public pages into .output/public after `vite build`,
// by calling the built Worker in Node. Cloudflare serves these files without
// starting the Worker, so they use none of its 10 ms CPU limit.
//
// Pages are written as <path>.html (not <path>/index.html): Cloudflare then
// serves /problem-bank/<id> directly, with no redirect to a trailing slash.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { runnerImport } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(root, ".output", "public");
const { module: seo } = await runnerImport(path.join(root, "src/lib/seo.ts"));
const { module: parse } = await runnerImport(path.join(root, "src/lib/problemParse.ts"));
const { default: worker } = await import(
  pathToFileURL(path.join(root, ".output/server/index.mjs")).href
);

// Left out: /quiz and /daily-puzzles/* (they depend on the player or the date).
const STATIC_PAGES = ["/", "/problem-bank", "/our-contests", "/resources", "/meet-the-team", "/contact", "/privacy", "/credits"];
const ids = new Set(
  fs
    .readdirSync(path.join(root, "content/problems"), { recursive: true, encoding: "utf8" })
    .map((f) => f.split(path.sep).join("/"))
    .filter(parse.isProblemFile)
    .map((f) => path.posix.basename(f).replace(/\.md$/i, "")),
);

const ctx = { waitUntil() {}, passThroughOnException() {} };
let bytes = 0;
let count = 0;
for (const url of [...STATIC_PAGES, ...[...ids].map((id) => `/problem-bank/${id}`)]) {
  const res = await worker.fetch(new Request(seo.SITE_URL + url), { ...process.env }, ctx);
  const html = await res.text();
  // The canonical link is only rendered for a page that really loaded.
  const canonical = `rel="canonical" href="${seo.canonicalUrl(url)}"`;
  if (res.status !== 200 || !html.trimEnd().endsWith("</html>") || !html.includes(canonical)) {
    throw new Error(`[prerender] ${url}: status ${res.status}, incomplete page`);
  }
  const file = path.join(OUT_DIR, url === "/" ? "index.html" : `${url.slice(1)}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, "utf8");
  bytes += Buffer.byteLength(html);
  count++;
}
console.log(`[prerender] Wrote ${count} pages (${(bytes / 1048576).toFixed(1)} MB)`);
process.exit(0);
