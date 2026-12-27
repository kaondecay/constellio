/**
 * What Sky Gym can ask about: one catalogue per mode, with the names, sky
 * positions and typed-answer matching the trainer needs. A new mode over the
 * same objects can reuse these as they are.
 */
import { CONSTELLATION_ANCHORS } from "@/data/constellationAnchors";
import { MESSIER_NAMES, MESSIER_TYPE, type MessierType } from "@/data/messierInfo";
import { tierIds, type SkyGymDifficulty, type SkyGymMode } from "@/data/skyGymTiers";
import { CONSTELLIO } from "@/lib/constellio";
import { CONSTELLATION_SHAPES, constellationAt } from "@/lib/constellioGeometry";
import { MESSIER } from "@/lib/dailyGames";
import type { Lang } from "@/lib/i18n";
import { fold } from "@/lib/siteSearch";
import { separationDeg, type SkyPoint } from "@/lib/skyGym";

export type ConstellationFacts = {
  /** The side of the celestial equator its borders keep to, or both. */
  sky: "north" | "south" | "both";
  /** Declination of its marker, in whole degrees. */
  dec: number;
  /** Names of the constellations it shares a border with. */
  neighbours: string[];
};

export type NearbyItem = {
  id: string;
  degrees: number;
  /** `near`: within CLOSE_DEG. `group`: a little further, but in the same CLOSE_GROUPS entry. */
  rule: "near" | "group";
};

export interface SkyGymCatalog {
  mode: SkyGymMode;
  /** Every item: 88 constellations or 110 Messier objects. */
  all: string[];
  /** Short name: "Orion", "M31". The same in both languages. */
  label: (id: string) => string;
  /** Common name, if the object has one besides its label. */
  commonName: (id: string, lang: Lang) => string | null;
  /** Established Romanian name of a constellation, where it differs. */
  romanianName: (id: string) => string | null;
  messierType: (id: string) => MessierType | null;
  /** Host constellation of a Messier object. */
  host: (id: string) => string | null;
  /** Where the target marker goes. */
  position: (id: string) => SkyPoint;
  /** Constellation codes to light up once the question is answered. */
  figures: (id: string) => string[];
  /** Where a constellation lies and what it touches; null for Messier objects. */
  facts: (id: string) => ConstellationFacts | null;
  /** Other items close enough to the target to be mistaken for it, nearest first. */
  nearby: (id: string) => NearbyItem[];
  /** Wrong choices nearer the target than this (degrees) are not offered. */
  minSeparation: number;
  /** The item a typed answer names, or null if none or several match. */
  resolve: (input: string) => string | null;
  suggest: (input: string, limit?: number) => string[];
}

// ---- Constellations ----------------------------------------------------------

/** Data codes that make up one constellation (Serpens is two regions). */
const regionsOf = (id: string) => (id === "Ser" ? ["SerCap", "Ser"] : [id]);
const constellationName = (id: string) => (id === "Ser" ? "Serpens" : CONSTELLIO.names[id]);

/** Established Romanian names, accepted (without diacritics too) when typing. */
const RO_ALIASES: Record<string, string[]> = {
  Aqr: ["Vărsătorul"],
  Aql: ["Vulturul"],
  Ari: ["Berbecul"],
  Aur: ["Vizitiul"],
  Boo: ["Boarul"],
  Cam: ["Girafa"],
  CMa: ["Câinele Mare"],
  CMi: ["Câinele Mic"],
  CVn: ["Câinii de Vânătoare"],
  Cap: ["Capricornul"],
  Cas: ["Casiopeea"],
  Cen: ["Centaurul"],
  Cep: ["Cefeu"],
  Cet: ["Balena"],
  Cnc: ["Racul"],
  Com: ["Părul Berenicei"],
  CrB: ["Coroana Boreală"],
  CrA: ["Coroana Australă"],
  Cru: ["Crucea Sudului"],
  Crv: ["Corbul"],
  Cyg: ["Lebăda"],
  Del: ["Delfinul"],
  Dra: ["Dragonul"],
  Eri: ["Eridan"],
  Gem: ["Gemenii"],
  Her: ["Hercule"],
  Hya: ["Hidra"],
  Lep: ["Iepurele"],
  Lib: ["Balanța"],
  LMi: ["Leul Mic"],
  Leo: ["Leul"],
  Lup: ["Lupul"],
  Lyr: ["Lira"],
  Peg: ["Pegas"],
  Per: ["Perseu"],
  Psc: ["Peștii"],
  PsA: ["Peștele Austral"],
  Sco: ["Scorpionul"],
  Ser: ["Șarpele", "Serpens Caput", "Serpens Cauda"],
  Sge: ["Săgeata"],
  Sgr: ["Săgetătorul"],
  Tau: ["Taurul"],
  Tri: ["Triunghiul"],
  UMa: ["Ursa Mare"],
  UMi: ["Ursa Mică"],
  Vir: ["Fecioara"],
  Vul: ["Vulpea"],
};

/** The marker position for a constellation. */
function constellationAnchor(id: string): SkyPoint {
  const [ra, dec] = CONSTELLATION_ANCHORS[id];
  return { ra, dec };
}

function constellationFacts(id: string): ConstellationFacts {
  const regions = regionsOf(id);
  const decs = regions.flatMap((r) => CONSTELLATION_SHAPES.bounds[r].flat().map((p) => p[1]));
  const touching = regions
    .flatMap((r) => CONSTELLIO.adjacency[r] ?? [])
    .map((code) => (code === "SerCap" ? "Ser" : code))
    .filter((code) => code !== id);
  return {
    sky: Math.min(...decs) >= 0 ? "north" : Math.max(...decs) <= 0 ? "south" : "both",
    dec: Math.round(constellationAnchor(id).dec),
    neighbours: [...new Set(touching)].map(constellationName).sort((a, b) => a.localeCompare(b)),
  };
}

// ---- Typed answers -------------------------------------------------------------

type Entry = { id: string; names: string[]; codes: string[] };

/** Names match from the start of a word; codes ("UMa", "M31") from the start. */
function matcher(entries: Entry[]) {
  const index = entries.map((e) => ({
    id: e.id,
    names: e.names.map(fold),
    codes: e.codes.map(fold),
  }));
  const rank = (e: (typeof index)[number], q: string) =>
    e.codes.includes(q) || e.names.includes(q)
      ? 0
      : e.names.some((n) => n.startsWith(q))
        ? 1
        : e.names.some((n) => n.includes(` ${q}`))
          ? 2
          : e.codes.some((c) => c.startsWith(q))
            ? 3
            : null;
  const ranked = (input: string) => {
    const q = fold(input.trim()).replace(/\s+/g, " ");
    if (!q) return [];
    return index
      .map((e, i) => ({ id: e.id, i, rank: rank(e, q) }))
      .filter((r): r is { id: string; i: number; rank: number } => r.rank !== null)
      .sort((a, b) => a.rank - b.rank || a.i - b.i);
  };
  return {
    suggest: (input: string, limit = 6) =>
      ranked(input)
        .slice(0, limit)
        .map((r) => r.id),
    resolve: (input: string) => {
      const hits = ranked(input);
      const exact = hits.filter((h) => h.rank === 0);
      if (exact.length) return exact.length === 1 ? exact[0].id : null;
      return hits.length === 1 ? hits[0].id : null;
    },
  };
}

const ALL_CONSTELLATIONS = tierIds("constellations", 5).sort((a, b) =>
  constellationName(a).localeCompare(constellationName(b)),
);

const constellations: SkyGymCatalog = {
  mode: "constellations",
  all: ALL_CONSTELLATIONS,
  label: constellationName,
  commonName: () => null,
  romanianName: (id) => RO_ALIASES[id]?.[0] ?? null,
  messierType: () => null,
  host: () => null,
  position: constellationAnchor,
  figures: regionsOf,
  facts: constellationFacts,
  nearby: () => [],
  minSeparation: 0,
  ...matcher(
    ALL_CONSTELLATIONS.map((id) => ({
      id,
      names: [constellationName(id), ...(RO_ALIASES[id] ?? [])],
      codes: [id],
    })),
  ),
};

// ---- Messier objects -------------------------------------------------------------

const BY_ID = new Map(MESSIER.map((m) => [`M${m.n}`, m]));
const messierNumber = (id: string) => Number(id.slice(1));
const hostCode = (id: string) => {
  const m = BY_ID.get(id);
  const code = m ? constellationAt(m.ra, m.dec) : null;
  return code === "SerCap" ? "Ser" : code;
};

/** Any two Messier objects within this many degrees count as close. */
export const CLOSE_DEG = 2.6;
/** Members of one group below still count as close up to here. */
export const CLOSE_GROUP_DEG = 3.5;
/** Crowded fields (Messier numbers) whose members are easily taken for one another. */
export const CLOSE_GROUPS: readonly (readonly number[])[] = [
  [42, 43], // Orion
  [31, 32, 110], // Andromeda
  [81, 82], // Ursa Major
  [97, 108], // Ursa Major
  [65, 66], // Leo Triplet
  [95, 96, 105], // Leo I
  [49, 58, 59, 60, 61, 84, 85, 86, 87, 88, 89, 90, 91, 98, 99, 100], // Virgo Cluster
  [72, 73], // Aquarius
  [46, 47], // Puppis
  [8, 20, 21], // Sagittarius
  [16, 17, 18, 24], // Sagittarius and Serpens
];

/** Looks through all 110 objects, whatever tier is being played. */
function closeMessiers(id: string): NearbyItem[] {
  const group = CLOSE_GROUPS.find((g) => g.includes(messierNumber(id)));
  const at = BY_ID.get(id)!;
  return MESSIER.filter((m) => m.n !== at.n)
    .map((m) => ({
      id: `M${m.n}`,
      degrees: separationDeg(at, m),
      sibling: group?.includes(m.n) ?? false,
    }))
    .filter((c) => c.degrees <= CLOSE_DEG || (c.sibling && c.degrees <= CLOSE_GROUP_DEG))
    .sort((a, b) => a.degrees - b.degrees)
    .map(({ id, degrees }) => ({ id, degrees, rule: degrees <= CLOSE_DEG ? "near" : "group" }));
}

const messiers: SkyGymCatalog = {
  mode: "messiers",
  all: MESSIER.map((m) => `M${m.n}`),
  label: (id) => id,
  commonName: (id, lang) => MESSIER_NAMES[messierNumber(id)]?.[lang] ?? null,
  romanianName: () => null,
  messierType: (id) => MESSIER_TYPE[messierNumber(id)] ?? null,
  host: (id) => {
    const code = hostCode(id);
    return code ? constellationName(code) : null;
  },
  position: (id) => {
    const m = BY_ID.get(id)!;
    return { ra: m.ra, dec: m.dec };
  },
  figures: (id) => {
    const code = hostCode(id);
    return code ? regionsOf(code) : [];
  },
  facts: () => null,
  nearby: closeMessiers,
  minSeparation: 2,
  ...matcher(
    MESSIER.map((m) => ({
      id: `M${m.n}`,
      names: Object.values(MESSIER_NAMES[m.n] ?? {}),
      codes: [`M${m.n}`, `M ${m.n}`, `Messier ${m.n}`, String(m.n)],
    })),
  ),
};

export const SKY_GYM_CATALOGS: Record<SkyGymMode, SkyGymCatalog> = { constellations, messiers };

/** How far apart two items are on the sky, in degrees. */
export function itemSeparation(catalog: SkyGymCatalog, a: string, b: string) {
  return separationDeg(catalog.position(a), catalog.position(b));
}

/** The items a round draws from: a whole tier, or the ones checked for Mixed. */
export function poolFor(
  mode: SkyGymMode,
  difficulty: SkyGymDifficulty,
  mixed: readonly string[],
): string[] {
  if (difficulty !== "mixed") return tierIds(mode, difficulty);
  return SKY_GYM_CATALOGS[mode].all.filter((id) => mixed.includes(id));
}

/**
 * Items whose label, names, host constellation or `extra` words (such as the
 * translated object type) match a search: every word typed must start one of
 * them, so "31" finds M31 and "3" finds M3 and M30–M39.
 */
export function searchItems(
  catalog: SkyGymCatalog,
  query: string,
  extra: (id: string) => string = () => "",
): string[] {
  const split = (text: string) => fold(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const wanted = split(query);
  if (!wanted.length) return catalog.all;
  return catalog.all.filter((id) => {
    const host = catalog.host(id);
    const hostCodeOf = host ? constellations.resolve(host) : null;
    const words = split(
      [
        id,
        catalog.label(id),
        // "31" for M31. Constellations have Romanian names instead.
        ...(catalog.mode === "messiers" ? [id.slice(1)] : (RO_ALIASES[id] ?? [])),
        catalog.commonName(id, "en"),
        catalog.commonName(id, "ro"),
        host,
        ...(hostCodeOf ? [hostCodeOf, ...(RO_ALIASES[hostCodeOf] ?? [])] : []),
        extra(id),
      ].join(" "),
    );
    return wanted.every((w) => words.some((word) => word.startsWith(w)));
  });
}
