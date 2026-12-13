import linesData from "../data/constellationLines.json";

/** [RA in degrees, Dec in degrees]. */
export type RaDec = [number, number];

// IAU boundary polygons and asterism lines, keyed by 3-letter code
// (d3-celestial data, RA in degrees).
export const CONSTELLATION_SHAPES = linesData as unknown as {
  lines: Record<string, RaDec[][]>;
  bounds: Record<string, RaDec[][]>;
};

/** Smallest signed RA difference b - a, in (-180, 180]. */
function dRa(a: number, b: number): number {
  let d = (b - a) % 360;
  if (d > 180) d -= 360;
  if (d <= -180) d += 360;
  return d;
}

/**
 * Densify one IAU boundary ring for drawing. IAU borders run along parallels
 * of declination and meridians of right ascension, so each edge is
 * interpolated linearly in RA/Dec (not along a great circle, which would bow
 * a long constant-Dec edge towards the pole: up to ~1° on Carina's
 * southern edges). Returns a closed list (first point repeated at the end).
 */
export function densifyBoundary(ring: RaDec[], stepDeg = 1): RaDec[] {
  const out: RaDec[] = [];
  for (let i = 0; i < ring.length; i++) {
    const [ra0, dec0] = ring[i];
    const [ra1, dec1] = ring[(i + 1) % ring.length];
    const dra = dRa(ra0, ra1);
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(dra), Math.abs(dec1 - dec0)) / stepDeg));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      out.push([ra0 + dra * t, dec0 + (dec1 - dec0) * t]);
    }
  }
  if (out.length) out.push([...out[0]] as RaDec);
  return out;
}

interface PreparedRing {
  ring: RaDec[];
  /** The ring winds once round the north celestial pole (Ursa Minor). */
  northPole: boolean;
  /** The ring winds once round the south celestial pole (Octans). */
  southPole: boolean;
  /** Declination range of the vertices (edges are linear, so of the ring too). */
  minDec: number;
  maxDec: number;
}

function prepareRing(ring: RaDec[]): PreparedRing {
  let wind = 0;
  for (let i = 0; i < ring.length; i++) wind += dRa(ring[i][0], ring[(i + 1) % ring.length][0]);
  const meanDec = ring.reduce((s, p) => s + p[1], 0) / ring.length;
  const decs = ring.map((p) => p[1]);
  return {
    ring,
    northPole: Math.abs(wind) > 180 && meanDec > 0,
    southPole: Math.abs(wind) > 180 && meanDec < 0,
    minDec: Math.min(...decs),
    maxDec: Math.max(...decs),
  };
}

/**
 * Point-in-polygon on the sphere: follow the meridian from the point up to
 * the north celestial pole and count boundary crossings (edges interpolated
 * linearly in RA/Dec, as drawn). Odd means inside, unless the polygon itself
 * holds the north pole, which flips the parity. Unlike a planar test on
 * unwrapped RA, this stays correct for rings that circle a pole.
 */
function ringContains(
  { ring, northPole, southPole, minDec, maxDec }: PreparedRing,
  raDeg: number,
  decDeg: number,
): boolean {
  // Quick answers above or below the ring: inside only for a polar cap.
  if (decDeg < minDec) return southPole;
  if (decDeg > maxDec) return northPole;
  let inside = northPole;
  for (let i = 0; i < ring.length; i++) {
    const [ra0, dec0] = ring[i];
    const [ra1, dec1] = ring[(i + 1) % ring.length];
    const d = dRa(ra0, ra1);
    if (d === 0) continue; // a meridian edge runs alongside the ray
    // Half-open RA interval so a shared vertex is counted exactly once.
    let f: number;
    if (d > 0) {
      const u = (((raDeg - ra0) % 360) + 360) % 360;
      if (u >= d) continue;
      f = u / d;
    } else {
      const v = (((ra0 - raDeg) % 360) + 360) % 360;
      if (v === 0 || v > -d) continue;
      f = v / -d;
    }
    if (dec0 + (dec1 - dec0) * f > decDeg) inside = !inside;
  }
  return inside;
}

let PREPARED: Map<string, PreparedRing[]> | null = null;
function prepared() {
  if (!PREPARED) {
    PREPARED = new Map(
      Object.entries(CONSTELLATION_SHAPES.bounds).map(([code, rings]) => [
        code,
        rings.map(prepareRing),
      ]),
    );
  }
  return PREPARED;
}

/** True when (raDeg, decDeg) lies inside the constellation's IAU boundary. */
export function insideConstellation(code: string, raDeg: number, decDeg: number): boolean {
  const rings = prepared().get(code);
  return !!rings?.some((r) => ringContains(r, raDeg, decDeg));
}

/** The constellation whose IAU boundary contains the point, or null. */
export function constellationAt(raDeg: number, decDeg: number): string | null {
  for (const [code, rings] of prepared()) {
    if (rings.some((r) => ringContains(r, raDeg, decDeg))) return code;
  }
  return null;
}
