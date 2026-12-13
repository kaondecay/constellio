import { describe, expect, it } from "vitest";

import { CONSTELLIO, resolveGuess, shortestPath } from "./constellio";
import {
  CONSTELLATION_SHAPES,
  constellationAt,
  densifyBoundary,
  insideConstellation,
  type RaDec,
} from "./constellioGeometry";
import starsData from "../data/starsD3.json";

const STARS = starsData as unknown as Array<[number, number, number]>;

function sep([ra1, de1]: RaDec, [ra2, de2]: RaDec): number {
  const r = Math.PI / 180;
  const c =
    Math.sin(de1 * r) * Math.sin(de2 * r) +
    Math.cos(de1 * r) * Math.cos(de2 * r) * Math.cos((ra1 - ra2) * r);
  return Math.acos(Math.max(-1, Math.min(1, c))) / r;
}

const CARINA_NEIGHBOURS = ["Cen", "Cha", "Mus", "Pic", "Pup", "Vel", "Vol"];

describe("Carina (Car)", () => {
  it("has a name, a centre and a boundary", () => {
    expect(CONSTELLIO.names.Car).toBe("Carina");
    expect(resolveGuess("carina")).toBe("Car");
    expect(resolveGuess("CAR")).toBe("Car");
    const c = CONSTELLIO.centers.Car;
    expect(insideConstellation("Car", c.ra * 15, c.dec)).toBe(true);
    expect(CONSTELLATION_SHAPES.bounds.Car).toHaveLength(1);
  });

  it("borders exactly Vela, Puppis, Pictor, Volans, Chamaeleon, Musca and Centaurus", () => {
    expect([...CONSTELLIO.adjacency.Car].sort()).toEqual(CARINA_NEIGHBOURS);
    for (const n of CARINA_NEIGHBOURS) expect(CONSTELLIO.adjacency[n]).toContain("Car");
    expect(shortestPath("Car", "Vel")).toEqual(["Car", "Vel"]);
  });

  it("boundary geometry touches exactly the listed neighbours", () => {
    // Step just outside every densified boundary edge and ask which
    // constellation owns that point.
    const ring = densifyBoundary(CONSTELLATION_SHAPES.bounds.Car[0], 0.5);
    const touched = new Set<string>();
    for (let i = 0; i < ring.length - 1; i++) {
      const [ra0, de0] = ring[i];
      const [ra1, de1] = ring[i + 1];
      const mid: RaDec = [(ra0 + ra1) / 2, (de0 + de1) / 2];
      const len = Math.hypot((ra1 - ra0) * Math.cos((mid[1] * Math.PI) / 180), de1 - de0);
      if (len < 1e-6) continue;
      // Unit normal in (RA·cosδ, Dec) space; probe on both sides.
      const nx = -(de1 - de0) / len;
      const ny = ((ra1 - ra0) * Math.cos((mid[1] * Math.PI) / 180)) / len;
      for (const s of [0.05, -0.05]) {
        const p: RaDec = [mid[0] + (s * nx) / Math.cos((mid[1] * Math.PI) / 180), mid[1] + s * ny];
        const code = constellationAt(p[0], p[1]);
        if (code && code !== "Car") touched.add(code);
      }
    }
    expect([...touched].sort()).toEqual(CARINA_NEIGHBOURS);
  });

  it("boundary edges follow parallels, not great circles", () => {
    // The southern edge at Dec ≈ −75.6° spans ~35° of RA; every densified
    // point must stay on that parallel.
    const ring = densifyBoundary(CONSTELLATION_SHAPES.bounds.Car[0], 1);
    const south = ring.filter(([ra]) => ra > 136 && ra < 169);
    const decs = south.filter(([, d]) => d < -70).map(([, d]) => d);
    expect(decs.length).toBeGreaterThan(20);
    for (const d of decs) expect(d).toBeGreaterThan(-75.7);
  });

  it("star figure vertices sit on catalogue stars, with no stray long jumps", () => {
    const strokes = CONSTELLATION_SHAPES.lines.Car;
    expect(strokes.length).toBeGreaterThan(0);
    for (const stroke of strokes) {
      for (let i = 0; i < stroke.length; i++) {
        const v = stroke[i];
        const nearest = Math.min(...STARS.map((s) => sep([s[0], s[1]], v)));
        expect(nearest).toBeLessThan(0.01);
        // Longest real segment is Canopus–Miaplacidus (25.6°).
        if (i > 0) expect(sep(stroke[i - 1], v)).toBeLessThan(26);
      }
    }
    // Canopus, Miaplacidus, Avior and Aspidiske are part of the figure.
    const flat = strokes.flat().map(([r, d]) => `${r},${d}`);
    for (const s of [
      "95.988,-52.6957",
      "138.2999,-69.7172",
      "125.6285,-59.5095",
      "139.2725,-59.2752",
    ]) {
      expect(flat).toContain(s);
    }
  });

  it("is what the globe hit-test returns inside its boundary", () => {
    expect(constellationAt(130, -63)).toBe("Car"); // middle of the keel
    expect(constellationAt(96, -52.7)).toBe("Car"); // Canopus
    expect(constellationAt(138.3, -69.7)).toBe("Car"); // Miaplacidus
  });
});

describe("IAU boundary coverage", () => {
  // Southern sky only: the northern data still has known faults (a placeholder
  // SerCap box, and Cam/UMi overlapping near the pole).
  it("assigns every southern sky point (Dec ≤ −30°) to exactly one constellation", () => {
    const codes = Object.keys(CONSTELLATION_SHAPES.bounds);
    const bad: string[] = [];
    for (let dec = -89.3; dec <= -30; dec += 1.7) {
      for (let ra = 0.37; ra < 360; ra += 1.9) {
        const hits = codes.filter((c) => insideConstellation(c, ra, dec));
        if (hits.length !== 1) bad.push(`${ra.toFixed(2)},${dec.toFixed(2)}:${hits.join("/")}`);
      }
    }
    expect(bad).toEqual([]);
  });
});
