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
  pts: RaDec[]; // RA unwrapped to be continuous
  lo: number;
  hi: number;
}

function prepareRing(ring: RaDec[]): PreparedRing {
  const pts: RaDec[] = [];
  let ra = ring[0][0];
  pts.push([ra, ring[0][1]]);
  for (let i = 1; i < ring.length; i++) {
    ra += dRa(ring[i - 1][0], ring[i][0]);
    pts.push([ra, ring[i][1]]);
  }
  // Closing edge back to the first vertex.
  const closeRa = ra + dRa(ring[ring.length - 1][0], ring[0][0]);
  const wind = closeRa - ring[0][0];
  if (Math.abs(wind) > 180) {
    // The ring winds once around a celestial pole (Octans, Ursa Minor):
    // close it through that pole so the planar test works.
    const meanDec = ring.reduce((s, p) => s + p[1], 0) / ring.length;
    const pole = meanDec >= 0 ? 90 : -90;
    pts.push([closeRa, pole], [ring[0][0], pole]);
  }
  let lo = Infinity;
  let hi = -Infinity;
  for (const [r] of pts) {
    lo = Math.min(lo, r);
    hi = Math.max(hi, r);
  }
  return { pts, lo, hi };
}

function inPlanar(pts: RaDec[], x: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

let PREPARED: Array<[string, PreparedRing[]]> | null = null;
function prepared() {
  if (!PREPARED) {
    PREPARED = Object.entries(CONSTELLATION_SHAPES.bounds).map(([code, rings]) => [
      code,
      rings.map(prepareRing),
    ]);
  }
  return PREPARED;
}

/** True when (raDeg, decDeg) lies inside the constellation's IAU boundary. */
export function insideConstellation(code: string, raDeg: number, decDeg: number): boolean {
  const entry = prepared().find(([c]) => c === code);
  if (!entry) return false;
  return entry[1].some((r) => ringContains(r, raDeg, decDeg));
}

function ringContains(r: PreparedRing, raDeg: number, decDeg: number): boolean {
  for (let k = -2; k <= 2; k++) {
    const x = raDeg + 360 * k;
    if (x < r.lo || x > r.hi) continue;
    if (inPlanar(r.pts, x, decDeg)) return true;
  }
  return false;
}

/** The constellation whose IAU boundary contains the point, or null. */
export function constellationAt(raDeg: number, decDeg: number): string | null {
  for (const [code, rings] of prepared()) {
    if (rings.some((r) => ringContains(r, raDeg, decDeg))) return code;
  }
  return null;
}
