/**
 * Random question choice for the rated quiz. Pure apart from `freshEntropy`,
 * shared by the server and tests.
 *
 * A pick mixes three things: a per-browser salt (so different players don't
 * share an opener), the UTC day (so a new day starts somewhere new) and fresh
 * random bits (so a pick is never predictable from the first two).
 */

export type PickSeed = { salt: string; day: string; entropy: number };

/** Today as YYYY-MM-DD (UTC). */
export function dayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

/** 32 random bits from crypto.getRandomValues, or Math.random as a fallback. */
export function freshEntropy() {
  if (globalThis.crypto?.getRandomValues) {
    return globalThis.crypto.getRandomValues(new Uint32Array(1))[0];
  }
  return Math.floor(Math.random() * 2 ** 32);
}

/** FNV-1a, then a murmur3 finaliser so near-identical inputs spread out. */
function hash32(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** An index in [0, n) from the seed. Same seed, same index. */
export function pickIndex(n: number, seed: PickSeed) {
  if (n <= 0) throw new Error("Nothing to pick from.");
  return hash32(`${seed.salt}|${seed.day}|${seed.entropy}`) % n;
}

/**
 * The next question: a random unseen one, or, once every question in the pool
 * was seen, a random one from the whole pool (`reset` is then true, and the
 * caller starts a new round for that question's category).
 *
 * `avoid` (the question answered last) is never picked while anything else
 * is left, so a new round can't open with the question just answered.
 */
export function chooseNext<T extends { id: string }>(
  pool: readonly T[],
  seen: ReadonlySet<string>,
  seed: PickSeed,
  avoid?: string | null,
) {
  if (!pool.length) return null;
  const unseen = pool.filter((q) => !seen.has(q.id) && q.id !== avoid);
  const reset = !unseen.length;
  const whole = pool.filter((q) => q.id !== avoid);
  const from = !reset ? unseen : whole.length ? whole : pool;
  return { question: from[pickIndex(from.length, seed)], reset };
}
