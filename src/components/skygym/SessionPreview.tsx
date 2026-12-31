import { useMemo } from "react";

import { AnswerGlyph } from "@/components/launcher/glyphs";
import type { SkyGymDifficulty, SkyGymMode, SkyGymTier } from "@/data/skyGymTiers";
import { previewPick } from "@/lib/launcher";
import { figureVertices, skyFigure } from "@/lib/skyFigure";
import { SKY_GYM_CATALOGS } from "@/lib/skyGymCatalog";

const SIZE = 100;

/** The item drawn for each tier: one of those it introduces, with a figure that reads small. */
const SAMPLE: Record<SkyGymMode, Record<SkyGymTier, string>> = {
  constellations: { 1: "Ori", 2: "Her", 3: "Lep", 4: "Cen", 5: "Dor" },
  messiers: { 1: "M42", 2: "M4", 3: "M5", 4: "M95", 5: "M87" },
};

/**
 * What a question will look like with these settings: a real figure from the
 * chosen pool under the target marker, with or without its lines, and how the
 * answer is given. Decorative; the tags under it say the same.
 */
export function SessionPreview({
  mode,
  tier,
  mixed,
  lines,
  choices,
}: {
  mode: SkyGymMode;
  tier: SkyGymDifficulty;
  /** The items checked for Mixed: one of them is drawn. */
  mixed: string[];
  lines: boolean;
  choices: boolean;
}) {
  const sample = useMemo(() => {
    if (tier !== "mixed") return SAMPLE[mode][tier];
    const catalog = SKY_GYM_CATALOGS[mode];
    return previewPick(mixed, (id) => figureVertices(catalog.figures(id)).length);
  }, [mode, tier, mixed]);
  const figure = useMemo(() => {
    if (!sample) return null;
    const catalog = SKY_GYM_CATALOGS[mode];
    return skyFigure(catalog.figures(sample), SIZE, 10, catalog.position(sample));
  }, [mode, sample]);
  const at = figure?.mark ?? { x: SIZE / 2, y: SIZE / 2 };

  return (
    <div
      aria-hidden="true"
      className="relative mt-4 grid grid-cols-[1.15fr_1fr] items-center gap-3 px-3 py-1"
    >
      {[
        "top-0 left-0 border-t border-l",
        "top-0 right-0 border-t border-r",
        "bottom-0 left-0 border-b border-l",
        "right-0 bottom-0 border-r border-b",
      ].map((corner) => (
        <span key={corner} className={`absolute size-2.5 border-baby-blue/40 ${corner}`} />
      ))}
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="mx-auto aspect-square w-full max-w-24">
        {figure ? (
          <g key={sample} className="animate-in duration-300 fade-in-0">
            <g
              fill="none"
              stroke="var(--baby-blue)"
              strokeWidth={0.9}
              strokeLinejoin="round"
              className={`transition-opacity duration-300 ${lines ? "opacity-60" : "opacity-0"}`}
            >
              {figure.lines.map((points, i) => (
                <polyline key={i} points={points} />
              ))}
            </g>
            {figure.stars.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="var(--foreground)" />
            ))}
          </g>
        ) : null}
        <g fill="none" stroke="var(--gold)" strokeWidth={1.2}>
          <circle cx={at.x} cy={at.y} r={6.5} />
          <path
            d={`M${at.x - 11} ${at.y}h4.5M${at.x + 6.5} ${at.y}h4.5M${at.x} ${at.y - 11}v4.5M${at.x} ${at.y + 6.5}v4.5`}
          />
        </g>
      </svg>
      <div className="text-baby-blue/90">
        <AnswerGlyph choices={choices} />
      </div>
    </div>
  );
}
