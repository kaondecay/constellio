/**
 * One item picked uniformly at random, or undefined for an empty list.
 * `random` returns a number in [0, 1), like Math.random (the default).
 */
export function randomItem<T>(
  items: readonly T[],
  random: () => number = Math.random,
): T | undefined {
  if (items.length === 0) return undefined;
  // Clamp, so a random() that returns exactly 1 can never index past the end.
  const i = Math.min(items.length - 1, Math.floor(random() * items.length));
  return items[i];
}
