import data from "../data/constellations.json";

export type Star = [number, number, number, string, string]; // ra(h), dec(deg), mag, con, proper

export interface ConstellationData {
  stars: Star[];
  adjacency: Record<string, string[]>;
  names: Record<string, string>;
  centers: Record<string, { ra: number; dec: number; n: number }>;
}

export const CONSTELLIO: ConstellationData = data as unknown as ConstellationData;

export const CONSTELLATION_CODES = Object.keys(CONSTELLIO.names).sort();

/** Convert equatorial (ra in hours, dec in degrees) to unit-vector on a sphere. */
export function eqToVec(raHours: number, decDeg: number): [number, number, number] {
  const ra = (raHours * Math.PI) / 12;
  const dec = (decDeg * Math.PI) / 180;
  const cd = Math.cos(dec);
  // Right-handed: x forward at ra=0, dec=0. Y up = north pole.
  const x = cd * Math.cos(ra);
  const y = Math.sin(dec);
  const z = -cd * Math.sin(ra);
  return [x, y, z];
}

/** Angular distance in radians between two celestial coords. */
export function angularDistance(
  a: { ra: number; dec: number },
  b: { ra: number; dec: number },
): number {
  const [ax, ay, az] = eqToVec(a.ra, a.dec);
  const [bx, by, bz] = eqToVec(b.ra, b.dec);
  const dot = Math.max(-1, Math.min(1, ax * bx + ay * by + az * bz));
  return Math.acos(dot);
}

/** BFS shortest path between two constellations. Returns codes list or null. */
export function shortestPath(start: string, target: string): string[] | null {
  if (start === target) return [start];
  const adj = CONSTELLIO.adjacency;
  const seen = new Map<string, string | null>();
  seen.set(start, null);
  const q: string[] = [start];
  while (q.length) {
    const cur = q.shift()!;
    for (const n of adj[cur] ?? []) {
      if (seen.has(n)) continue;
      seen.set(n, cur);
      if (n === target) {
        const path = [n];
        let p: string | null | undefined = cur;
        while (p) {
          path.unshift(p);
          p = seen.get(p);
        }
        return path;
      }
      q.push(n);
    }
  }
  return null;
}

/** Shortest path restricted to a set of allowed nodes. */
export function shortestPathIn(
  start: string,
  target: string,
  allowed: Set<string>,
): string[] | null {
  if (!allowed.has(start) || !allowed.has(target)) return null;
  if (start === target) return [start];
  const adj = CONSTELLIO.adjacency;
  const seen = new Map<string, string | null>();
  seen.set(start, null);
  const q: string[] = [start];
  while (q.length) {
    const cur = q.shift()!;
    for (const n of adj[cur] ?? []) {
      if (!allowed.has(n) || seen.has(n)) continue;
      seen.set(n, cur);
      if (n === target) {
        const path = [n];
        let p: string | null | undefined = cur;
        while (p) {
          path.unshift(p);
          p = seen.get(p);
        }
        return path;
      }
      q.push(n);
    }
  }
  return null;
}

/** Constellations visible from a given minimum declination (deg).
 *  A constellation is included when its center's declination is >= minDec. */
export function constellationsAboveDec(minDec: number): Set<string> {
  const out = new Set<string>();
  for (const [code, c] of Object.entries(CONSTELLIO.centers)) {
    if (c.dec >= minDec) out.add(code);
  }
  return out;
}

/** Deterministic seed from date string YYYY-MM-DD (or any string). */
export function stringSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick a start/target pair with a decent path length using a seeded RNG. */
export function pickPuzzle(
  seed: number,
  allowed?: Set<string>,
  maxIntermediateSteps?: number,
  minIntermediateSteps?: number,
): {
  start: string;
  target: string;
  optimal: string[];
} {
  const rand = mulberry32(seed);
  const codes = Object.keys(CONSTELLIO.adjacency).filter(
    (c) => !allowed || allowed.has(c),
  );
  for (let tries = 0; tries < 400; tries++) {
    const a = codes[Math.floor(rand() * codes.length)];
    const b = codes[Math.floor(rand() * codes.length)];
    if (a === b) continue;
    const p = allowed ? shortestPathIn(a, b, allowed) : shortestPath(a, b);
    if (!p) continue;
    const intermediateSteps = Math.max(0, p.length - 2);
    if (
      p.length >= 4 &&
      (maxIntermediateSteps === undefined
        ? true
        : intermediateSteps <= maxIntermediateSteps) &&
      (minIntermediateSteps === undefined
        ? true
        : intermediateSteps >= minIntermediateSteps)
    ) {
      return { start: a, target: b, optimal: p };
    }
  }
  // Fallback: any valid pair.
  const a = codes[0];
  const b = codes[codes.length - 1];
  const p = allowed ? shortestPathIn(a, b, allowed) : shortestPath(a, b);
  return { start: a, target: b, optimal: p ?? [a, b] };
}

export function dailySeed(date: Date = new Date()): { seed: number; key: string } {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  const key = `${y}-${m}-${d}`;
  return { seed: stringSeed(`constellio-${key}`), key };
}

/** Find constellation whose center is closest to a click vector. */
export function nearestConstellation(vec: [number, number, number]): string {
  let best = "";
  let bestDot = -Infinity;
  const [x, y, z] = vec;
  for (const [code, c] of Object.entries(CONSTELLIO.centers)) {
    const [cx, cy, cz] = eqToVec(c.ra, c.dec);
    const dot = x * cx + y * cy + z * cz;
    if (dot > bestDot) {
      bestDot = dot;
      best = code;
    }
  }
  return best;
}

/** Fuzzy code lookup: match on 3-letter code (any case) or full name substring. */
export function resolveGuess(input: string): string | null {
  const q = input.trim().toLowerCase();
  if (!q) return null;
  // exact code
  for (const code of Object.keys(CONSTELLIO.names)) {
    if (code.toLowerCase() === q) return code;
  }
  // exact name
  for (const [code, name] of Object.entries(CONSTELLIO.names)) {
    if (name.toLowerCase() === q) return code;
  }
  // startsWith name
  const starts = Object.entries(CONSTELLIO.names).filter(([, n]) =>
    n.toLowerCase().startsWith(q),
  );
  if (starts.length === 1) return starts[0][0];
  // substring name
  const subs = Object.entries(CONSTELLIO.names).filter(([, n]) =>
    n.toLowerCase().includes(q),
  );
  if (subs.length === 1) return subs[0][0];
  return null;
}

export function suggestions(input: string, limit = 6): string[] {
  const q = input.trim().toLowerCase();
  if (!q) return [];
  const scored: Array<[string, number]> = [];
  for (const [code, name] of Object.entries(CONSTELLIO.names)) {
    const n = name.toLowerCase();
    if (n.startsWith(q)) scored.push([code, 0]);
    else if (n.includes(q)) scored.push([code, 1]);
    else if (code.toLowerCase().startsWith(q)) scored.push([code, 2]);
  }
  scored.sort((a, b) => a[1] - b[1] || CONSTELLIO.names[a[0]].localeCompare(CONSTELLIO.names[b[0]]));
  return scored.slice(0, limit).map(([c]) => c);
}