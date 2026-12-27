import type { ReactNode } from "react";

import { focusRing } from "@/components/quiz/styles";

/** A round icon button over the globe (zoom, recentre). */
export function SkyButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`inline-flex size-11 items-center justify-center rounded-full border border-white/[0.1] bg-background/70 text-muted-foreground backdrop-blur-md transition hover:border-white/25 hover:text-foreground lg:size-9 ${focusRing}`}
    >
      {children}
    </button>
  );
}
