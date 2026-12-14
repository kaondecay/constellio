/**
 * Constellio's emblem: a three-star asterism, all in the site's gold. A
 * four-point star and two smaller nodes, joined by two hairline segments that
 * stop short of each node, so nothing overlaps. Drawn on a 32-unit grid for
 * crisp 20–24 px use. Every part takes `currentColor` (callers pass
 * `text-primary`), so the `mark-glow` drop shadow wraps the whole mark.
 */
type Node = { x: number; y: number; r: number };

const PRIMARY: Node = { x: 10, y: 21.5, r: 7 };
const UPPER: Node = { x: 22, y: 9, r: 2.3 };
const RIGHT: Node = { x: 26.5, y: 21, r: 1.9 };

/** Gap left between a segment's end and the node it points at. */
const GAP = 1.6;

function segment(a: Node, b: Node, aClear: number, bClear: number) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  return {
    x1: (a.x + ux * aClear).toFixed(2),
    y1: (a.y + uy * aClear).toFixed(2),
    x2: (b.x - ux * bClear).toFixed(2),
    y2: (b.y - uy * bClear).toFixed(2),
  };
}

/** Four-point star with gently concave sides. */
function fourPoint({ x, y, r }: Node) {
  const k = r * 0.2;
  return `M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z`;
}

// The star's arms are thin, so a segment may start close to its centre.
const LINES = [segment(PRIMARY, UPPER, 3.2, UPPER.r + GAP), segment(UPPER, RIGHT, UPPER.r + GAP, RIGHT.r + GAP)];

export function CelestialMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      {LINES.map((l) => (
        <line
          key={`${l.x1}-${l.y1}`}
          {...l}
          stroke="currentColor"
          strokeOpacity={0.55}
          strokeWidth={1.1}
          strokeLinecap="round"
        />
      ))}
      <circle cx={UPPER.x} cy={UPPER.y} r={UPPER.r} fill="currentColor" />
      <circle cx={RIGHT.x} cy={RIGHT.y} r={RIGHT.r} fill="currentColor" />
      <path d={fourPoint(PRIMARY)} fill="currentColor" />
    </svg>
  );
}
