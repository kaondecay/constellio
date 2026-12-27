import { useMemo } from "react";

import { skyFigure } from "@/lib/skyFigure";
import type { SkyPoint } from "@/lib/skyGym";

const SIZE = 100;

/** A small drawing of a constellation; `mark` puts a target ring at a sky position. */
export function Figure({
  codes,
  mark,
  label,
  className = "",
}: {
  codes: string[];
  mark?: SkyPoint;
  label: string;
  className?: string;
}) {
  const figure = useMemo(
    () => skyFigure(codes, SIZE, 10, mark),
    // The codes and position come fresh from the catalogue on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [codes.join(), mark?.ra, mark?.dec],
  );
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={label} className={className}>
      <g fill="none" stroke="var(--baby-blue)" strokeOpacity={0.6} strokeLinejoin="round">
        {figure.lines.map((points, i) => (
          <polyline key={i} points={points} />
        ))}
      </g>
      {figure.stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="white" fillOpacity={0.95} />
      ))}
      {figure.mark ? (
        <g fill="none" stroke="var(--gold)" strokeWidth={1.4}>
          <circle cx={figure.mark.x} cy={figure.mark.y} r={5} />
          <circle cx={figure.mark.x} cy={figure.mark.y} r={1.3} fill="var(--gold)" stroke="none" />
        </g>
      ) : null}
    </svg>
  );
}
