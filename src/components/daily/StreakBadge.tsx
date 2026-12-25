import { Flame } from "lucide-react";

import type { StreakGame } from "@/lib/dailyStreak";
import { useDailyStreak } from "@/lib/dailyStreakStore";
import { useI18n } from "@/lib/i18n";
import { useSkyClock } from "@/lib/skyClock";

/**
 * Flame and day count beside a daily game's name, for signed-in players only.
 * Amber once today's puzzle is solved; a quiet outline while it is pending.
 */
export function StreakBadge({
  game,
  id,
  className = "",
}: {
  game: StreakGame;
  id?: string;
  className?: string;
}) {
  const { t } = useI18n();
  // The clock rolls the badge over to "pending" at midnight UTC.
  const { date } = useSkyClock();
  const streak = useDailyStreak(game, date);
  if (!streak) return null;

  const label = t(streak.today ? "streak.done" : "streak.pending", {
    game: t(game === "constellio" ? "nav.daily.constellio" : "nav.daily.messier"),
    n: streak.count,
  });
  const tone = streak.today
    ? "text-[#ffa947]"
    : streak.count > 0
      ? "text-muted-foreground"
      : "text-muted-foreground/60";

  return (
    <span
      id={id}
      role="img"
      aria-label={label}
      title={label}
      data-streak={streak.count}
      className={`inline-flex shrink-0 items-center gap-1 font-[family-name:var(--font-mono)] text-base leading-none tracking-normal tabular-nums transition-colors duration-500 md:text-lg ${tone} ${className}`}
    >
      <Flame
        aria-hidden="true"
        strokeWidth={1.75}
        className="size-[1.15em]"
        fill={streak.today ? "currentColor" : "none"}
        fillOpacity={0.25}
      />
      {streak.count}
    </span>
  );
}
