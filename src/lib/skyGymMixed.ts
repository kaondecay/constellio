/**
 * The items checked for Sky Gym's Mixed difficulty, one list per mode, kept in
 * this browser only. Storage can be missing, full or blocked: the trainer then
 * works the same, the selection just isn't remembered.
 */
import type { SkyGymMode } from "@/data/skyGymTiers";
import { SKY_GYM_CATALOGS } from "@/lib/skyGymCatalog";

export const MIXED_KEYS: Record<SkyGymMode, string> = {
  constellations: "constellio:skygym:mixed-constellations",
  messiers: "constellio:skygym:mixed-messiers",
};

/** Known ids only, each once, in catalogue order; anything else in storage is dropped. */
export function cleanMixed(mode: SkyGymMode, value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return SKY_GYM_CATALOGS[mode].all.filter((id) => value.includes(id));
}

export function loadMixed(mode: SkyGymMode): string[] {
  try {
    return cleanMixed(mode, JSON.parse(window.localStorage.getItem(MIXED_KEYS[mode]) ?? "[]"));
  } catch {
    return [];
  }
}

export function saveMixed(mode: SkyGymMode, ids: readonly string[]) {
  try {
    window.localStorage.setItem(MIXED_KEYS[mode], JSON.stringify(ids));
  } catch {
    // Not kept; the current session still uses it.
  }
}
