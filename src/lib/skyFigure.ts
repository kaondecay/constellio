/**
 * Flat drawings of the sky for Sky Gym's art and result cards, from the same
 * star and figure data as the globe.
 */
import starsData from "@/data/starsD3.json";
import { CONSTELLATION_SHAPES, type RaDec } from "@/lib/constellioGeometry";
import type { SkyPoint } from "@/lib/skyGym";

/** [ra, dec, magnitude], in degrees. */
export const SKY_STARS = starsData as unknown as [number, number, number][];

const RAD = Math.PI / 180;
const r1 = (n: number) => Math.round(n * 10) / 10;

/**
 * Stereographic projection as seen from Earth: north up, east to the left,
 * y pointing down. One radian near the centre is one unit.
 */
export function stereographic(centre: SkyPoint) {
  const s0 = Math.sin(centre.dec * RAD);
  const c0 = Math.cos(centre.dec * RAD);
  return (ra: number, dec: number) => {
    const s = Math.sin(dec * RAD);
    const c = Math.cos(dec * RAD);
    const d = (ra - centre.ra) * RAD;
    const k = 2 / (1 + s0 * s + c0 * c * Math.cos(d));
    return { x: -k * c * Math.sin(d), y: -k * (c0 * s - s0 * c * Math.cos(d)) };
  };
}

/** The middle of a set of sky points: the direction of their mean vector. */
export function middle(points: RaDec[]): SkyPoint {
  let x = 0;
  let y = 0;
  let z = 0;
  for (const [ra, dec] of points) {
    x += Math.cos(dec * RAD) * Math.cos(ra * RAD);
    y += Math.cos(dec * RAD) * Math.sin(ra * RAD);
    z += Math.sin(dec * RAD);
  }
  return { ra: Math.atan2(y, x) / RAD, dec: Math.atan2(z, Math.hypot(x, y)) / RAD };
}

/** Magnitude of the catalogue star at a figure's vertex, or a faint default. */
function magnitudeAt([ra, dec]: RaDec): number {
  let best = 1;
  let mag = 5;
  for (const [sra, sdec, smag] of SKY_STARS) {
    if (Math.abs(sdec - dec) > best) continue;
    const dra = Math.abs(((sra - ra + 540) % 360) - 180) * Math.cos(dec * RAD);
    const d = Math.hypot(dra, sdec - dec);
    if (d < best) {
      best = d;
      mag = smag;
    }
  }
  return mag;
}

/** The stars of a figure: the distinct vertices of its lines. */
export function figureVertices(codes: readonly string[]): RaDec[] {
  const points = codes.flatMap((code) => CONSTELLATION_SHAPES.lines[code] ?? []).flat();
  return [...new Map(points.map((p) => [p.join(), p])).values()];
}

export type SkyFigure = {
  /** SVG `points` strings. */
  lines: string[];
  stars: { x: number; y: number; r: number }[];
  /** Where `mark` falls, when one was asked for. */
  mark: { x: number; y: number } | null;
};

/**
 * The star figure of one constellation (`codes`: its data regions, two for
 * Serpens), scaled to fit a square of side `size` with `pad` around it. `mark`
 * is an extra sky position to keep in view, such as a Messier object.
 */
export function skyFigure(
  codes: readonly string[],
  size: number,
  pad: number,
  mark?: SkyPoint,
): SkyFigure {
  const strokes = codes.flatMap((code) => CONSTELLATION_SHAPES.lines[code] ?? []);
  const vertices = figureVertices(codes);
  const all: RaDec[] = mark ? [...vertices, [mark.ra, mark.dec]] : vertices;
  const project = stereographic(middle(all));
  const flat = all.map(([ra, dec]) => project(ra, dec));
  const xs = flat.map((p) => p.x);
  const ys = flat.map((p) => p.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  // At least 4° across, so a two-star figure isn't blown up.
  const scale = (size - 2 * pad) / Math.max(x1 - x0, y1 - y0, 4 * RAD);
  const place = (ra: number, dec: number) => {
    const p = project(ra, dec);
    return {
      x: r1(size / 2 + (p.x - (x0 + x1) / 2) * scale),
      y: r1(size / 2 + (p.y - (y0 + y1) / 2) * scale),
    };
  };
  return {
    lines: strokes.map((stroke) =>
      stroke
        .map(([ra, dec]) => place(ra, dec))
        .map((p) => `${p.x},${p.y}`)
        .join(" "),
    ),
    stars: vertices.map((v) => ({
      ...place(...v),
      r: r1(Math.min(2.8, Math.max(0.9, 3 - magnitudeAt(v) * 0.42))),
    })),
    mark: mark ? place(mark.ra, mark.dec) : null,
  };
}
