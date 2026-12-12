/**
 * Constellio's emblem: three geometric sparkles joined by a hairline, like a
 * small constellation. Pure SVG, so it stays crisp at any size; colour comes
 * from `currentColor`.
 */
const STARS = [
  { x: 10, y: 21, r: 8 },
  { x: 22.5, y: 8.5, r: 5.5 },
  { x: 26, y: 24, r: 3.6 },
];

function sparkle({ x, y, r }: (typeof STARS)[number]) {
  // Four-point star with concave sides.
  const k = r * 0.16;
  return `M${x} ${y - r} Q${x + k} ${y - k} ${x + r} ${y} Q${x + k} ${y + k} ${x} ${y + r} Q${x - k} ${y + k} ${x - r} ${y} Q${x - k} ${y - k} ${x} ${y - r}Z`;
}

export function ConstellioMark({
  className = "",
  lines = true,
}: {
  className?: string;
  /** Draw the constellation lines between the stars. */
  lines?: boolean;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      {lines ? (
        <polyline
          points={STARS.map((s) => `${s.x},${s.y}`).join(" ")}
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={0.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {STARS.map((s) => (
        <path key={`${s.x}-${s.y}`} d={sparkle(s)} fill="currentColor" />
      ))}
    </svg>
  );
}
