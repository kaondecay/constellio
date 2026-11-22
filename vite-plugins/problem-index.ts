import fs from "node:fs";
import path from "node:path";
import type { Plugin, ViteDevServer } from "vite";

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

  function collectFiles() {
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir, { recursive: true, encoding: "utf8" })
      .filter(isProblemFile);
  }

  function buildIndex(files: string[]) {
    return files
      .map((file) => {
        const raw = fs.readFileSync(path.join(dir, file), "utf8");
        const fallbackId = path.basename(file).replace(/\.md$/i, "");
        return toSummary(parseProblem(raw, fallbackId, file));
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
      dir = path.resolve(config.root, "content/problems");
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
      return null;
    },
    load(id) {
      if (id !== RESOLVED_ID) return null;
      const files = collectFiles();
      if (fs.existsSync(dir)) {
        this.addWatchFile(dir);
        for (const file of files) {
          this.addWatchFile(path.join(dir, file));
        }
      }
      return `export default ${JSON.stringify(buildIndex(files))};`;
    },
    configureServer(server) {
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
