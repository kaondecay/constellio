import { describe, expect, it } from "vitest";
import {
  LOCAL_MODES,
  localAnswer,
  localDeal,
  localOpenIds,
  localUser,
  type LocalHint,
  type LocalMode,
  type LocalStore,
  type LocalUser,
} from "./quizLocalStore";
import { chooseNext, dayKey, freshEntropy, pickIndex } from "./quizPick";
import type { QuizCategory } from "./quizRating";

const pool = Array.from({ length: 50 }, (_, i) => ({ id: `short-problems/q-${i}` }));

describe("pickIndex", () => {
  it("is deterministic for the same seed and stays in range", () => {
    const seed = { salt: "abc", day: "2026-12-13", entropy: 42 };
    expect(pickIndex(50, seed)).toBe(pickIndex(50, seed));
    for (let e = 0; e < 200; e++) {
      const i = pickIndex(7, { ...seed, entropy: e });
      expect(i).toBeGreaterThanOrEqual(0);
      expect(i).toBeLessThan(7);
    }
  });

  it("gives different users different openers", () => {
    const firsts = new Set(
      Array.from({ length: 40 }, (_, u) =>
        pickIndex(pool.length, { salt: `user-${u}`, day: "2026-12-13", entropy: 0 }),
      ),
    );
    expect(firsts.size).toBeGreaterThan(15);
  });

  it("gives the same user a different opener on different days", () => {
    const firsts = new Set(
      Array.from({ length: 30 }, (_, d) =>
        pickIndex(pool.length, {
          salt: "same-user",
          day: `2026-12-${String(d + 1).padStart(2, "0")}`,
          entropy: 0,
        }),
      ),
    );
    expect(firsts.size).toBeGreaterThan(10);
  });

  it("never starts at index 0 for everyone", () => {
    const zeros = Array.from({ length: 100 }, () =>
      pickIndex(pool.length, { salt: "s", day: dayKey(), entropy: freshEntropy() }),
    ).filter((i) => i === 0).length;
    expect(zeros).toBeLessThan(20);
  });

  it("rejects an empty pool", () => {
    expect(() => pickIndex(0, { salt: "", day: "", entropy: 0 })).toThrow();
  });
});

describe("chooseNext", () => {
  const seed = { salt: "s", day: "2026-12-13", entropy: 7 };

  it("picks only unseen questions while there are any", () => {
    const seen = new Set(pool.slice(0, 49).map((q) => q.id));
    for (let e = 0; e < 20; e++) {
      const r = chooseNext(pool, seen, { ...seed, entropy: e })!;
      expect(r.question.id).toBe("short-problems/q-49");
      expect(r.reset).toBe(false);
    }
  });

  it("starts a new round once everything was seen", () => {
    const r = chooseNext(pool, new Set(pool.map((q) => q.id)), seed)!;
    expect(pool).toContain(r.question);
    expect(r.reset).toBe(true);
  });

  it("returns null for an empty pool", () => {
    expect(chooseNext([], new Set(), seed)).toBeNull();
  });

  it("never opens a new round with the question answered last", () => {
    const seen = new Set(pool.map((q) => q.id));
    for (let e = 0; e < 200; e++) {
      const r = chooseNext(pool, seen, { ...seed, entropy: e }, "short-problems/q-3")!;
      expect(r.reset).toBe(true);
      expect(r.question.id).not.toBe("short-problems/q-3");
    }
    // A one-question pool has nothing else to give.
    expect(chooseNext([pool[0]], new Set([pool[0].id]), seed, pool[0].id)!.question).toBe(pool[0]);
  });

  it("spreads picks over the remaining questions", () => {
    const picks = new Set(
      Array.from(
        { length: 200 },
        () =>
          chooseNext(pool, new Set(), { salt: "s", day: dayKey(), entropy: freshEntropy() })!
            .question.id,
      ),
    );
    expect(picks.size).toBeGreaterThan(30);
  });
});

// Regression: the same question was dealt again and again, in every category.
describe("deal and answer cycle (local store)", () => {
  type Q = { id: string; category: QuizCategory };
  const gk: Q[] = Array.from({ length: 6 }, (_, i) => ({
    id: `general-knowledge/g${i}`,
    category: "general-knowledge",
  }));
  const sp: Q[] = Array.from({ length: 4 }, (_, i) => ({
    id: `short-problems/s${i}`,
    category: "short-problems",
  }));
  const all = [...gk, ...sp];
  const pools: Record<LocalMode, Q[]> = {
    all,
    "general-knowledge": gk,
    "short-problems": sp,
  };
  const noHint: LocalHint = { locks: {}, seen: [], rating: null };
  const rand = () => ({ salt: "s", day: dayKey(), entropy: freshEntropy() });
  const deal = (user: LocalUser, mode: LocalMode, go = true) =>
    localDeal(user, all, mode, pools[mode], go, rand());
  const dealOne = (store: LocalStore, mode: LocalMode, hint = noHint) => {
    const user = localUser(store, "u", hint, all, 1000);
    const r = deal(user, mode);
    if (r.kind !== "question") throw new Error(r.kind);
    localAnswer(user, r.question.id);
    return r.question;
  };

  it("never deals the same question twice in a row, across many rounds", () => {
    for (const mode of LOCAL_MODES) {
      const store: LocalStore = new Map();
      let prev: string | null = null;
      for (let i = 0; i < 300; i++) {
        const q = dealOne(store, mode);
        expect(q.id, `${mode} deal ${i}`).not.toBe(prev);
        prev = q.id;
      }
    }
  });

  it("deals every question of a pool once before any repeats", () => {
    const store: LocalStore = new Map();
    const ids = gk.map(() => dealOne(store, "general-knowledge").id);
    expect(new Set(ids).size).toBe(gk.length);
  });

  it("serves each category only from its own pool", () => {
    const store: LocalStore = new Map();
    for (let i = 0; i < 50; i++)
      expect(dealOne(store, "general-knowledge").category).toBe("general-knowledge");
    for (let i = 0; i < 50; i++)
      expect(dealOne(store, "short-problems").category).toBe("short-problems");
  });

  // The two categories a player can pick (no mixed option).
  const CATS = ["general-knowledge", "short-problems"] as const;

  // Regression: one lock was shared by all categories, so General knowledge
  // and Short problems showed the same open question.
  it("gives each category its own distinct open question", () => {
    for (let run = 0; run < 100; run++) {
      const user = localUser(new Map(), "u", noHint, all, 1000);
      const open = CATS.map((mode) => {
        const r = deal(user, mode);
        if (r.kind !== "question") throw new Error(r.kind);
        expect(r.question.category).toBe(mode);
        return r.question.id;
      });
      expect(new Set(open).size).toBe(2);
      // Switching back and forth shows each category's own question again.
      for (const [i, mode] of CATS.entries()) {
        const again = deal(user, mode, false);
        expect(again.kind === "question" && again.question.id).toBe(open[i]);
      }
    }
  });

  it("switching to a category with nothing open shows its start screen", () => {
    const user = localUser(new Map(), "u", noHint, all, 1000);
    expect(deal(user, "general-knowledge").kind).toBe("question");
    expect(deal(user, "short-problems", false).kind).toBe("idle");
  });

  // A question left open under the former mixed pool ("all") shows in its
  // own category's view until it is answered, never stranded.
  it("serves a legacy mixed-pool lock in its own category only", () => {
    const user = localUser(
      new Map(),
      "u",
      { locks: { all: sp[1].id }, seen: [], rating: null },
      all,
      1000,
    );
    expect(deal(user, "general-knowledge", false).kind).toBe("idle");
    const again = deal(user, "short-problems", false);
    expect(again.kind === "question" && again.question.id).toBe(sp[1].id);
    // Dealing in the other category never hands it out.
    for (let i = 0; i < 20; i++) {
      const g = deal(user, "general-knowledge");
      expect(g.kind === "question" && g.question.id).not.toBe(sp[1].id);
      if (g.kind === "question") localAnswer(user, g.question.id);
    }
    localAnswer(user, sp[1].id);
    expect(deal(user, "short-problems", false).kind).toBe("idle");
  });

  it("deals afresh in a category once a legacy lock's question is gone", () => {
    const user = localUser(new Map(), "u", noHint, all, 1000);
    user.sessions.set("all", { questionId: "short-problems/removed", servedAt: 0 });
    expect(deal(user, "short-problems", false).kind).toBe("idle");
    expect(user.sessions.has("all")).toBe(false);
    expect(deal(user, "short-problems").kind).toBe("question");
  });

  // A page loaded before the change may still ask for "all": it gets any
  // open question first, as it did then.
  it("serves a category lock to a page still asking for the mixed pool", () => {
    const user = localUser(new Map(), "u", noHint, all, 1000);
    const r = deal(user, "general-knowledge");
    if (r.kind !== "question") throw new Error(r.kind);
    const again = deal(user, "all", false);
    expect(again.kind === "question" && again.question.id).toBe(r.question.id);
    localAnswer(user, r.question.id);
    expect(deal(user, "all", false).kind).toBe("idle");
  });

  it("answering in one category leaves the other's question locked", () => {
    const user = localUser(new Map(), "u", noHint, all, 1000);
    const ids = CATS.map((mode) => {
      const r = deal(user, mode);
      return r.kind === "question" ? r.question.id : "";
    });
    localAnswer(user, ids[0]);
    expect(() => localAnswer(user, ids[0])).toThrow("no longer active");
    expect(deal(user, "general-knowledge", false).kind).toBe("idle");
    const spAgain = deal(user, "short-problems", false);
    expect(spAgain.kind === "question" && spAgain.question.id).toBe(ids[1]);
    // The next General knowledge question is new.
    const next = deal(user, "general-knowledge");
    expect(next.kind === "question" && next.question.id).not.toBe(ids[0]);
  });

  it("ignores a stale lock from another tab once the question was answered", () => {
    const store: LocalStore = new Map();
    const first = dealOne(store, "general-knowledge");
    // A tab that still remembers `first` as open asks for the rest of the round.
    const stale: LocalHint = { locks: { "general-knowledge": first.id }, seen: [], rating: null };
    for (let i = 1; i < gk.length; i++) {
      expect(dealOne(store, "general-knowledge", stale).id).not.toBe(first.id);
    }
  });

  it("restores each category's open question after a dev-server restart", () => {
    const store: LocalStore = new Map(); // fresh process
    const hint: LocalHint = {
      locks: { "general-knowledge": gk[2].id, "short-problems": sp[1].id },
      seen: [],
      rating: 1100,
    };
    const user = localUser(store, "u", hint, all, 1000);
    const g = deal(user, "general-knowledge", false);
    const s = deal(user, "short-problems", false);
    expect(g.kind === "question" && g.question.id).toBe(gk[2].id);
    expect(s.kind === "question" && s.question.id).toBe(sp[1].id);
    // "all" has none of its own, so it serves a legacy one.
    expect(deal(user, "all", false).kind).toBe("question");
    expect(user.rating).toBe(1100);
  });

  it("restores no lock that is answered, in the wrong category or doubled", () => {
    const hint: LocalHint = {
      locks: { all: gk[0].id, "general-knowledge": gk[0].id, "short-problems": gk[1].id },
      seen: [gk[3].id],
      rating: null,
    };
    const user = localUser(new Map(), "u", hint, all, 1000);
    expect([...user.sessions.values()].map((x) => x.questionId)).toEqual([gk[0].id]);
    const answered = localUser(
      new Map(),
      "u",
      { locks: { all: gk[3].id }, seen: [gk[3].id], rating: null },
      all,
      1000,
    );
    expect(answered.sessions.size).toBe(0);
  });

  it("keeps an unanswered question locked in its category until it is answered", () => {
    const user = localUser(new Map(), "u", noHint, all, 1000);
    const r = deal(user, "general-knowledge");
    const open = r.kind === "question" ? r.question.id : "";
    for (let i = 0; i < 5; i++) {
      const again = deal(user, "general-knowledge");
      expect(again.kind === "question" && again.question.id).toBe(open);
    }
    localAnswer(user, open);
    const next = deal(user, "general-knowledge");
    expect(next.kind === "question" && next.question.id).not.toBe(open);
  });

  it("only restores (never deals) when asked not to deal", () => {
    const user = localUser(new Map(), "u", noHint, all, 1000);
    expect(deal(user, "general-knowledge", false).kind).toBe("idle");
    expect(user.sessions.size).toBe(0);
  });

  it("keeps every open question out of practice tests, legacy ones too", () => {
    const user = localUser(
      new Map(),
      "u",
      { locks: { all: gk[5].id }, seen: [], rating: null },
      all,
      1000,
    );
    deal(user, "short-problems");
    // General knowledge shows the legacy lock rather than dealing a new one.
    deal(user, "general-knowledge");
    expect(localOpenIds(user).has(gk[5].id)).toBe(true);
    expect(localOpenIds(user).size).toBe(2);
    expect(localOpenIds(undefined).size).toBe(0);
  });
});

describe("dayKey", () => {
  it("formats the UTC date as YYYY-MM-DD", () => {
    expect(dayKey(new Date("2026-12-13T23:30:00Z"))).toBe("2026-12-13");
  });
});
