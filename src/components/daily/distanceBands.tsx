import { useI18n, type TKey } from "@/lib/i18n";

/**
 * Messier of the Day's angular-distance scale: the original five steps from
 * closest to farthest (dark green, light green, yellow, orange, red), in calm
 * night tones instead of neon. Each step is one oklch colour at low chroma:
 * `css` for text and dots, a 14% `tint` for fills and a 30% `line` for
 * hairline borders. `hex` is the same colour in sRGB for the WebGL globe,
 * which can't read CSS.
 */
export type Band = {
  max: number;
  css: string;
  tint: string;
  line: string;
  hex: number;
  label: TKey;
};

function tone(l: number, c: number, h: number) {
  return {
    css: `oklch(${l} ${c} ${h})`,
    tint: `oklch(${l} ${c} ${h} / 0.14)`,
    line: `oklch(${l} ${c} ${h} / 0.3)`,
  };
}

/** Deep muted forest green: the closest step. */
const FOREST = tone(0.7, 0.095, 155);

export const BANDS: Band[] = [
  { max: 5, ...FOREST, hex: 0x6cb084, label: "messier.band.veryClose" },
  // Soft sage.
  { max: 15, ...tone(0.84, 0.075, 135), hex: 0xb6d6a5, label: "messier.band.close" },
  // Muted ochre.
  { max: 30, ...tone(0.82, 0.09, 85), hex: 0xdfc07f, label: "messier.band.mid" },
  // Dusty terracotta.
  { max: 60, ...tone(0.72, 0.095, 48), hex: 0xd69270, label: "messier.band.far" },
  // Muted rose-crimson.
  { max: Infinity, ...tone(0.68, 0.1, 15), hex: 0xce7e84, label: "messier.band.veryFar" },
];

/**
 * The found or revealed object itself, labelled "Found": Starlight Gold, the
 * target colour, not one of the five distance steps.
 */
export const EXACT: Band = {
  max: 0,
  css: "#ffc547",
  tint: "rgba(255, 197, 71, 0.1)",
  line: "rgba(255, 197, 71, 0.35)",
  hex: 0xffc547,
  label: "messier.band.found",
};

export function band(sep: number): Band {
  return BANDS.find((b) => sep <= b.max) ?? BANDS[BANDS.length - 1];
}

/** A guess's distance as a quiet tinted pill: label (from md) and degrees. */
export function BandBadge({
  b,
  value,
  showLabel = true,
}: {
  b: Band;
  value: string;
  showLabel?: boolean;
}) {
  const { t } = useI18n();
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] tabular-nums"
      style={{ background: b.tint, borderColor: b.line, color: b.css }}
    >
      {showLabel ? (
        <span className="hidden text-[10.5px] tracking-[0.14em] uppercase md:inline">
          {t(b.label)}
        </span>
      ) : null}
      <span>{value}</span>
      {showLabel ? <span className="sr-only md:hidden">{t(b.label)}</span> : null}
    </span>
  );
}

const mono = "font-[family-name:var(--font-mono)]";

/** The scale as a row of dots with thresholds: ≤5° ≤15° ≤30° ≤60° >60°. */
export function BandLegend({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  return (
    <ul
      aria-label={t("messier.legend")}
      className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 ${mono} text-[10.5px] tracking-[0.12em] text-muted-foreground tabular-nums ${className}`}
    >
      {BANDS.map((b, i) => (
        <li key={b.label} className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full"
            style={{ background: b.css }}
          />
          <span style={{ color: b.css }}>
            {Number.isFinite(b.max) ? `≤${b.max}°` : `>${BANDS[i - 1].max}°`}
          </span>
          <span className="sr-only">{t(b.label)}</span>
        </li>
      ))}
    </ul>
  );
}
