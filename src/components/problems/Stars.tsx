import { Star } from "lucide-react";
import { useI18n, type TKey } from "@/lib/i18n";

export function DifficultyStars({
  value,
  size = 13,
}: {
  value: number;
  size?: number;
}) {
  const { t } = useI18n();
  const level = Number.isInteger(value) && value >= 1 && value <= 5 ? value : 3;
  return (
    <span className="group/stars relative inline-flex items-center gap-0.5 align-middle">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          strokeWidth={1.6}
          className={
            n <= value
              ? "fill-primary/80 text-primary/80"
              : "text-muted-foreground/35"
          }
        />
      ))}
      <span
        className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded-md border border-border bg-popover px-2 py-0.5 text-xs whitespace-nowrap text-popover-foreground opacity-0 shadow-md transition-opacity duration-150 group-hover/stars:opacity-100"
        role="tooltip"
      >
        {t(`pb.diff.${level}` as TKey)}
      </span>
    </span>
  );
}
