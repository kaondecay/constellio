import { memo, useMemo } from "react";

import { PREVIEW_SIZE, skyPreview } from "@/components/daily/previewShapes";
import type { ArchivedGame } from "@/lib/dailyArchive";

/** Stars as one path of round caps per size, instead of a node per star. */
function starPaths(stars: { x: number; y: number; r: number }[]) {
  const bySize = new Map<number, string>();
  for (const s of stars) bySize.set(s.r, `${bySize.get(s.r) ?? ""}M${s.x} ${s.y}h0`);
  return [...bySize];
}

/**
 * The sky map of an archived game in a calendar cell. It is decorative: the
 * button around it says the same in text.
 */
export const SkyPreview = memo(function SkyPreview({
  game,
  className = "",
}: {
  game: ArchivedGame;
  className?: string;
}) {
  const p = useMemo(() => skyPreview(game), [game]);
  return (
    <svg
      viewBox={`0 0 ${PREVIEW_SIZE} ${PREVIEW_SIZE}`}
      aria-hidden="true"
      data-sky-preview={game.puzzle}
      className={`block overflow-hidden ${className}`}
    >
      <g fill="none" stroke="white" strokeLinecap="round" strokeOpacity={0.55}>
        {starPaths(p.stars).map(([r, d]) => (
          <path key={r} d={d} strokeWidth={r * 2} />
        ))}
      </g>
      <g fill="none" stroke="white" strokeOpacity={0.2} strokeWidth={0.72}>
        {p.context.map((points, i) => (
          <polyline key={i} points={points} />
        ))}
      </g>
      <g fill="none" strokeOpacity={0.9} strokeWidth={1.8} strokeLinejoin="round">
        {p.figures.map((f, i) => (
          <polyline key={i} points={f.points} stroke={f.color} />
        ))}
      </g>
      {p.trail ? (
        <polyline
          points={p.trail}
          fill="none"
          stroke="#ffffff"
          strokeOpacity={0.45}
          strokeWidth={1.17}
          strokeLinejoin="round"
        />
      ) : null}
      {p.dots.map((d, i) => (
        <g key={i}>
          <circle cx={d.x} cy={d.y} r={d.r} fill={d.color} />
          {d.ring ? (
            <circle
              cx={d.x}
              cy={d.y}
              r={d.r * 2.1}
              fill="none"
              stroke={d.color}
              strokeWidth={1.17}
            />
          ) : null}
        </g>
      ))}
    </svg>
  );
});
