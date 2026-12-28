import { LocateFixed, Minus, Plus } from "lucide-react";
import { useMemo, useState } from "react";

import { ConstellioGlobe } from "@/components/constellio/Globe";
import { BandLegend } from "@/components/daily/distanceBands";
import { replaySky } from "@/components/daily/replaySky";
import { SkyButton } from "@/components/skygym/SkyButton";
import type { ArchivedGame } from "@/lib/dailyArchive";
import { useI18n } from "@/lib/i18n";
import { CLOSEST } from "@/lib/skyGymReview";

const noop = () => {};

/**
 * The games' celestial globe with an archived game on it. It can be turned and
 * zoomed; clicks do nothing. Mount it with a `key` per game, so that each one
 * opens already framed.
 */
export default function ReplayGlobe({ game }: { game: ArchivedGame }) {
  const { t } = useI18n();
  const sky = useMemo(() => replaySky(game), [game]);
  // The opening view, kept while the day's row is refreshed in the background.
  const [view] = useState(sky.view);
  const [zoomStep, setZoomStep] = useState({ by: 0, id: 0 });
  const [resets, setResets] = useState(0);
  const zoom = (by: number) => setZoomStep((z) => ({ by, id: z.id + 1 }));

  return (
    <div>
      <div
        role="group"
        aria-label={t("gym.globe")}
        data-replay-globe=""
        className="relative h-[min(46svh,26rem)] min-h-60 animate-in overflow-hidden rounded-xl border border-white/[0.08] duration-300 fade-in-0 motion-reduce:animate-none"
      >
        <ConstellioGlobe
          start=""
          target=""
          chain={[]}
          hovered={null}
          onPick={noop}
          onHover={noop}
          highlights={sky.highlights}
          marks={sky.marks}
          keepLabelsIn
          showLines={sky.showLines}
          distance={view.distance}
          minDistance={CLOSEST}
          focus={{ ...view.center, id: String(resets) }}
          zoomStep={zoomStep}
          zoomTo={{ distance: view.distance, id: resets }}
        />
        {/* On a phone the globe fills the width, so a row in the corner hides less of it. */}
        <div className="absolute right-2 bottom-2 flex gap-1.5 sm:flex-col lg:right-3 lg:bottom-3">
          <SkyButton label={t("gym.zoomIn")} onClick={() => zoom(-2.5)}>
            <Plus size={15} aria-hidden="true" />
          </SkyButton>
          <SkyButton label={t("gym.zoomOut")} onClick={() => zoom(2.5)}>
            <Minus size={15} aria-hidden="true" />
          </SkyButton>
          <SkyButton label={t("gym.review.reset")} onClick={() => setResets((n) => n + 1)}>
            <LocateFixed size={15} aria-hidden="true" />
          </SkyButton>
        </div>
      </div>
      <div
        data-replay-legend=""
        className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground"
      >
        {sky.legend.length > 0 ? (
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
            {sky.legend.map(({ color, label, name }) => (
              <li key={label} className="inline-flex items-center gap-1.5">
                {/* A line for a lit constellation, a ring for the object. */}
                <span
                  aria-hidden="true"
                  className={
                    label === "cal.sky.target"
                      ? "size-2.5 rounded-full border-2"
                      : "h-0 w-3.5 rounded-full border-t-2"
                  }
                  style={{ borderColor: color }}
                />
                {t(label)}
                {name ? <span className="font-medium text-foreground/85">{name}</span> : null}
              </li>
            ))}
          </ul>
        ) : null}
        {game.puzzle === "messier" ? <BandLegend /> : null}
      </div>
    </div>
  );
}
