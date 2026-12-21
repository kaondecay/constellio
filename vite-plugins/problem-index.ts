import fs from "node:fs";
import path from "node:path";
import { runnerImport, type Plugin, type ViteDevServer } from "vite";

import { isProblemFile, parseProblem, toSummary } from "../src/lib/problemParse";
import { plainStatement, type ProblemSearchDoc } from "../src/lib/siteSearch";

const VIRTUAL_ID = "virtual:problem-index";
const RESOLVED_ID = "\0" + VIRTUAL_ID;

/** Quiz questions parsed at build time (production only; holds the answers). */
const QUIZ_ID = "virtual:quiz-questions";
const RESOLVED_QUIZ_ID = "\0" + QUIZ_ID;
/** Their worked solutions, apart: only grading a practice test needs them. */
const QUIZ_SOLUTIONS_ID = "virtual:quiz-solutions";
const RESOLVED_QUIZ_SOLUTIONS_ID = "\0" + QUIZ_SOLUTIONS_ID;

const SEARCH_FILE = "problem-search.json";
/**
 * The /problem-bank list (ProblemSummary[]) as a static file. Cloudflare serves
 * it from the assets without starting the Worker (whose server-function
 * encoding of this list cost ~15 ms CPU per request). Keep in step with
 * PROBLEM_INDEX_URL in src/lib/problems.functions.ts.
 */
const INDEX_FILE = "problem-index.json";

/**
 * Builds a lightweight index (id, title, contest, year, topics, difficulty)
 * from every Markdown file in `content/problems/`, so the list page never has
 * to load full problem texts.
 */
export function problemIndexPlugin(): Plugin {
  let dir = "";
  let root = "";
  let quizSplit: Promise<ReturnType<typeof import("../src/lib/quizContent.server")["splitSolutions"]>> | null = null;

  function collectFiles() {
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir, { recursive: true, encoding: "utf8" })
      .filter(isProblemFile);
  }

  function parseAll(files: string[]) {
    return files
      .map((file) => {
        const raw = fs.readFileSync(path.join(dir, file), "utf8");
        const fallbackId = path.basename(file).replace(/\.md$/i, "");
        return parseProblem(raw, fallbackId, file);
      })
      .sort((a, b) => a.id.localeCompare(b.id))
      .filter((p, i, all) => {
        if (i > 0 && all[i - 1]?.id === p.id) {
          console.warn(`[problem-index] Duplicate problem id "${p.id}" — only the first file is used.`);
          return false;
        }
        return true;
      });
  }

  /**
   * The list page's catalogue fields only (toSummary: id, titles, contest,
   * year, round, topics, difficulty). Both the server's `virtual:problem-index`
   * and the static INDEX_FILE come from here, so they never differ.
   */
  function summaries(files = collectFiles()) {
    return parseAll(files).map(toSummary);
  }

  /** Searchable text for the header search. No answers, hints or solutions. */
  function searchJson() {
    const docs = parseAll(collectFiles()).map(
      (p): ProblemSearchDoc => ({
        id: p.id,
        title: p.title,
        contest: p.contest,
        year: p.year,
        topics: p.topics,
        text: plainStatement(p.statement),
      }),
    );
    return JSON.stringify(docs);
  }

  function invalidateIndex(server: ViteDevServer) {
    let invalidated = false;

    for (const env of Object.values(server.environments)) {
      const mod = env.moduleGraph.getModuleById(RESOLVED_ID);
      if (mod) {
        env.moduleGraph.invalidateModule(mod);
        invalidated = true;
      }
    }

    const legacyMod = server.moduleGraph?.getModuleById(RESOLVED_ID);
    if (legacyMod) {
      server.moduleGraph.invalidateModule(legacyMod);
      invalidated = true;
    }

    if (invalidated) {
      server.ws.send({ type: "full-reload" });
    }
  }

  return {
    name: "constellio:problem-index",
    configResolved(config) {
      root = config.root;
      dir = path.resolve(root, "content/problems");
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
      if (id === QUIZ_ID) return RESOLVED_QUIZ_ID;
      if (id === QUIZ_SOLUTIONS_ID) return RESOLVED_QUIZ_SOLUTIONS_ID;
      return null;
    },
    async load(id) {
      if (id === RESOLVED_QUIZ_ID || id === RESOLVED_QUIZ_SOLUTIONS_ID) {
        if (this.environment.name === "client") this.error("Quiz answers must stay on the server.");
        quizSplit ??= runnerImport<typeof import("../src/lib/quizContent.server")>(
          path.join(root, "src/lib/quizContent.server.ts"),
        ).then(({ module }) => module.splitSolutions(module.QUIZ_QUESTIONS));
        const split = await quizSplit;
        const data = id === RESOLVED_QUIZ_ID ? split.questions : split.solutions;
        // A JSON string parses much faster than the same data as code.
        return `export default JSON.parse(${JSON.stringify(JSON.stringify(data))});`;
      }
      if (id !== RESOLVED_ID) return null;
      const files = collectFiles();
      if (fs.existsSync(dir)) {
        this.addWatchFile(dir);
        for (const file of files) {
          this.addWatchFile(path.join(dir, file));
        }
      }
      return `export default ${JSON.stringify(summaries(files))};`;
    },
    generateBundle() {
      if (this.environment.name !== "client") return;
      this.emitFile({ type: "asset", fileName: SEARCH_FILE, source: searchJson() });
      this.emitFile({ type: "asset", fileName: INDEX_FILE, source: JSON.stringify(summaries()) });
    },
    configureServer(server) {
      server.middlewares.use(`/${SEARCH_FILE}`, (_req, res) => {
        res.setHeader("content-type", "application/json");
        res.end(searchJson());
      });
      // Dev: built from content/problems/ on every request, so edits show at once.
      server.middlewares.use(`/${INDEX_FILE}`, (_req, res) => {
        res.setHeader("content-type", "application/json");
        res.setHeader("cache-control", "no-store");
        res.end(JSON.stringify(summaries()));
      });
      server.watcher.add(dir);
      const onFsChange = (file: string) => {
        const resolved = path.resolve(file);
        if (resolved !== dir && !resolved.startsWith(dir + path.sep)) return;
        invalidateIndex(server);
      };
      server.watcher.on("add", onFsChange);
      server.watcher.on("unlink", onFsChange);
      server.watcher.on("change", onFsChange);
      server.watcher.on("addDir", onFsChange);
      server.watcher.on("unlinkDir", onFsChange);
    },
  };
}
