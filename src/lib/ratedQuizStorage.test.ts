import { describe, expect, it } from "vitest";
import {
  clearLock,
  emptyState,
  endSession,
  fitsMode,
  getOrCreateSalt,
  loadRatedState,
  lockProblem,
  RATED_MODES,
  recordAnswer,
  saveRatedState,
  SALT_KEY,
  selectMode,
  startSession,
  type StorageLike,
} from "./ratedQuizStorage";
import { QUIZ_LANGS, quizLang as ratedLang } from "./quizPractice";

function memoryStorage(): StorageLike & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => void data.set(k, v),
  };
}

describe("refresh lock", () => {
  it("keeps a served question locked across a reload until it is answered", () => {
    const storage = memoryStorage();
    const id = "general-knowledge/brightest-star";
    // Served: locked immediately, before any answer.
    saveRatedState(storage, "u1", lockProblem(emptyState(), "general-knowledge", id));

    // "Reload": a fresh read restores the same locked question.
    const reloaded = loadRatedState(storage, "u1");
    expect(reloaded.locks["general-knowledge"]).toBe(id);
    expect(loadRatedState(storage, "u1").locks["general-knowledge"]).toBe(id);

    // Answered: unlocked and remembered as seen.
    saveRatedState(storage, "u1", recordAnswer(reloaded, id, true, 1012));
    const after = loadRatedState(storage, "u1");
    expect(after.locks).toEqual({});
    expect(after.seenIds).toEqual([id]);
    expect(after.rating).toBe(1012);
    expect(after.streak).toBe(1);
  });

  it("keeps each user's lock separate", () => {
    const storage = memoryStorage();
    saveRatedState(storage, "u1", lockProblem(emptyState(), "short-problems", "short-problems/a"));
    expect(loadRatedState(storage, "u2").locks).toEqual({});
  });

  it("falls back to an empty state on bad data", () => {
    const storage = memoryStorage();
    storage.setItem("constellio.rated.v1.u1", "{not json");
    expect(loadRatedState(storage, "u1")).toEqual(emptyState());
    storage.setItem(
      "constellio.rated.v1.u1",
      JSON.stringify({ activeProblemId: 5, locks: { all: 3 }, mode: "x", streak: -2 }),
    );
    expect(loadRatedState(storage, "u1")).toEqual(emptyState());
  });

  it("moves a lock saved before categories had their own to its category", () => {
    const storage = memoryStorage();
    storage.setItem(
      "constellio.rated.v1.u1",
      JSON.stringify({ activeProblemId: "short-problems/a", mode: "general-knowledge" }),
    );
    expect(loadRatedState(storage, "u1").locks).toEqual({ "short-problems": "short-problems/a" });
  });

  it("drops a saved lock in the wrong category or open twice", () => {
    const storage = memoryStorage();
    storage.setItem(
      "constellio.rated.v1.u1",
      JSON.stringify({
        locks: {
          all: "general-knowledge/a",
          "general-knowledge": "general-knowledge/a",
          "short-problems": "general-knowledge/b",
        },
      }),
    );
    expect(loadRatedState(storage, "u1").locks).toEqual({ all: "general-knowledge/a" });
  });
});

// Regression: one lock was shared by all categories, so every category
// showed the same question.
describe("one pool, legacy category locks", () => {
  it("keeps legacy per-category locks apart", () => {
    let s = lockProblem(emptyState(), "all", "short-problems/x");
    s = lockProblem(s, "general-knowledge", "general-knowledge/y");
    expect(s.locks).toEqual({ all: "short-problems/x", "general-knowledge": "general-knowledge/y" });
  });

  it("remembers the picked category across a reload", () => {
    const storage = memoryStorage();
    const open = lockProblem(
      selectMode(emptyState(), "short-problems"),
      "short-problems",
      "short-problems/a",
    );
    saveRatedState(storage, "u1", open);
    const reloaded = loadRatedState(storage, "u1");
    expect(reloaded.mode).toBe("short-problems");
    expect(reloaded.locks).toEqual({ "short-problems": "short-problems/a" });
  });

  it("moves a legacy lock to the pool when it is served there", () => {
    let s = lockProblem(emptyState(), "short-problems", "short-problems/a");
    s = lockProblem(s, "all", "short-problems/a");
    expect(s.locks).toEqual({ all: "short-problems/a" });
  });

  it("answering one category's question leaves the others locked", () => {
    let s = lockProblem(emptyState(), "all", "general-knowledge/a");
    s = lockProblem(s, "short-problems", "short-problems/b");
    s = recordAnswer(s, "short-problems/b", true, 1010);
    expect(s.locks).toEqual({ all: "general-knowledge/a" });
    expect(s.seenIds).toEqual(["short-problems/b"]);
  });

  it("never keeps one question open in two categories", () => {
    let s = lockProblem(emptyState(), "all", "general-knowledge/a");
    s = lockProblem(s, "general-knowledge", "general-knowledge/a");
    expect(s.locks).toEqual({ "general-knowledge": "general-knowledge/a" });
  });

  it("knows which questions fit a category", () => {
    expect(fitsMode("short-problems/a", "all")).toBe(true);
    expect(fitsMode("short-problems/a", "short-problems")).toBe(true);
    expect(fitsMode("short-problems/a", "general-knowledge")).toBe(false);
  });
});

describe("two categories, EN or RO", () => {
  it("offers only General knowledge and Short problems, no mixed option", () => {
    expect(RATED_MODES).toEqual(["general-knowledge", "short-problems"]);
    expect(emptyState().mode).toBe("general-knowledge");
  });

  it("offers only English and Romanian, no Both", () => {
    expect([...QUIZ_LANGS]).toEqual(["en", "ro"]);
  });

  it("turns a saved mixed-pool category into the open question's category", () => {
    const storage = memoryStorage();
    storage.setItem(
      "constellio.rated.v1.u1",
      JSON.stringify({ mode: "all", locks: { all: "short-problems/a" } }),
    );
    const s = loadRatedState(storage, "u1");
    expect(s.mode).toBe("short-problems");
    // The open question survives, to be answered in that category.
    expect(s.locks).toEqual({ all: "short-problems/a" });
  });

  it("turns a saved mixed-pool category with nothing open into General knowledge", () => {
    const storage = memoryStorage();
    storage.setItem("constellio.rated.v1.u1", JSON.stringify({ mode: "all", streak: 2 }));
    expect(loadRatedState(storage, "u1").mode).toBe("general-knowledge");
    storage.setItem("constellio.rated.v1.u1", JSON.stringify({ mode: "both" }));
    expect(loadRatedState(storage, "u1").mode).toBe("general-knowledge");
  });

  it("drops a saved Both language so the quiz follows the interface language", () => {
    const storage = memoryStorage();
    storage.setItem("constellio.rated.v1.u1", JSON.stringify({ lang: "both" }));
    const s = loadRatedState(storage, "u1");
    expect(s.lang).toBeUndefined();
    expect(ratedLang(s.lang, "ro")).toBe("ro");
    expect(ratedLang(s.lang, "en")).toBe("en");
    storage.setItem("constellio.rated.v1.u1", JSON.stringify({ lang: "ro" }));
    expect(loadRatedState(storage, "u1").lang).toBe("ro");
  });

  it("falls back to English when neither a choice nor an interface language is usable", () => {
    expect(ratedLang(undefined, undefined)).toBe("en");
    expect(ratedLang("both", "xx")).toBe("en");
    expect(ratedLang("ro", "en")).toBe("ro");
  });

  it("forgets a stale mixed-pool lock with its own category's lock only", () => {
    const s = { ...emptyState(), locks: { all: "short-problems/gone" } };
    expect(clearLock(s, "general-knowledge")).toBe(s);
    expect(clearLock(s, "short-problems").locks).toEqual({});
  });
});

describe("start screen", () => {
  it("starts with nothing locked, so the page waits for Start", () => {
    expect(loadRatedState(memoryStorage(), "u1").locks).toEqual({});
  });

  it("forgets a stale lock in one category, keeping the rest", () => {
    const s = {
      ...lockProblem(
        lockProblem({ ...emptyState(), mode: "general-knowledge" }, "all", "short-problems/gone"),
        "general-knowledge",
        "general-knowledge/open",
      ),
      seenIds: ["general-knowledge/x"],
      streak: 3,
    };
    const cleared = clearLock(s, "all");
    expect(cleared.locks).toEqual({ "general-knowledge": "general-knowledge/open" });
    expect(cleared.mode).toBe("general-knowledge");
    expect(cleared.seenIds).toEqual(["general-knowledge/x"]);
    expect(cleared.streak).toBe(3);
    expect(clearLock(cleared, "all")).toBe(cleared);
  });
});

describe("answering", () => {
  it("clears the lock and records the answer at once, so the next deal can't repeat it", () => {
    const storage = memoryStorage();
    let s = emptyState();
    const answered: string[] = [];
    for (const id of ["general-knowledge/a", "short-problems/b", "general-knowledge/c"]) {
      s = lockProblem(s, "all", id);
      saveRatedState(storage, "u1", s);
      s = recordAnswer(s, id, true, 1000);
      saveRatedState(storage, "u1", s);
      answered.push(id);
      const stored = loadRatedState(storage, "u1");
      expect(stored.locks).toEqual({});
      expect(stored.seenIds).toEqual(answered);
    }
  });

  it("lets a second tab see that the question was answered", () => {
    const storage = memoryStorage();
    saveRatedState(storage, "u1", lockProblem(emptyState(), "all", "general-knowledge/a"));
    const tabB = loadRatedState(storage, "u1"); // opened while it was locked
    // Tab A answers.
    saveRatedState(
      storage,
      "u1",
      recordAnswer(loadRatedState(storage, "u1"), "general-knowledge/a", true, 1010),
    );
    expect(tabB.locks.all).toBe("general-knowledge/a"); // B's old copy
    // B reads storage again before its next request, as the page does.
    const reread = loadRatedState(storage, "u1");
    expect(reread.locks).toEqual({});
    expect(reread.seenIds).toContain("general-knowledge/a");
  });
});

describe("streak and rounds", () => {
  it("counts correct answers in a row and resets on a wrong one", () => {
    let s = emptyState();
    s = recordAnswer(lockProblem(s, "all", "a/1"), "a/1", true, 1010);
    s = recordAnswer(lockProblem(s, "all", "a/2"), "a/2", true, 1020);
    expect(s.streak).toBe(2);
    s = recordAnswer(lockProblem(s, "all", "a/3"), "a/3", false, 1005);
    expect(s.streak).toBe(0);
  });

  it("forgets only the reset category's seen questions", () => {
    const s = { ...emptyState(), seenIds: ["general-knowledge/x", "short-problems/y"] };
    expect(lockProblem(s, "short-problems", "short-problems/z", "short-problems").seenIds).toEqual([
      "general-knowledge/x",
    ]);
  });
});

describe("salt", () => {
  it("is made once and then reused", () => {
    const storage = memoryStorage();
    let n = 0;
    const make = () => `salt-${++n}`;
    expect(getOrCreateSalt(storage, make)).toBe("salt-1");
    expect(getOrCreateSalt(storage, make)).toBe("salt-1");
    expect(storage.data.get(SALT_KEY)).toBe("salt-1");
  });

  it("still returns a salt when storage throws", () => {
    const broken: StorageLike = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {},
    };
    expect(getOrCreateSalt(broken, () => "temp")).toBe("temp");
  });
});

describe("End Quiz and the one-hour session", () => {
  it("starts a session with the first question and keeps it across questions", () => {
    const started = startSession(emptyState(), 1000);
    expect(started.sessionStartedAt).toBe(1000);
    expect(startSession(started, 5000).sessionStartedAt).toBe(1000);
  });

  it("keeps the session start across a reload, and drops junk", () => {
    const storage = memoryStorage();
    saveRatedState(storage, "u1", startSession(emptyState(), 1234));
    expect(loadRatedState(storage, "u1").sessionStartedAt).toBe(1234);
    for (const junk of ["x", -5, 0, null, Number.NaN]) {
      storage.setItem(
        "constellio.rated.v1.u2",
        JSON.stringify({ ...emptyState(), sessionStartedAt: junk }),
      );
      expect(loadRatedState(storage, "u2")).not.toHaveProperty("sessionStartedAt");
    }
  });

  it("ending clears the session and the forfeited lock, but keeps history and rating", () => {
    let s = lockProblem(
      startSession(emptyState(), 1000),
      "general-knowledge",
      "general-knowledge/a",
    );
    s = recordAnswer(s, "general-knowledge/b", true, 1100);
    // The forfeit is recorded like a wrong answer, then the session ends.
    s = endSession(recordAnswer(s, "general-knowledge/a", false, 1085));
    expect(s.sessionStartedAt).toBeUndefined();
    expect(s.locks).toEqual({});
    expect(s.seenIds).toEqual(["general-knowledge/b", "general-knowledge/a"]);
    expect(s.rating).toBe(1085);
    // A new Start begins a fresh session.
    expect(startSession(s, 9000).sessionStartedAt).toBe(9000);
  });
});
