import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Globe2, LocateFixed, Minus, Plus, X } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";

import { ConstellioGlobe, type SkyMark } from "@/components/constellio/Globe";
import { btnGhost, focusRing, mono } from "@/components/quiz/styles";
import { SkyButton } from "@/components/skygym/SkyButton";
import { useGymText } from "@/components/skygym/text";
import type { SkyGymMode } from "@/data/skyGymTiers";
import type { Result, SkyPoint } from "@/lib/skyGym";
import {
  CLOSEST,
  closeUp,
  midpoint,
  reviewOf,
  TIGHT_DEG,
  WIDE,
  type ReviewRole,
} from "@/lib/skyGymReview";

const COLOR: Record<ReviewRole, string> = {
  correct: "#4ade80",
  pick: "#ff5c5c",
  host: "#facc15",
};
const hex = (color: string) => parseInt(color.slice(1), 16);
const noop = () => {};

/**
 * The "Inspect on sky" button of a summary card and the globe it opens. The
 * button's hit area covers the whole card (which must be `relative`).
 */
export function ReviewDialog({ mode, result }: { mode: SkyGymMode; result: Result }) {
  const { t, catalog } = useGymText(mode);
  const name = catalog.label(result.target);
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger
        aria-label={`${t("gym.review.open")}: ${name}`}
        className="mt-3 inline-flex min-h-9 items-center gap-1.5 self-start text-[13px] font-medium text-baby-blue/85 underline-offset-4 transition group-hover/card:text-foreground group-hover/card:underline after:absolute after:inset-0 after:cursor-pointer after:rounded-[inherit] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-baby-blue"
      >
        <Globe2 size={14} aria-hidden="true" />
        {t("gym.review.open")}
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
        <DialogPrimitive.Content className="scroll-dark fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100svh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-x-hidden overflow-y-auto rounded-2xl border border-white/[0.12] bg-background p-4 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)] outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none sm:p-5">
          <ReviewGlobe mode={mode} result={result} />
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function ReviewGlobe({ mode, result }: { mode: SkyGymMode; result: Result }) {
  const { t, catalog, degrees } = useGymText(mode);
  const review = useMemo(() => reviewOf(catalog, result), [catalog, result]);
  const { correct, pick, host, separation, reason, view } = review;
  const at = catalog.position(correct);
  const pickAt = pick ? catalog.position(pick) : null;
  const messier = mode === "messiers";

  // Each focus button turns the globe and glides to its distance.
  const [aim, setAim] = useState({ center: view.center, distance: view.distance, id: 0 });
  const focus = (center: SkyPoint, distance: number) =>
    setAim((a) => ({ center, distance, id: a.id + 1 }));
  const [zoomStep, setZoomStep] = useState({ by: 0, id: 0 });
  const zoom = (by: number) => setZoomStep((z) => ({ by, id: z.id + 1 }));

  const highlights = useMemo(
    () => review.regions.map(({ code, role }) => ({ code, color: hex(COLOR[role]) })),
    [review],
  );
  const marks = useMemo<SkyMark[]>(() => {
    const mark = (id: string, role: "correct" | "pick"): SkyMark => ({
      ...catalog.position(id),
      // The pick is a ring, so it still shows around the answer's dot when both
      // fall on the same few pixels. Constellations only need their names.
      kind: mode === "constellations" ? "name" : role === "pick" ? "ring" : "dot",
      color: COLOR[role],
      label: catalog.label(id),
      outline: true,
    });
    return [
      mark(review.correct, "correct"),
      ...(review.pick ? [mark(review.pick, "pick")] : []),
    ];
  }, [catalog, mode, review]);

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <DialogPrimitive.Title className="text-xl leading-tight font-semibold tracking-[-0.02em] text-foreground">
            {t("gym.review.title", { name: catalog.label(correct) })}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
            {t(`gym.review.${reason}`)}
          </DialogPrimitive.Description>
        </div>
        <DialogPrimitive.Close
          aria-label={t("search.keys.close")}
          className={`-mt-1 -mr-1 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/[0.1] text-muted-foreground transition hover:border-white/25 hover:text-foreground lg:size-9 ${focusRing}`}
        >
          <X size={16} aria-hidden="true" />
        </DialogPrimitive.Close>
      </div>

      <dl className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1.5 text-[13px]">
        <LegendItem color={COLOR.correct} label={t("pt.correct")}>
          {catalog.label(correct)}
        </LegendItem>
        {pick ? (
          <LegendItem color={COLOR.pick} label={t("gym.review.pick")} hollow={messier}>
            {catalog.label(pick)}
          </LegendItem>
        ) : null}
        {messier && host ? (
          <LegendItem color={COLOR.host} label={t("gym.review.host")}>
            {host}
          </LegendItem>
        ) : null}
        {messier && separation !== null ? (
          <div>
            <dt className="sr-only">{t("gym.review.separation")}</dt>
            <dd className={`${mono} text-foreground/85`}>
              {t("gym.review.apart", { d: degrees(separation) })}
            </dd>
          </div>
        ) : null}
      </dl>

      <div
        role="group"
        aria-label={t("gym.globe")}
        className="relative mt-3 h-[min(54svh,34rem)] min-h-56 shrink-0 overflow-hidden rounded-xl border border-white/[0.08]"
      >
        <ConstellioGlobe
          start=""
          target=""
          chain={[]}
          hovered={null}
          onPick={noop}
          onHover={noop}
          distance={view.distance}
          minDistance={CLOSEST}
          zoomStep={zoomStep}
          zoomTo={{ distance: aim.distance, id: aim.id }}
          focus={{ ...aim.center, id: String(aim.id) }}
          showLines
          highlights={highlights}
          marks={marks}
        />
        <div className="absolute right-2 bottom-2 flex flex-col gap-1.5 lg:right-3 lg:bottom-3">
          <SkyButton label={t("gym.zoomIn")} onClick={() => zoom(-2.5)}>
            <Plus size={15} aria-hidden="true" />
          </SkyButton>
          <SkyButton label={t("gym.zoomOut")} onClick={() => zoom(2.5)}>
            <Minus size={15} aria-hidden="true" />
          </SkyButton>
          <SkyButton
            label={t("gym.review.reset")}
            onClick={() => focus(view.center, view.distance)}
          >
            <LocateFixed size={15} aria-hidden="true" />
          </SkyButton>
        </div>
      </div>

      {pickAt && separation !== null ? (
        <div className="mt-3 flex flex-wrap gap-2">
          <FocusButton color={COLOR.correct} onClick={() => focus(at, WIDE)}>
            {t("gym.review.focusCorrect")}
          </FocusButton>
          <FocusButton color={COLOR.pick} onClick={() => focus(pickAt, WIDE)}>
            {t("gym.review.focusPick")}
          </FocusButton>
          {messier && separation <= TIGHT_DEG ? (
            <FocusButton onClick={() => focus(midpoint(at, pickAt), closeUp(separation))}>
              {t("gym.review.closeUp")}
            </FocusButton>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

function LegendItem({
  color,
  label,
  hollow = false,
  children,
}: {
  color: string;
  label: string;
  /** Drawn as a ring, like the marker it stands for. */
  hollow?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 items-baseline gap-1.5">
      <span
        aria-hidden="true"
        className="size-2.5 shrink-0 self-center rounded-full border-2"
        style={{ borderColor: color, backgroundColor: hollow ? "transparent" : color }}
      />
      <dt className="text-muted-foreground">{label}:</dt>
      <dd className="font-medium text-foreground">{children}</dd>
    </div>
  );
}

function FocusButton({
  color,
  onClick,
  children,
}: {
  color?: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} className={`${btnGhost} text-[13px]`}>
      {color ? (
        <span
          aria-hidden="true"
          className="size-2 rounded-full"
          style={{ backgroundColor: color }}
        />
      ) : (
        <Plus size={13} aria-hidden="true" />
      )}
      {children}
    </button>
  );
}
