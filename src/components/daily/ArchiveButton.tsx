import * as DialogPrimitive from "@radix-ui/react-dialog";
import { CalendarDays } from "lucide-react";
import { Suspense, lazy, useState } from "react";

import { puzzlePill } from "@/components/daily/PuzzleControls";
import type { ArchivePuzzle } from "@/lib/dailyArchive";
import type { Difficulty } from "@/lib/dailyGames";
import { useI18n } from "@/lib/i18n";

// The calendar brings the star catalogue along, so it loads when first opened.
const PuzzleArchive = lazy(() => import("@/components/daily/PuzzleArchive"));

/**
 * Opens a puzzle's calendar over the page, so a game in progress stays as it
 * is. In the game bar it is an icon with a label from lg up; `labelled` always
 * spells it out (the hub).
 */
export function ArchiveButton({
  puzzle,
  difficulty,
  onPlay,
  labelled = false,
  className = "",
}: {
  puzzle: ArchivePuzzle;
  /** The mode shown first; by default the one last played. */
  difficulty?: Difficulty;
  /** Goes to today's game when the page is the game itself. */
  onPlay?: (difficulty: Difficulty) => void;
  labelled?: boolean;
  className?: string;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const label = t(labelled ? "cal.view" : "cal.open");
  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger
        aria-label={`${label}: ${t(puzzle === "constellio" ? "nav.daily.constellio" : "nav.daily.messier")}`}
        title={label}
        className={`${puzzlePill} ${labelled ? "" : "max-lg:w-11 max-lg:justify-center max-lg:px-0"} ${className}`}
      >
        <CalendarDays size={14} aria-hidden="true" className="shrink-0 text-baby-blue/80" />
        <span className={labelled ? "" : "hidden lg:inline"}>{label}</span>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="scroll-dark fixed top-1/2 left-1/2 z-50 max-h-[calc(100svh-1rem)] w-[calc(100vw-1rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-x-hidden overflow-y-auto rounded-2xl border border-white/[0.12] bg-background p-3 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)] outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none sm:p-6"
        >
          <Suspense
            fallback={
              <div className="grid min-h-72 place-items-center">
                <DialogPrimitive.Title className="eyebrow text-muted-foreground">
                  {t("cal.loading")}
                </DialogPrimitive.Title>
              </div>
            }
          >
            <PuzzleArchive
              puzzle={puzzle}
              difficulty={difficulty}
              onPlay={
                onPlay &&
                ((d) => {
                  onPlay(d);
                  setOpen(false);
                })
              }
            />
          </Suspense>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
