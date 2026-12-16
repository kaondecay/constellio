/**
 * Colour-coding for contest badges and filters in the problem bank: soft,
 * muted tints with translucent fills and whisper-thin borders.
 * Class strings are written out in full so Tailwind can see them.
 */
const STYLES: Record<string, { badge: string; dot: string }> = {
  IOAA: { badge: "text-red-300/85 bg-red-400/[0.07] border-red-300/15", dot: "bg-red-300/70" },
  "IOAA Jr.": {
    badge: "text-orange-300/85 bg-orange-400/[0.07] border-orange-300/15",
    dot: "bg-orange-300/70",
  },
  OJAA: {
    badge: "text-amber-200/85 bg-amber-300/[0.07] border-amber-200/15",
    dot: "bg-amber-200/70",
  },
  ONAA: { badge: "text-sky-300/85 bg-sky-400/[0.07] border-sky-300/15", dot: "bg-sky-300/70" },
  USAAAO: {
    badge: "text-violet-300/85 bg-violet-400/[0.07] border-violet-300/15",
    dot: "bg-violet-300/70",
  },
};

const NEUTRAL = {
  badge: "text-muted-foreground bg-white/[0.03] border-white/[0.08]",
  dot: "bg-muted-foreground/50",
};

/** Accepts the spellings seen in content: `IOAA Jr.`, `IOAA Jr`, `IOAA-Jr`. */
function normalise(contest: string) {
  return /^ioaa[\s-]*jr\.?$/i.test(contest.trim()) ? "IOAA Jr." : contest.trim().toUpperCase();
}

export function contestStyle(contest: string) {
  return STYLES[normalise(contest)] ?? NEUTRAL;
}
