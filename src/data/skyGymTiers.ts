/**
 * Sky Gym difficulty tiers, for observers in the northern hemisphere. Each
 * list holds only what its tier ADDS; `tierIds` adds up the lower tiers, so
 * every tier contains the ones below it. Checked against the constellation
 * and Messier data in src/lib/skyGym.test.ts.
 */
export type SkyGymMode = "constellations" | "messiers";

/** 1 Very easy · 2 Easy · 3 Medium · 4 Hard · 5 Very hard. */
export const SKY_GYM_TIERS = [1, 2, 3, 4, 5] as const;
export type SkyGymTier = (typeof SKY_GYM_TIERS)[number];

/** What the player can choose: a tier, or their own mix. */
export type SkyGymDifficulty = SkyGymTier | "mixed";
export const SKY_GYM_DIFFICULTIES: Record<SkyGymMode, readonly SkyGymDifficulty[]> = {
  constellations: ["mixed", ...SKY_GYM_TIERS],
  messiers: ["mixed", ...SKY_GYM_TIERS],
};

/**
 * IAU codes. The site's sky data splits Serpens into `Ser` (Cauda) and
 * `SerCap` (Caput); here it is one constellation, `Ser`, as in the IAU's 88.
 */
const CONSTELLATIONS_ADDED: Record<SkyGymTier, string[]> = {
  // Unmistakable shapes seen from mid-northern latitudes.
  1: "Ori UMa UMi Cas Cyg Lyr Aql Sco Leo Tau Gem Peg Per CMa".split(" "),
  // The rest of the zodiac and the well-known northern figures.
  2: "Vir Lib Sgr Cap Aqr Psc Ari Cnc And Aur Boo CMi Cep Dra Her Oph CrB Del Tri".split(" "),
  // Faint northern and equatorial figures, plus the nearer southern ones.
  3: "Cam Lyn LMi CVn Com Lac Ser Cet Eri Mon Pup Sge Vul Equ Sct Crv Crt Hya Sex Lep Col PsA".split(
    " ",
  ),
  // The main southern figures.
  4: "Cen Cru Car Vel Lup Ara CrA Gru Phe Pav Tuc For Scl Ant Pyx TrA Mus".split(" "),
  // Small or faint, mostly around the south celestial pole.
  5: "Aps Cae Cha Cir Dor Hor Hyi Ind Men Mic Nor Oct Pic Ret Tel Vol".split(" "),
};

/** Messier numbers. */
const MESSIERS_ADDED: Record<SkyGymTier, number[]> = {
  // Showpieces next to famous figures.
  1: [1, 8, 13, 27, 31, 42, 44, 45, 51, 57, 81, 82, 104],
  // Bright objects in constellations from the first two tiers, plus M11 and
  // M16, famous ones just outside them (Scutum and Serpens).
  2: [2, 4, 6, 7, 10, 11, 12, 15, 16, 17, 20, 22, 33, 34, 35, 36, 37, 38, 39, 41, 52, 67, 92, 101],
  // The rest of the sky away from the crowded fields.
  3: [
    3, 5, 9, 14, 19, 23, 24, 25, 29, 30, 46, 47, 48, 50, 53, 56, 62, 63, 64, 65, 66, 71, 76, 77, 78,
    79, 80, 83, 94, 97, 103, 106,
  ],
  // Faint objects and companions, one or two landmarks of the Virgo Cluster.
  4: [
    18, 21, 26, 28, 32, 49, 55, 61, 68, 72, 74, 75, 85, 87, 93, 95, 96, 100, 102, 105, 107, 108,
    109, 110,
  ],
  // Tight Virgo and Coma galaxies, low Sagittarius globulars, M43 (0.13° from
  // M42) and the two oddities M40 (a double star) and M73 (four stars).
  5: [40, 43, 54, 58, 59, 60, 69, 70, 73, 84, 86, 88, 89, 90, 91, 98, 99],
};

/** What a tier adds to the one below it. */
export function tierAdds(mode: SkyGymMode, tier: SkyGymTier): string[] {
  return mode === "constellations"
    ? CONSTELLATIONS_ADDED[tier]
    : MESSIERS_ADDED[tier].map((n) => `M${n}`);
}

/** Every item of a tier: its own and those of all lower tiers. */
export function tierIds(mode: SkyGymMode, tier: SkyGymTier): string[] {
  return SKY_GYM_TIERS.filter((t) => t <= tier).flatMap((t) => tierAdds(mode, t));
}

/** An item's own difficulty: the lowest tier it enters. */
export function homeTier(mode: SkyGymMode, id: string): SkyGymTier {
  const tier = SKY_GYM_TIERS.find((t) => tierAdds(mode, t).includes(id));
  if (!tier) throw new Error(`No Sky Gym tier holds ${id}`);
  return tier;
}
