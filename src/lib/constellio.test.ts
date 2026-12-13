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

/**
 * Step just outside every densified boundary edge of a constellation and
 * collect which other constellations own those points.
 */
function touchedByBoundary(code: string): string[] {
  const touched = new Set<string>();
  for (const raw of CONSTELLATION_SHAPES.bounds[code]) {
    const ring = densifyBoundary(raw, 0.5);
    for (let i = 0; i < ring.length - 1; i++) {
      const [ra0, de0] = ring[i];
      const [ra1, de1] = ring[i + 1];
      const mid: RaDec = [(ra0 + ra1) / 2, (de0 + de1) / 2];
      const cos = Math.cos((mid[1] * Math.PI) / 180);
      const len = Math.hypot((ra1 - ra0) * cos, de1 - de0);
      if (len < 1e-6) continue;
      // Unit normal in (RA·cosδ, Dec) space; probe on both sides.
      const nx = -(de1 - de0) / len;
      const ny = ((ra1 - ra0) * cos) / len;
      for (const s of [0.05, -0.05]) {
        const owner = constellationAt(mid[0] + (s * nx) / cos, mid[1] + s * ny);
        if (owner && owner !== code) touched.add(owner);
      }
    }
  }
  return [...touched].sort();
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
    expect(touchedByBoundary("Car")).toEqual(CARINA_NEIGHBOURS);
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

describe("Serpens (split into Caput and Cauda)", () => {
  const CAPUT_NEIGHBOURS = ["Boo", "CrB", "Her", "Lib", "Oph", "Vir"];
  const CAUDA_NEIGHBOURS = ["Aql", "Oph", "Sct", "Sgr"];

  it("keeps both halves as separate, correctly named game nodes", () => {
    expect(CONSTELLIO.names.SerCap).toBe("Serpens Caput");
    expect(CONSTELLIO.names.Ser).toBe("Serpens Cauda");
    expect([...CONSTELLIO.adjacency.SerCap].sort()).toEqual(CAPUT_NEIGHBOURS);
    expect([...CONSTELLIO.adjacency.Ser].sort()).toEqual(CAUDA_NEIGHBOURS);
    for (const n of CAPUT_NEIGHBOURS) expect(CONSTELLIO.adjacency[n]).toContain("SerCap");
  });

  it("Caput has its IAU polygon, not a placeholder box", () => {
    const ring = CONSTELLATION_SHAPES.bounds.SerCap[0];
    expect(ring.length).toBeGreaterThan(4);
    const ras = ring.map(([ra]) => (ra + 360) % 360);
    const decs = ring.map(([, dec]) => dec);
    // RA 15h10m–16h23m, Dec −3.7° to +25.7°.
    expect(Math.min(...ras)).toBeCloseTo(227.6, 1);
    expect(Math.max(...ras)).toBeCloseTo(245.6, 1);
    expect(Math.min(...decs)).toBeCloseTo(-3.72, 1);
    expect(Math.max(...decs)).toBeCloseTo(25.66, 1);
    const c = CONSTELLIO.centers.SerCap;
    expect(constellationAt(c.ra * 15, c.dec)).toBe("SerCap");
    expect(constellationAt(236.07, 6.43)).toBe("SerCap"); // Unukalhai, α Ser
  });

  it("each half's border touches exactly its game neighbours", () => {
    expect(touchedByBoundary("SerCap")).toEqual(CAPUT_NEIGHBOURS);
    expect(touchedByBoundary("Ser")).toEqual(CAUDA_NEIGHBOURS);
  });
});

describe("Camelopardalis / Ursa Minor near the pole", () => {
  it("gives the RA 13–14h notch to Camelopardalis and the cap to Ursa Minor", () => {
    expect(constellationAt(205, 80)).toBe("Cam");
    expect(constellationAt(212, 84)).toBe("Cam");
    expect(constellationAt(205, 87)).toBe("UMi");
    expect(constellationAt(200, 72)).toBe("UMi");
    expect(constellationAt(0, 89.9)).toBe("UMi"); // Polaris' neighbourhood
    expect(constellationAt(0, -89.9)).toBe("Oct");
  });
});

describe("IAU boundary coverage", () => {
  it("assigns every point of the celestial sphere to exactly one constellation", () => {
    const codes = Object.keys(CONSTELLATION_SHAPES.bounds);
    // Grid spacing that never lands exactly on an IAU vertex or border.
    const owners = new Map<string, number>();
    for (let dec = -89.7; dec < 90; dec += 0.9) {
      for (let ra = 0.13; ra < 360; ra += 1.1) {
        const hits = codes.filter((c) => insideConstellation(c, ra, dec));
        if (hits.length === 1) continue;
        const key = hits.length ? hits.join("/") : "(none)";
        owners.set(key, (owners.get(key) ?? 0) + 1);
      }
    }
    expect(Object.fromEntries(owners)).toEqual({});
  }, 30_000);
});
