/**
 * What each Messier object is, for Sky Gym's reveal and results. Positions
 * live in messier.json; the host constellation is looked up from them.
 */
export type MessierType =
  | "globular"
  | "open"
  | "galaxy"
  | "nebula"
  | "planetary"
  | "remnant"
  | "starCloud"
  | "double"
  | "asterism";

const NUMBERS: Record<MessierType, number[]> = {
  globular: [
    2, 3, 4, 5, 9, 10, 12, 13, 14, 15, 19, 22, 28, 30, 53, 54, 55, 56, 62, 68, 69, 70, 71, 72, 75,
    79, 80, 92, 107,
  ],
  open: [
    6, 7, 11, 18, 21, 23, 25, 26, 29, 34, 35, 36, 37, 38, 39, 41, 44, 45, 46, 47, 48, 50, 52, 67,
    93, 103,
  ],
  galaxy: [
    31, 32, 33, 49, 51, 58, 59, 60, 61, 63, 64, 65, 66, 74, 77, 81, 82, 83, 84, 85, 86, 87, 88, 89,
    90, 91, 94, 95, 96, 98, 99, 100, 101, 102, 104, 105, 106, 108, 109, 110,
  ],
  nebula: [8, 16, 17, 20, 42, 43, 78],
  planetary: [27, 57, 76, 97],
  remnant: [1],
  starCloud: [24],
  double: [40],
  asterism: [73],
};

export const MESSIER_TYPE: Record<number, MessierType> = Object.fromEntries(
  (Object.entries(NUMBERS) as [MessierType, number[]][]).flatMap(([type, ns]) =>
    ns.map((n) => [n, type]),
  ),
);

/** Established common names; objects without one are left out. */
export const MESSIER_NAMES: Record<number, { en: string; ro: string }> = {
  1: { en: "Crab Nebula", ro: "Nebuloasa Crabului" },
  6: { en: "Butterfly Cluster", ro: "Roiul Fluturele" },
  7: { en: "Ptolemy Cluster", ro: "Roiul lui Ptolemeu" },
  8: { en: "Lagoon Nebula", ro: "Nebuloasa Laguna" },
  11: { en: "Wild Duck Cluster", ro: "Roiul Rața Sălbatică" },
  13: { en: "Hercules Cluster", ro: "Roiul din Hercules" },
  16: { en: "Eagle Nebula", ro: "Nebuloasa Vulturul" },
  17: { en: "Omega Nebula", ro: "Nebuloasa Omega" },
  20: { en: "Trifid Nebula", ro: "Nebuloasa Trifida" },
  24: { en: "Small Sagittarius Star Cloud", ro: "Norul Stelar Mic din Săgetător" },
  27: { en: "Dumbbell Nebula", ro: "Nebuloasa Haltera" },
  31: { en: "Andromeda Galaxy", ro: "Galaxia Andromeda" },
  33: { en: "Triangulum Galaxy", ro: "Galaxia Triunghiului" },
  42: { en: "Orion Nebula", ro: "Nebuloasa Orion" },
  43: { en: "De Mairan's Nebula", ro: "Nebuloasa lui De Mairan" },
  44: { en: "Beehive Cluster (Praesepe)", ro: "Roiul Stupul (Praesepe)" },
  45: { en: "Pleiades", ro: "Pleiadele" },
  51: { en: "Whirlpool Galaxy", ro: "Galaxia Vârtej" },
  57: { en: "Ring Nebula", ro: "Nebuloasa Inelul" },
  63: { en: "Sunflower Galaxy", ro: "Galaxia Floarea-Soarelui" },
  64: { en: "Black Eye Galaxy", ro: "Galaxia Ochiul Negru" },
  76: { en: "Little Dumbbell Nebula", ro: "Nebuloasa Haltera Mică" },
  81: { en: "Bode's Galaxy", ro: "Galaxia lui Bode" },
  82: { en: "Cigar Galaxy", ro: "Galaxia Trabucul" },
  83: { en: "Southern Pinwheel Galaxy", ro: "Galaxia Morișca Sudică" },
  97: { en: "Owl Nebula", ro: "Nebuloasa Bufnița" },
  101: { en: "Pinwheel Galaxy", ro: "Galaxia Morișca" },
  104: { en: "Sombrero Galaxy", ro: "Galaxia Sombrero" },
};
