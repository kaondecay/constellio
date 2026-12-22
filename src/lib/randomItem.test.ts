import { describe, expect, it } from "vitest";
import { randomItem } from "./randomItem";

describe("randomItem", () => {
  it("returns undefined for an empty list", () => {
    expect(randomItem([], () => 0.5)).toBeUndefined();
  });

  it("returns the only item of a one-item list, whatever random() gives", () => {
    for (const r of [0, 0.5, 0.999999, 1]) expect(randomItem(["a"], () => r)).toBe("a");
  });

  it("maps random() evenly onto the list", () => {
    const items = ["a", "b", "c", "d"];
    expect(randomItem(items, () => 0)).toBe("a");
    expect(randomItem(items, () => 0.249)).toBe("a");
    expect(randomItem(items, () => 0.25)).toBe("b");
    expect(randomItem(items, () => 0.75)).toBe("d");
    expect(randomItem(items, () => 0.999999)).toBe("d");
  });

  it("never indexes past the end, even if random() returns 1", () => {
    expect(randomItem(["a", "b", "c"], () => 1)).toBe("c");
  });

  it("reaches every item with Math.random", () => {
    const items = [1, 2, 3, 4, 5];
    const seen = new Set<number>();
    for (let k = 0; k < 500; k++) seen.add(randomItem(items)!);
    expect([...seen].sort()).toEqual(items);
  });
});
