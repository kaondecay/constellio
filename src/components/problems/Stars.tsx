import { Star } from "lucide-react";

export function DifficultyStars({
  value,
  size = 13,
}: {
  value: number;
  size?: number;
}) {
  return (
    <span className="inline-flex items-center gap-0.5 align-middle">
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
    </span>
  );
}
