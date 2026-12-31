/**
 * The figures on the session launchers (Practice Test and Sky Gym setup): the
 * share of a pool a session covers, and the pace its timer asks for.
 */

/** `part` of `whole` as a fraction, held to 0–1; an empty whole gives 0. */
export function share(part: number, whole: number): number {
  if (!(whole > 0)) return 0;
  return Math.max(0, Math.min(1, part / whole));
}

/** The whole countdown in seconds; null when untimed (0 minutes). */
export function countdownSeconds(minutes: number): number | null {
  return minutes > 0 ? minutes * 60 : null;
}

/** Seconds per question for a session of `count`, or null when there is no timer. */
export function secondsEach(minutes: number, count: number): number | null {
  const all = countdownSeconds(minutes);
  return all !== null && count > 0 ? all / count : null;
}

/** The fewest stars a figure needs to read as a shape in the session preview. */
export const MIN_PREVIEW_STARS = 5;

/** Which of `ids` to draw: the first, unless its figure is too bare; then the one with most stars. */
export function previewPick(
  ids: readonly string[],
  stars: (id: string) => number,
): string | undefined {
  const first = ids[0];
  if (first === undefined || stars(first) >= MIN_PREVIEW_STARS) return first;
  return ids.reduce((best, id) => (stars(id) > stars(best) ? id : best), first);
}

/** "45 s" below 100 seconds, "3:20 min" from there up. */
export function formatPace(seconds: number): string {
  const s = Math.max(1, Math.round(seconds));
  if (s < 100) return `${s} s`;
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} min`;
}

export type Slice<K> = { key: K; n: number; start: number; share: number };

/** Counts per key as consecutive slices of one bar, empty ones left out. */
export function slices<K>(counts: readonly (readonly [K, number])[]): Slice<K>[] {
  const total = counts.reduce((sum, [, n]) => sum + n, 0);
  let before = 0;
  return counts.flatMap(([key, n]) => {
    if (n <= 0) return [];
    const slice = { key, n, start: before / total, share: n / total };
    before += n;
    return [slice];
  });
}

/** A typed whole number moved one step, held to min–max; unusable text starts at `fallback`. */
export function stepNumber(
  text: string,
  by: 1 | -1,
  { min, max, fallback }: { min: number; max: number; fallback: number },
): number {
  const typed = Number(text);
  const from = text.trim() !== "" && Number.isFinite(typed) ? Math.round(typed) : fallback - by;
  return Math.max(min, Math.min(max, from + by));
}
