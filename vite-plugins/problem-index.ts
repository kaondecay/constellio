import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

import { isProblemFile, parseProblem, toSummary } from "../src/lib/problemParse";

const VIRTUAL_ID = "virtual:problem-index";
const RESOLVED_ID = "\0" + VIRTUAL_ID;

/**
 * Builds a lightweight index (id, title, contest, year, topics, difficulty)
 * from every Markdown file in `content/problems/`, so the list page never has
 * to load full problem texts.
 */
export function problemIndexPlugin(): Plugin {
  let dir = "";

  function buildIndex() {
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir, { recursive: true, encoding: "utf8" })
      .filter(isProblemFile)
      .map((file) => {
        const raw = fs.readFileSync(path.join(dir, file), "utf8");
        return toSummary(parseProblem(raw, path.basename(file).replace(/\.md$/i, "")));
      })
      .sort((a, b) => a.id.localeCompare(b.id))
      .filter((p, i, all) => {
        if (i > 0 && all[i - 1].id === p.id) {
          console.warn(`[problem-index] Duplicate problem id "${p.id}" — only the first file is used.`);
          return false;
        }
        return true;
      });
  }

  return {
    name: "constellio:problem-index",
    configResolved(config) {
      dir = path.resolve(config.root, "content/problems");
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
      return null;
    },
    load(id) {
      if (id !== RESOLVED_ID) return null;
      return `export default ${JSON.stringify(buildIndex())};`;
    },
    configureServer(server) {
      server.watcher.add(dir);
      const invalidate = (file: string) => {
        if (!file.startsWith(dir)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
          server.ws.send({ type: "full-reload" });
        }
      };
      server.watcher.on("add", invalidate);
      server.watcher.on("unlink", invalidate);
      server.watcher.on("change", invalidate);
    },
  };
}
