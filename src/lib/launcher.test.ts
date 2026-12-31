import { describe, expect, it } from "vitest";

import { SKY_GYM_TIERS, tierAdds, type SkyGymMode } from "@/data/skyGymTiers";
import { figureVertices } from "@/lib/skyFigure";
import { SKY_GYM_CATALOGS } from "@/lib/skyGymCatalog";

import {
  countdownSeconds,
  formatPace,
  MIN_PREVIEW_STARS,
  previewPick,
  secondsEach,
  share,
  slices,
  stepNumber,
} from "./launcher";

describe("share", () => {
  it("is the covered fraction, held to 0–1", () => {
    expect(share(10, 40)).toBe(0.25);
    expect(share(50, 40)).toBe(1);
    expect(share(0, 40)).toBe(0);
  });
  it("is 0 for an empty pool", () => {
    expect(share(0, 0)).toBe(0);
    expect(share(5, 0)).toBe(0);
  });
});

describe("countdownSeconds", () => {
  it("has no countdown when untimed", () => {
    expect(countdownSeconds(0)).toBeNull();
  });
  it("runs a preset or a custom number of minutes", () => {
    expect([5, 10, 15, 7, 1, 60].map(countdownSeconds)).toEqual([300, 600, 900, 420, 60, 3600]);
  });
});

describe("pace", () => {
  it("divides the whole timer among the questions", () => {
    expect(secondsEach(10, 10)).toBe(60);
    expect(secondsEach(5, 20)).toBe(15);
  });
  it("has no pace without a timer or without questions", () => {
    expect(secondsEach(0, 10)).toBeNull();
    expect(secondsEach(10, 0)).toBeNull();
  });
  it("switches to minutes at 100 seconds", () => {
    expect(formatPace(60)).toBe("60 s");
    expect(formatPace(99.4)).toBe("99 s");
    expect(formatPace(100)).toBe("1:40 min");
    expect(formatPace(3600)).toBe("60:00 min");
    expect(formatPace(0.2)).toBe("1 s");
  });
});

describe("slices", () => {
  it("lays the counts end to end and leaves empty ones out", () => {
    expect(
      slices([
        ["a", 1],
        ["b", 0],
        ["c", 3],
      ]),
    ).toEqual([
      { key: "a", n: 1, start: 0, share: 0.25 },
      { key: "c", n: 3, start: 0.25, share: 0.75 },
    ]);
  });
  it("is empty when nothing matches", () => {
    expect(slices([["a", 0]])).toEqual([]);
  });
});

describe("stepNumber", () => {
  const range = { min: 1, max: 14, fallback: 10 };
  it("steps and stops at the ends", () => {
    expect(stepNumber("10", 1, range)).toBe(11);
    expect(stepNumber("14", 1, range)).toBe(14);
    expect(stepNumber("1", -1, range)).toBe(1);
    expect(stepNumber("500", -1, range)).toBe(14);
  });
  it("starts at the fallback when the text is no number", () => {
    expect(stepNumber("", 1, range)).toBe(10);
    expect(stepNumber("", -1, range)).toBe(10);
  });
});

describe("previewPick", () => {
  const stars = (mode: SkyGymMode) => (id: string) =>
    figureVertices(SKY_GYM_CATALOGS[mode].figures(id)).length;
  /** What Mixed holds after ticking one tier: its items in catalogue order. */
  const mixedTier = (mode: SkyGymMode, tier: (typeof SKY_GYM_TIERS)[number]) =>
    SKY_GYM_CATALOGS[mode].all.filter((id) => tierAdds(mode, tier).includes(id));

  it("draws Centaurus, not two-star Antlia, for Mixed Hard", () => {
    const hard = mixedTier("constellations", 4);
    expect(hard[0]).toBe("Ant");
    expect(stars("constellations")("Ant")).toBe(2);
    expect(previewPick(hard, stars("constellations"))).toBe("Cen");
  });

  it.each(["constellations", "messiers"] as const)("never draws a bare figure (%s)", (mode) => {
    for (const tier of SKY_GYM_TIERS) {
      const id = previewPick(mixedTier(mode, tier), stars(mode))!;
      expect(stars(mode)(id)).toBeGreaterThanOrEqual(MIN_PREVIEW_STARS);
    }
  });

  it("keeps the first checked item when it already reads well", () => {
    expect(previewPick(mixedTier("constellations", 1), stars("constellations"))).toBe("Aql");
  });

  it("draws what there is when everything checked is small, and nothing when empty", () => {
    expect(previewPick(["Ant", "For"], stars("constellations"))).toBe("Ant");
    expect(previewPick([], stars("constellations"))).toBeUndefined();
  });
});
