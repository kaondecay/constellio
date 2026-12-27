import { useEffect, useState } from "react";

import { mono } from "@/components/quiz/styles";

const C = 100;
const R = 78;
const LENGTH = 2 * Math.PI * R;
const RAYS = Array.from({ length: 36 }, (_, i) => {
  const a = (i * Math.PI) / 18;
  const [r0, r1] = i % 3 === 0 ? [88, 99] : [88, 93];
  const at = (r: number) =>
    `${(C + Math.sin(a) * r).toFixed(1)},${(C - Math.cos(a) * r).toFixed(1)}`;
  return `M${at(r0)} L${at(r1)}`;
});

/**
 * The round as a ring, clockwise from the top: right answers, then wrong ones,
 * then those left unanswered. A perfect round turns gold and gets rays.
 */
export function ScoreRing({
  score,
  wrong,
  unanswered,
  percent,
  label,
}: {
  score: number;
  wrong: number;
  unanswered: number;
  percent: number;
  label: string;
}) {
  const total = score + wrong + unanswered;
  const perfect = total > 0 && score === total;
  // Drawn empty first, so the ring sweeps in; reduced motion skips the sweep.
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const arcs = [
    { n: score, color: perfect ? "var(--gold)" : "#86efac", opacity: 1 },
    { n: wrong, color: "#fca5a5", opacity: 0.55 },
    { n: unanswered, color: "white", opacity: 0.22 },
  ];
  let from = 0;
  const parts = arcs
    .filter((a) => a.n > 0)
    .map((a) => {
      const part = { ...a, start: from / total, share: a.n / total };
      from += a.n;
      return part;
    });
  const gap = parts.length > 1 ? 4 : 0;

  return (
    <div role="img" aria-label={label} className="relative mx-auto size-48 shrink-0 md:size-52">
      <svg viewBox="0 0 200 200" aria-hidden="true" className="size-full overflow-visible">
        <circle cx={C} cy={C} r={R} fill="none" stroke="white" strokeOpacity={0.07} strokeWidth={9} />
        {parts.map((p) => {
          const length = drawn ? Math.max(1, p.share * LENGTH - gap) : 0;
          return (
            <circle
              key={p.color}
              cx={C}
              cy={C}
              r={R}
              fill="none"
              stroke={p.color}
              strokeOpacity={p.opacity}
              strokeWidth={9}
              strokeDasharray={`${length} ${LENGTH}`}
              transform={`rotate(${p.start * 360 - 90} ${C} ${C})`}
              className="transition-[stroke-dasharray] duration-1000 ease-out motion-reduce:transition-none"
            />
          );
        })}
        {perfect ? (
          <g
            stroke="var(--gold)"
            strokeLinecap="round"
            className={`transition-opacity delay-700 duration-700 motion-reduce:transition-none ${
              drawn ? "opacity-90" : "opacity-0"
            }`}
          >
            {RAYS.map((d, i) => (
              <path key={i} d={d} strokeWidth={i % 3 === 0 ? 1.8 : 1} />
            ))}
          </g>
        ) : null}
      </svg>
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center gap-1.5"
      >
        <p className={`${mono} leading-none tracking-tight tabular-nums`}>
          <span className="text-4xl text-foreground">{score}</span>
          <span className="text-xl text-muted-foreground"> / {total}</span>
        </p>
        <p
          className={`${mono} text-base tabular-nums ${perfect ? "text-primary" : "text-[#86efac]"}`}
        >
          {percent}%
        </p>
      </div>
    </div>
  );
}
