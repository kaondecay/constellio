import { afterEach, describe, expect, it, vi } from "vitest";

import { MESSIER_TYPE } from "@/data/messierInfo";
import {
  homeTier,
  SKY_GYM_DIFFICULTIES,
  SKY_GYM_TIERS,
  tierAdds,
  tierIds,
  type SkyGymMode,
} from "@/data/skyGymTiers";
import { CONSTELLIO } from "@/lib/constellio";
import {
  CONSTELLATION_SHAPES,
  constellationAt,
  densifyBoundary,
  insideConstellation,
} from "@/lib/constellioGeometry";
import { MESSIER } from "@/lib/dailyGames";
import { placeLabels } from "@/lib/labelLayout";
import { skyFigure } from "@/lib/skyFigure";
import {
  breakdown,
  bucketResults,
  BUCKETS,
  buildChoices,
  buildSession,
  DEFAULT_BUCKET,
  effectiveCount,
  formatClock,
  resultsOf,
  scoreBand,
  scoreNote,
  separationDeg,
  summarize,
} from "@/lib/skyGym";
import {
  CLOSE_DEG,
  CLOSE_GROUP_DEG,
  CLOSE_GROUPS,
  itemSeparation,
  poolFor,
  searchItems,
  SKY_GYM_CATALOGS,
} from "@/lib/skyGymCatalog";
import { closeUp, framing, midpoint, PAIR_LIMIT_DEG, reviewOf, WIDE } from "@/lib/skyGymReview";
import { cleanMixed, loadMixed, MIXED_KEYS, saveMixed } from "@/lib/skyGymMixed";

const MODES: SkyGymMode[] = ["constellations", "messiers"];

/** Repeatable pseudo-random numbers. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

describe("Sky Gym tiers", () => {
  it.each(MODES)("%s: no duplicates, and each tier strictly contains the one below", (mode) => {
    for (const tier of SKY_GYM_TIERS) {
      const ids = tierIds(mode, tier);
      expect(new Set(ids).size).toBe(ids.length);
      expect(tierAdds(mode, tier).length).toBeGreaterThan(0);
      if (tier > 1) {
        const below = tierIds(mode, (tier - 1) as typeof tier);
        expect(ids.length).toBeGreaterThan(below.length);
        expect(below.every((id) => ids.includes(id))).toBe(true);
      }
    }
  });

  it("covers all 88 constellations, with Serpens as one", () => {
    const expected = Object.keys(CONSTELLIO.names).filter((c) => c !== "SerCap");
    expect(expected).toHaveLength(88);
    expect(tierIds("constellations", 5).sort()).toEqual(expected.sort());
  });

  it("covers all 110 Messier objects", () => {
    expect(tierIds("messiers", 5)).toHaveLength(110);
    expect(new Set(tierIds("messiers", 5))).toEqual(new Set(MESSIER.map((m) => `M${m.n}`)));
  });

  it("keeps the published sizes", () => {
    const sizes = (mode: SkyGymMode) => SKY_GYM_TIERS.map((t) => tierIds(mode, t).length);
    expect(sizes("constellations")).toEqual([14, 33, 55, 72, 88]);
    expect(sizes("messiers")).toEqual([13, 37, 70, 90, 110]);
  });

  it("knows the type and the host constellation of every Messier object", () => {
    const { all, host } = SKY_GYM_CATALOGS.messiers;
    expect(Object.keys(MESSIER_TYPE)).toHaveLength(110);
    expect(all.filter((id) => !host(id))).toEqual([]);
    expect(host("M42")).toBe("Orion");
    expect(host("M5")).toBe("Serpens");
    expect(host("M16")).toBe("Serpens");
  });
});

describe("constellation markers", () => {
  it.each(tierIds("constellations", 5))("%s is marked inside its own border", (id) => {
    const p = SKY_GYM_CATALOGS.constellations.position(id);
    expect(Number.isFinite(p.ra) && Number.isFinite(p.dec)).toBe(true);
    const region = id === "Ser" ? "SerCap" : id;
    expect(insideConstellation(region, p.ra, p.dec)).toBe(true);
    expect(constellationAt(p.ra, p.dec)).toBe(region);
    // And not beside it: at least 2° from the nearest point of the border.
    const border = CONSTELLATION_SHAPES.bounds[region].flatMap((r) => densifyBoundary(r, 0.5));
    const clearance = Math.min(...border.map(([ra, dec]) => separationDeg(p, { ra, dec })));
    expect(clearance).toBeGreaterThan(2);
  });
});

describe("session builder", () => {
  it.each(MODES)("%s: asks different targets, as many as requested", (mode) => {
    const catalog = SKY_GYM_CATALOGS[mode];
    for (const tier of SKY_GYM_TIERS) {
      const pool = tierIds(mode, tier);
      const source = { ...catalog, pool };
      for (const count of [1, 10, 1000]) {
        const qs = buildSession({ targets: pool, count, choices: source }, seeded(tier + count));
        expect(qs).toHaveLength(Math.min(count, pool.length));
        expect(new Set(qs.map((q) => q.target)).size).toBe(qs.length);
        for (const q of qs) {
          expect(q.choices).toHaveLength(4);
          expect(new Set(q.choices).size).toBe(4);
          expect(q.choices).toContain(q.target);
          expect(q.choices!.every((c) => pool.includes(c))).toBe(true);
          for (const c of q.choices!.filter((c) => c !== q.target)) {
            const d = separationDeg(catalog.position(q.target), catalog.position(c));
            expect(d).toBeGreaterThanOrEqual(catalog.minSeparation);
          }
        }
      }
    }
  });

  it("falls back to the full catalogue when the pool is too small", () => {
    const catalog = SKY_GYM_CATALOGS.messiers;
    const choices = buildChoices("M31", { ...catalog, pool: ["M31", "M13"] }, seeded(3));
    expect(new Set(choices).size).toBe(4);
    expect(choices).toEqual(expect.arrayContaining(["M31", "M13"]));
  });

  it("builds no choices for typed answers", () => {
    const qs = buildSession({ targets: ["Ori", "Leo"], count: 2, choices: null }, seeded(1));
    expect(qs.map((q) => q.choices)).toEqual([null, null]);
  });

  it("holds the count to the pool", () => {
    expect(effectiveCount("all", 33)).toBe(33);
    expect(effectiveCount(20, 14)).toBe(14);
    expect(effectiveCount(0, 14)).toBe(1);
    expect(effectiveCount(5, 14)).toBe(5);
  });
});

describe("scoring", () => {
  const q = (target: string) => ({ target, choices: null });

  it("lists wrong, skipped and timed-out questions as missed", () => {
    const result = summarize(["Ori", "Leo", "Tau", "Gem", "Cyg"].map(q), [
      { given: "Ori" },
      { given: "Vir" },
      { given: null },
    ]);
    expect(result).toEqual({
      score: 1,
      total: 5,
      percent: 20,
      missed: [
        { target: "Leo", given: "Vir", outcome: "wrong" },
        { target: "Tau", given: null, outcome: "skipped" },
        { target: "Gem", given: null, outcome: "timedOut" },
        { target: "Cyg", given: null, outcome: "timedOut" },
      ],
    });
  });

  it("splits a round into the summary's tabs, timed-out under skipped", () => {
    const questions = ["Ori", "Leo", "Tau", "Gem", "Cyg"].map(q);
    const replies = [{ given: "Ori" }, { given: "Vir" }, { given: null }];
    const buckets = bucketResults(resultsOf(questions, replies));
    expect(BUCKETS).toEqual(["wrong", "correct", "skipped"]);
    expect(DEFAULT_BUCKET).toBe("wrong");
    expect(buckets.wrong.map((r) => r.target)).toEqual(["Leo"]);
    expect(buckets.correct).toEqual([{ target: "Ori", given: "Ori", outcome: "correct" }]);
    expect(buckets.skipped.map((r) => [r.target, r.outcome])).toEqual([
      ["Tau", "skipped"],
      ["Gem", "timedOut"],
      ["Cyg", "timedOut"],
    ]);
    expect(BUCKETS.reduce((n, b) => n + buckets[b].length, 0)).toBe(questions.length);
  });

  it("reports a clean round", () => {
    const result = summarize([q("Ori")], [{ given: "Ori" }]);
    expect(result).toMatchObject({ score: 1, total: 1, percent: 100, missed: [] });
  });

  it("formats the clock", () => {
    expect(formatClock(59.2, true)).toBe("1:00");
    expect(formatClock(0, true)).toBe("0:00");
    expect(formatClock(125.9)).toBe("2:05");
  });
});

describe("typed answers", () => {
  const { constellations, messiers } = SKY_GYM_CATALOGS;

  it("accepts names, codes and Romanian names, with or without diacritics", () => {
    expect(constellations.resolve("bootes")).toBe("Boo");
    expect(constellations.resolve("UMa")).toBe("UMa");
    expect(constellations.resolve("ursa mica")).toBe("UMi");
    expect(constellations.resolve("Leo")).toBe("Leo");
    expect(constellations.resolve("Serpens Caput")).toBe("Ser");
    expect(constellations.resolve("orio")).toBe("Ori");
    expect(constellations.resolve("ursa")).toBeNull();
    expect(constellations.resolve("zzz")).toBeNull();
  });

  it("resolves every constellation and Messier object by its own name", () => {
    for (const c of [constellations, messiers]) {
      expect(c.all.filter((id) => c.resolve(c.label(id)) !== id)).toEqual([]);
      expect(c.all.filter((id) => c.suggest(c.label(id))[0] !== id)).toEqual([]);
    }
  });

  it("accepts Messier numbers and common names", () => {
    expect(messiers.resolve("31")).toBe("M31");
    expect(messiers.resolve(" m 31 ")).toBe("M31");
    expect(messiers.resolve("3")).toBe("M3");
    expect(messiers.resolve("Pleiadele")).toBe("M45");
    expect(messiers.resolve("crab")).toBe("M1");
    expect(messiers.resolve("111")).toBeNull();
    expect(messiers.suggest("3")[0]).toBe("M3");
  });
});

describe("home tiers", () => {
  it("puts each of the 110 Messier objects in exactly one tier", () => {
    const listed = SKY_GYM_TIERS.flatMap((tier) => tierAdds("messiers", tier));
    expect(listed).toHaveLength(110);
    const numbers = listed.map((id) => Number(id.slice(1))).sort((a, b) => a - b);
    expect(numbers).toEqual(Array.from({ length: 110 }, (_, i) => i + 1));
  });

  it.each(MODES)("%s: an item's own tier is the lowest one it enters", (mode) => {
    for (const id of SKY_GYM_CATALOGS[mode].all) {
      expect(homeTier(mode, id)).toBe(SKY_GYM_TIERS.find((t) => tierIds(mode, t).includes(id)));
    }
    expect(() => homeTier(mode, "nope")).toThrow();
  });

  it("offers Mixed in both trainers, before Very easy", () => {
    expect(SKY_GYM_DIFFICULTIES.messiers).toEqual(["mixed", 1, 2, 3, 4, 5]);
    expect(SKY_GYM_DIFFICULTIES.constellations).toEqual(["mixed", 1, 2, 3, 4, 5]);
  });
});

describe("close Messier objects", () => {
  const { all, nearby } = SKY_GYM_CATALOGS.messiers;
  const ids = (id: string) => nearby(id).map((n) => n.id);

  // Nearest first.
  it.each([
    ["M31", ["M32", "M110"]],
    ["M32", ["M31", "M110"]],
    ["M110", ["M31", "M32"]],
    ["M81", ["M82"]],
    ["M82", ["M81"]],
    ["M42", ["M43"]],
    ["M43", ["M42"]],
    ["M46", ["M47"]],
    ["M47", ["M46"]],
    ["M65", ["M66"]],
    ["M66", ["M65"]],
    ["M95", ["M96", "M105"]],
    ["M96", ["M95", "M105"]],
    ["M105", ["M96", "M95"]],
    ["M72", ["M73"]],
    ["M73", ["M72"]],
    ["M97", ["M108"]],
    ["M108", ["M97"]],
    ["M8", ["M20", "M21"]],
    ["M20", ["M21", "M8"]],
    ["M21", ["M20", "M8"]],
    ["M16", ["M17", "M18"]],
    ["M17", ["M18", "M16", "M24"]],
    ["M18", ["M17", "M24", "M16"]],
    ["M24", ["M18", "M17"]],
    // Virgo Cluster
    ["M49", []],
    ["M59", ["M60", "M58", "M89", "M90", "M87", "M91"]],
    ["M61", []],
    ["M84", ["M86", "M87", "M99", "M88", "M89", "M90", "M100", "M91", "M58", "M98"]],
    ["M85", ["M100"]],
    ["M98", ["M99", "M100", "M84"]],
    // Outside the named groups only the plain limit counts.
    ["M36", ["M38"]],
    ["M69", ["M70"]],
    ["M37", []],
    ["M6", []],
    ["M10", []],
    ["M22", []],
    ["M4", []],
    ["M54", []],
    ["M23", []],
  ])("%s has %j beside it", (id, expected) => {
    expect(ids(id)).toEqual(expected);
  });

  it("follows the two limits for all 110 × 109 pairs, never naming the target", () => {
    for (const a of all) {
      const close = new Map(nearby(a).map((n) => [n.id, n]));
      expect(close.has(a)).toBe(false);
      for (const b of all) {
        if (a === b) continue;
        const d = itemSeparation(SKY_GYM_CATALOGS.messiers, a, b);
        const siblings = CLOSE_GROUPS.some((g) =>
          [a, b].every((id) => g.includes(Number(id.slice(1)))),
        );
        const rule = d <= CLOSE_DEG ? "near" : siblings && d <= CLOSE_GROUP_DEG ? "group" : null;
        expect(close.get(b)?.rule ?? null).toBe(rule);
        expect(ids(b).includes(a)).toBe(close.has(b));
      }
    }
  });

  it("reaches across tiers: M31's companions are three tiers up", () => {
    expect(homeTier("messiers", "M31")).toBe(1);
    expect(ids("M31").map((id) => homeTier("messiers", id))).toEqual([4, 4]);
  });

  it("marks nothing in the constellation trainer", () => {
    expect(SKY_GYM_CATALOGS.constellations.nearby("Ori")).toEqual([]);
  });
});

describe("Mixed", () => {
  const catalog = SKY_GYM_CATALOGS.messiers;
  const session = (picked: string[], count = 1000, seed = 5) => {
    const pool = poolFor("messiers", "mixed", picked);
    return buildSession(
      {
        targets: pool,
        count: effectiveCount(count, pool.length),
        choices: { ...catalog, pool },
      },
      seeded(seed),
    );
  };

  it("asks exactly the checked objects, once each", () => {
    const picked = ["M104", "M1", "M31", "M57", "M90", "M13"];
    expect(
      session(picked)
        .map((q) => q.target)
        .sort(),
    ).toEqual([...picked].sort());
  });

  it("holds the number of items to 1..checked", () => {
    const picked = ["M1", "M13", "M31", "M57", "M104"];
    expect(session(picked, 20)).toHaveLength(5);
    expect(session(picked, 3)).toHaveLength(3);
    expect(session(picked, 0)).toHaveLength(1);
  });

  it("gives an empty round when nothing is checked", () => {
    expect(poolFor("messiers", "mixed", [])).toEqual([]);
    expect(effectiveCount(10, 0)).toBe(0);
    expect(session([])).toEqual([]);
  });

  it("ignores unknown and repeated ids", () => {
    expect(poolFor("messiers", "mixed", ["M31", "M31", "M111", "Ori"])).toEqual(["M31"]);
  });

  it("leaves the plain tiers as they were", () => {
    expect(poolFor("messiers", 2, ["M1"])).toEqual(tierIds("messiers", 2));
  });

  it("fills the choices from the whole catalogue when 1, 2 or 3 are checked", () => {
    const sets = [
      ...catalog.all.map((id) => [id]),
      ["M31", "M32"],
      ["M42", "M43"],
      ["M31", "M32", "M110"],
      ["M84", "M86", "M87"],
      ["M31", "M13", "M57"],
    ];
    for (const [i, picked] of sets.entries()) {
      const questions = session(picked, 1000, i + 1);
      expect(questions).toHaveLength(picked.length);
      for (const { target, choices } of questions) {
        expect(new Set(choices).size).toBe(4);
        expect(choices).toContain(target);
        for (const c of choices!.filter((c) => c !== target)) {
          expect(catalog.all).toContain(c);
          expect(itemSeparation(catalog, target, c)).toBeGreaterThanOrEqual(2);
        }
      }
    }
  });

  it("varies the fallback choices from round to round", () => {
    const drawn = new Set(
      [1, 2, 3, 4, 5, 6].map((seed) => [...session(["M31"], 1, seed)[0].choices!].sort().join()),
    );
    expect(drawn.size).toBeGreaterThan(1);
  });

  it("reports missed objects under their own tier", () => {
    const questions = session(["M31", "M32", "M73"]);
    const { missed } = summarize(questions, []);
    expect(Object.fromEntries(missed.map((m) => [m.target, homeTier("messiers", m.target)]))).toEqual(
      { M31: 1, M32: 4, M73: 5 },
    );
    expect(
      breakdown(questions, [], SKY_GYM_TIERS, (id) => homeTier("messiers", id)),
    ).toEqual([
      { group: 1, score: 0, total: 1 },
      { group: 4, score: 0, total: 1 },
      { group: 5, score: 0, total: 1 },
    ]);
  });

  describe("kept selection", () => {
    afterEach(() => vi.unstubAllGlobals());
    const stub = (store: Record<string, string>) =>
      vi.stubGlobal("window", {
        localStorage: {
          getItem: (k: string) => store[k] ?? null,
          setItem: (k: string, v: string) => {
            store[k] = v;
          },
        },
      });

    it("comes back as saved", () => {
      stub({});
      expect(loadMixed("messiers")).toEqual([]);
      saveMixed("messiers", ["M13", "M31"]);
      expect(loadMixed("messiers")).toEqual(["M13", "M31"]);
    });

    it("drops anything it doesn't know", () => {
      expect(cleanMixed("messiers", ["M31", "M31", "M0", 5, null])).toEqual(["M31"]);
      expect(cleanMixed("messiers", { a: 1 })).toEqual([]);
      stub({ [MIXED_KEYS.messiers]: "{not json" });
      expect(loadMixed("messiers")).toEqual([]);
    });

    it("works without storage", () => {
      vi.stubGlobal("window", {
        get localStorage() {
          throw new Error("blocked");
        },
      });
      expect(loadMixed("constellations")).toEqual([]);
      expect(() => saveMixed("messiers", ["M1"])).not.toThrow();
    });
  });
});

describe("checklist search", () => {
  const { messiers } = SKY_GYM_CATALOGS;
  const type = (id: string) => MESSIER_TYPE[Number(id.slice(1))];

  it("finds objects by number, name, constellation and type", () => {
    expect(searchItems(messiers, "M31")).toEqual(["M31"]);
    expect(searchItems(messiers, "11")).toEqual(["M11", "M110"]);
    expect(searchItems(messiers, "whirlpool")).toEqual(["M51"]);
    expect(searchItems(messiers, "vartej")).toEqual(["M51"]);
    expect(searchItems(messiers, "orion")).toEqual(["M42", "M43", "M78"]);
    expect(searchItems(messiers, "sagetatorul")).toContain("M22");
    expect(searchItems(messiers, "planetary", type)).toEqual(["M27", "M57", "M76", "M97"]);
    expect(searchItems(messiers, "globular sag", type)).toContain("M22");
    expect(searchItems(messiers, "  ")).toHaveLength(110);
    expect(searchItems(messiers, "zzz", type)).toEqual([]);
  });
});

describe("results", () => {
  const { constellations, messiers } = SKY_GYM_CATALOGS;

  it("measures how far a wrong Messier guess was", () => {
    expect(itemSeparation(messiers, "M31", "M32")).toBeCloseTo(0.4, 1);
    expect(itemSeparation(messiers, "M32", "M31")).toBe(itemSeparation(messiers, "M31", "M32"));
    expect(itemSeparation(messiers, "M42", "M43")).toBeCloseTo(0.13, 2);
    expect(itemSeparation(messiers, "M31", "M31")).toBeCloseTo(0, 5);
  });

  it("splits the score by group and leaves out empty ones", () => {
    const questions = ["Ori", "Leo", "Lyn"].map((target) => ({ target, choices: null }));
    const replies = [{ given: "Ori" }, { given: null }, { given: "Lyn" }];
    expect(
      breakdown(questions, replies, SKY_GYM_TIERS, (id) => homeTier("constellations", id)),
    ).toEqual([
      { group: 1, score: 1, total: 2 },
      { group: 3, score: 1, total: 1 },
    ]);
  });

  it("bands the score", () => {
    expect(scoreBand(10, 10)).toBe("perfect");
    expect(scoreBand(109, 110)).toBe("great");
    expect(scoreBand(8, 10)).toBe("great");
    expect(scoreBand(79, 100)).toBe("good");
    expect(scoreBand(1, 2)).toBe("good");
    expect(scoreBand(49, 100)).toBe("start");
    expect(scoreBand(0, 0)).toBe("start");
  });

  it("says so when nothing was wrong but questions were skipped", () => {
    expect(scoreNote("great", 0, 1)).toBe("gym.note.skippedOne");
    expect(scoreNote("good", 0, 2)).toBe("gym.note.skippedMany");
    expect(scoreNote("start", 0, 9)).toBe("gym.note.skippedMany");
    // Anything wrong, or a perfect round, keeps the band's own message.
    expect(scoreNote("good", 1, 0)).toBe("gym.band.good.note");
    expect(scoreNote("good", 1, 3)).toBe("gym.band.good.note");
    expect(scoreNote("perfect", 0, 0)).toBe("gym.band.perfect.note");
  });

  it("knows where a constellation lies and its neighbours", () => {
    expect(constellations.facts("UMi")?.sky).toBe("north");
    expect(constellations.facts("Oct")?.sky).toBe("south");
    expect(constellations.facts("Ori")?.sky).toBe("both");
    expect(constellations.facts("Lyr")?.neighbours).toEqual([
      "Cygnus",
      "Draco",
      "Hercules",
      "Vulpecula",
    ]);
    // Both halves of Serpens, without Serpens itself.
    const serpens = constellations.facts("Ser")!.neighbours;
    expect(serpens).toEqual(expect.arrayContaining(["Corona Borealis", "Aquila", "Ophiuchus"]));
    expect(serpens).not.toContain("Serpens");
  });

  it("draws every figure inside its frame, Messier position included", () => {
    const inside = (n: number) => n >= 9.9 && n <= 90.1;
    const cases = [
      ...constellations.all.map((id) => skyFigure(constellations.figures(id), 100, 10)),
      ...messiers.all.map((id) => skyFigure(messiers.figures(id), 100, 10, messiers.position(id))),
    ];
    for (const figure of cases) {
      expect(figure.lines.length).toBeGreaterThan(0);
      const points = [...figure.stars, ...(figure.mark ? [figure.mark] : [])];
      expect(points.every((p) => inside(p.x) && inside(p.y))).toBe(true);
    }
  });
});

describe("map labels", () => {
  it.each([7, 13, 40, 200])("never overlap at %d px per degree", (scale) => {
    const { all, nearby, position } = SKY_GYM_CATALOGS.messiers;
    for (const id of all) {
      const at = position(id);
      const spots = [id, ...nearby(id).map((n) => n.id)].map((item, i) => {
        const p = position(item);
        return {
          x: -(p.ra - at.ra) * Math.cos((at.dec * Math.PI) / 180) * scale,
          y: -(p.dec - at.dec) * scale,
          r: i ? 5 : 8,
          label: i ? { w: item.length * 7.6, h: 13 } : { w: item.length * 10.5, h: 17 },
        };
      });
      const boxes = placeLabels(spots).map((o, i) => ({
        x: spots[i].x + o!.dx,
        y: spots[i].y + o!.dy,
        ...spots[i].label,
      }));
      for (const [i, a] of boxes.entries()) {
        for (const b of boxes.slice(i + 1)) {
          const apart =
            Math.abs(a.x - b.x) >= (a.w + b.w) / 2 - 1e-6 ||
            Math.abs(a.y - b.y) >= (a.h + b.h) / 2 - 1e-6;
          expect(apart).toBe(true);
        }
      }
    }
  });

  it("skips markers without a label", () => {
    expect(placeLabels([{ x: 0, y: 0, r: 5 }])).toEqual([null]);
  });
});

describe("mistake review", () => {
  const { constellations, messiers } = SKY_GYM_CATALOGS;
  const wrong = (target: string, given: string) => ({ target, given, outcome: "wrong" as const });

  it("lights the pick in red under the answer in green", () => {
    const review = reviewOf(constellations, wrong("Lyr", "Cyg"));
    expect(review).toMatchObject({ correct: "Lyr", pick: "Cyg", reason: "wrong", host: null });
    expect(review.regions).toEqual([
      { code: "Cyg", role: "pick" },
      { code: "Lyr", role: "correct" },
    ]);
  });

  it("lights both halves of Serpens, as answer, pick or host", () => {
    const halves = (role: string) => [
      { code: "SerCap", role },
      { code: "Ser", role },
    ];
    expect(reviewOf(constellations, wrong("Ser", "Oph")).regions).toEqual([
      { code: "Oph", role: "pick" },
      ...halves("correct"),
    ]);
    expect(reviewOf(constellations, wrong("Oph", "Ser")).regions).toEqual([
      ...halves("pick"),
      { code: "Oph", role: "correct" },
    ]);
    expect(reviewOf(messiers, wrong("M16", "M17")).regions).toEqual(halves("host"));
  });

  it.each(["skipped", "timedOut"] as const)("shows only the answer when %s", (outcome) => {
    const con = reviewOf(constellations, { target: "Ori", given: null, outcome });
    expect(con).toMatchObject({ pick: null, reason: outcome, separation: null });
    expect(con.regions).toEqual([{ code: "Ori", role: "correct" }]);
    const mes = reviewOf(messiers, { target: "M42", given: null, outcome });
    expect(mes).toMatchObject({ pick: null, reason: outcome, host: "Orion" });
    expect(mes.regions).toEqual([{ code: "Ori", role: "host" }]);
  });

  it("shows a correct answer in green, with no red pick", () => {
    const right = (target: string) => ({ target, given: target, outcome: "correct" as const });
    const con = reviewOf(constellations, right("Ori"));
    expect(con).toMatchObject({ pick: null, reason: "correct", separation: null, host: null });
    expect(con.regions).toEqual([{ code: "Ori", role: "correct" }]);
    // The object itself is the green mark; its host constellation is the yellow region.
    const mes = reviewOf(messiers, right("M42"));
    expect(mes).toMatchObject({ correct: "M42", pick: null, reason: "correct", host: "Orion" });
    expect(mes.regions).toEqual([{ code: "Ori", role: "host" }]);
  });

  it("treats an unknown answer as no pick", () => {
    expect(reviewOf(messiers, wrong("M42", "M999"))).toMatchObject({
      pick: null,
      reason: "unmatched",
      view: { both: false },
    });
  });

  it("finds a host constellation to light for every Messier object", () => {
    for (const id of messiers.all) {
      const { host, regions } = reviewOf(messiers, { target: id, given: null, outcome: "skipped" });
      expect(host).toBe(messiers.host(id));
      expect(regions.length).toBeGreaterThan(0);
      expect(regions.every((r) => r.code in CONSTELLATION_SHAPES.lines)).toBe(true);
    }
  });

  it("frames a near pair around its midpoint, both inside the view", () => {
    const { view, separation } = reviewOf(messiers, wrong("M31", "M32"));
    expect(separation).toBeCloseTo(0.4, 1);
    expect(view).toMatchObject({ both: true, distance: WIDE });
    for (const apart of [1, 20, 40, PAIR_LIMIT_DEG - 0.01]) {
      const [a, b] = [
        { ra: 350, dec: 0 },
        { ra: (350 + apart) % 360, dec: 0 },
      ];
      const { center, distance, both } = framing(a, b);
      expect(both).toBe(true);
      expect(separationDeg(center, a)).toBeCloseTo(apart / 2, 4);
      expect(separationDeg(center, b)).toBeCloseTo(apart / 2, 4);
      const half = ((apart / 2) * Math.PI) / 180;
      const height = (10 * Math.sin(half)) / (distance - 10 * Math.cos(half));
      expect(height).toBeLessThan(0.7 * Math.tan(Math.PI / 8));
    }
  });

  it("falls back to the answer when the pick is far away or missing", () => {
    const at = messiers.position("M84");
    expect(framing(at, messiers.position("M31"))).toEqual({
      center: at,
      distance: WIDE,
      both: false,
    });
    expect(framing(at, null).center).toEqual(at);
  });

  it("goes closer for tighter pairs, within the camera's limits", () => {
    expect(closeUp(0.13)).toBeCloseTo(10.8);
    expect(closeUp(0.4)).toBeLessThan(closeUp(0.9));
    expect(closeUp(50)).toBe(14);
    expect(midpoint({ ra: 10, dec: 0 }, { ra: 20, dec: 0 }).ra).toBeCloseTo(15);
  });
});

describe("constellation Mixed", () => {
  const catalog = SKY_GYM_CATALOGS.constellations;
  const session = (picked: string[], count = 1000, seed = 7) => {
    const pool = poolFor("constellations", "mixed", picked);
    return buildSession(
      { targets: pool, count: effectiveCount(count, pool.length), choices: { ...catalog, pool } },
      seeded(seed),
    );
  };

  it("has all 88 in exactly one home tier, Serpens once", () => {
    const listed = SKY_GYM_TIERS.flatMap((tier) => tierAdds("constellations", tier));
    expect(listed).toHaveLength(88);
    expect(new Set(listed).size).toBe(88);
    expect([...listed].sort()).toEqual([...catalog.all].sort());
    expect(listed.filter((id) => id.startsWith("Ser"))).toEqual(["Ser"]);
  });

  it("asks exactly the checked ones, with the count held to them", () => {
    const picked = ["Ori", "Ser", "Men", "Leo", "UMa"];
    expect(
      session(picked)
        .map((q) => q.target)
        .sort(),
    ).toEqual([...picked].sort());
    expect(session(picked, 20)).toHaveLength(5);
    expect(session(picked, 2)).toHaveLength(2);
    expect(session([])).toEqual([]);
  });

  it("offers 4 different choices with 1, 2 or 3 checked", () => {
    const sets = [...catalog.all.map((id) => [id]), ["Ser", "Ori"], ["Ser", "Oph", "Men"]];
    for (const [i, picked] of sets.entries()) {
      const questions = session(picked, 1000, i + 1);
      expect(questions).toHaveLength(picked.length);
      for (const { target, choices } of questions) {
        expect(new Set(choices).size).toBe(4);
        expect(choices).toContain(target);
        expect(choices!.every((c) => catalog.all.includes(c))).toBe(true);
      }
    }
  });

  it("reports missed ones under their own tier, both halves of Serpens to review", () => {
    const { missed } = summarize(session(["Ori", "Ser", "Men"]), []);
    expect(
      Object.fromEntries(missed.map((m) => [m.target, homeTier("constellations", m.target)])),
    ).toEqual({ Ori: 1, Ser: 3, Men: 5 });
    const serpens = missed.find((m) => m.target === "Ser")!;
    expect(reviewOf(catalog, serpens).regions.map((r) => r.code)).toEqual(["SerCap", "Ser"]);
  });

  it("searches by Latin name, Romanian name and IAU code", () => {
    expect(searchItems(catalog, "orion")).toEqual(["Ori"]);
    expect(searchItems(catalog, "ursa mare")).toEqual(["UMa"]);
    expect(searchItems(catalog, "uma")).toEqual(["UMa"]);
    expect(searchItems(catalog, "sarpele")).toEqual(["Ser"]);
    expect(searchItems(catalog, "Șarpele")).toEqual(["Ser"]);
    expect(searchItems(catalog, "bootes")).toEqual(["Boo"]);
    expect(searchItems(catalog, "serpens cauda")).toEqual(["Ser"]);
    // The tail of a code is not a word.
    expect(searchItems(catalog, "ri")).not.toContain("Ori");
    expect(searchItems(catalog, "")).toHaveLength(88);
  });

  describe("kept selection", () => {
    afterEach(() => vi.unstubAllGlobals());

    it("is stored apart from the Messier one", () => {
      const store: Record<string, string> = {};
      vi.stubGlobal("window", {
        localStorage: {
          getItem: (k: string) => store[k] ?? null,
          setItem: (k: string, v: string) => {
            store[k] = v;
          },
        },
      });
      expect(MIXED_KEYS.constellations).not.toBe(MIXED_KEYS.messiers);
      saveMixed("messiers", ["M31"]);
      saveMixed("constellations", ["Ori", "Ser"]);
      saveMixed("constellations", ["Ser"]);
      expect(loadMixed("messiers")).toEqual(["M31"]);
      expect(loadMixed("constellations")).toEqual(["Ser"]);
      expect(cleanMixed("constellations", ["SerCap", "M31", "Ori"])).toEqual(["Ori"]);
    });
  });
});
