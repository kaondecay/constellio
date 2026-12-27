/**
 * Places short labels around crowded point markers (Messier objects in the
 * Virgo Cluster sit a few pixels apart) so that no two labels overlap. All
 * sizes are in pixels, y pointing down.
 */
export type LabelSpot = {
  x: number;
  y: number;
  /** Radius to keep clear around the marker. */
  r: number;
  /** Size of its label; no label when left out. */
  label?: { w: number; h: number };
};

/** Centre of the label relative to its marker; `leader` when it sits too far off to read without a line. */
export type LabelOffset = { dx: number; dy: number; leader: boolean } | null;

const ANGLES = 16;
const RINGS = [4, 14, 26, 40, 56, 74];

/** Labels are placed in the order given, so put the most important marker first. */
export function placeLabels(spots: readonly LabelSpot[]): LabelOffset[] {
  const cx = spots.reduce((s, p) => s + p.x, 0) / (spots.length || 1);
  const cy = spots.reduce((s, p) => s + p.y, 0) / (spots.length || 1);
  const placed: { x: number; y: number; w: number; h: number }[] = [];
  return spots.map((spot) => {
    if (!spot.label) return null;
    const { w, h } = spot.label;
    // Outwards from the middle of the crowd; straight up for a lone marker.
    const away = Math.hypot(spot.x - cx, spot.y - cy);
    const out = away > 0.5 ? Math.atan2(spot.y - cy, spot.x - cx) : -Math.PI / 2;
    let best: { dx: number; dy: number; leader: boolean; cost: number } | null = null;
    for (const [ring, gap] of RINGS.entries()) {
      for (let i = 0; i < ANGLES; i++) {
        const turn = (Math.ceil(i / 2) * (i % 2 ? 1 : -1) * 2 * Math.PI) / ANGLES;
        const [ux, uy] = [Math.cos(out + turn), Math.sin(out + turn)];
        // Far enough along this direction for the label box to clear the marker.
        const reach =
          spot.r +
          gap +
          Math.min(
            w / 2 / Math.max(1e-6, Math.abs(ux)),
            h / 2 / Math.max(1e-6, Math.abs(uy)),
          );
        const [dx, dy] = [ux * reach, uy * reach];
        const box = { x: spot.x + dx, y: spot.y + dy, w, h };
        const labels = placed.filter(
          (p) => Math.abs(p.x - box.x) < (p.w + w) / 2 && Math.abs(p.y - box.y) < (p.h + h) / 2,
        ).length;
        const marks = spots.filter(
          (p) =>
            p !== spot &&
            Math.abs(p.x - box.x) < w / 2 + p.r &&
            Math.abs(p.y - box.y) < h / 2 + p.r,
        ).length;
        const cost = labels * 1000 + marks * 60 + ring * 9 + i;
        if (!best || cost < best.cost) best = { dx, dy, leader: ring > 0, cost };
      }
    }
    const { dx, dy, leader } = best!;
    placed.push({ x: spot.x + dx, y: spot.y + dy, w, h });
    return { dx, dy, leader };
  });
}
