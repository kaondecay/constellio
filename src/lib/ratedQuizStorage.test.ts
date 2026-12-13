import { describe, expect, it } from "vitest";
import {
  emptyState,
  getOrCreateSalt,
  loadRatedState,
  lockProblem,
  recordAnswer,
  saveRatedState,
  SALT_KEY,
  type StorageLike,
} from "./ratedQuizStorage";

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
    // Served: locked immediately, before any answer.
    saveRatedState(storage, "u1", lockProblem(emptyState(), "general-knowledge/brightest-star"));

    // "Reload": a fresh read restores the same locked question.
    const reloaded = loadRatedState(storage, "u1");
    expect(reloaded.activeProblemId).toBe("general-knowledge/brightest-star");

    // A second reload, still unanswered: still locked.
    expect(loadRatedState(storage, "u1").activeProblemId).toBe("general-knowledge/brightest-star");

    // Answered: unlocked and remembered as seen.
    saveRatedState(
      storage,
      "u1",
      recordAnswer(reloaded, "general-knowledge/brightest-star", true, 1012),
    );
    const after = loadRatedState(storage, "u1");
    expect(after.activeProblemId).toBeNull();
    expect(after.seenIds).toEqual(["general-knowledge/brightest-star"]);
    expect(after.rating).toBe(1012);
    expect(after.streak).toBe(1);
  });

  it("keeps each user's lock separate", () => {
    const storage = memoryStorage();
    saveRatedState(storage, "u1", lockProblem(emptyState(), "short-problems/a"));
    expect(loadRatedState(storage, "u2").activeProblemId).toBeNull();
  });

  it("falls back to an empty state on bad data", () => {
    const storage = memoryStorage();
    storage.setItem("constellio.rated.v1.u1", "{not json");
    expect(loadRatedState(storage, "u1")).toEqual(emptyState());
    storage.setItem(
      "constellio.rated.v1.u1",
      JSON.stringify({ activeProblemId: 5, mode: "x", streak: -2 }),
    );
    expect(loadRatedState(storage, "u1")).toEqual(emptyState());
  });
});

describe("streak and rounds", () => {
  it("counts correct answers in a row and resets on a wrong one", () => {
    let s = emptyState();
    s = recordAnswer(lockProblem(s, "a/1"), "a/1", true, 1010);
    s = recordAnswer(lockProblem(s, "a/2"), "a/2", true, 1020);
    expect(s.streak).toBe(2);
    s = recordAnswer(lockProblem(s, "a/3"), "a/3", false, 1005);
    expect(s.streak).toBe(0);
  });

  it("forgets only the reset category's seen questions", () => {
    const s = { ...emptyState(), seenIds: ["general-knowledge/x", "short-problems/y"] };
    expect(lockProblem(s, "short-problems/z", "short-problems").seenIds).toEqual([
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
