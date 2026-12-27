import { mono } from "@/components/quiz/styles";
import { SKY_GYM_TIERS, type SkyGymTier } from "@/data/skyGymTiers";
import { useI18n } from "@/lib/i18n";

/** One colour per tier, from calm to hot; the pips say the same without colour. */
export const TIER_COLOR: Record<SkyGymTier, string> = {
  1: "#86efac",
  2: "#9bd5f5",
  3: "#ffc547",
  4: "#fba35c",
  5: "#fb7185",
};

/** An object's own difficulty: five pips and the tier's name. */
export function TierBadge({ tier }: { tier: SkyGymTier }) {
  const { t } = useI18n();
  const color = TIER_COLOR[tier];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 ${mono} text-[10.5px] whitespace-nowrap`}
      style={{ color, borderColor: `${color}55`, backgroundColor: `${color}14` }}
    >
      <span aria-hidden="true" className="flex gap-0.5">
        {SKY_GYM_TIERS.map((n) => (
          <span
            key={n}
            className="size-1 rounded-full"
            style={{ backgroundColor: color, opacity: n <= tier ? 1 : 0.25 }}
          />
        ))}
      </span>
      {t(`pb.diff.${tier}`)}
    </span>
  );
}
