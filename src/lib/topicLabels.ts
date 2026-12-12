import type { Lang } from "./i18n";
import type { TOPICS } from "./problems";

type Topic = (typeof TOPICS)[number];

/**
 * Romanian display names for the chapters. Filters and content keep the
 * English names (the topic filter matches them exactly); only labels change.
 */
const RO: Record<Topic, string> = {
  "Spherical astronomy": "Astronomie sferică",
  "Celestial mechanics": "Mecanică cerească",
  Time: "Timp",
  Coordinates: "Coordonate",
  "Distance Ladder": "Scara distanțelor",
  Magnitudes: "Magnitudini",
  Radiation: "Radiație",
  "Stellar physics": "Fizică stelară",
  "Binaries and Variables": "Stele duble și variabile",
  "Black Holes": "Găuri negre",
  Exoplanets: "Exoplanete",
  "Planetary science": "Științe planetare",
  Photometry: "Fotometrie",
  Spectroscopy: "Spectroscopie",
  Instruments: "Instrumente",
  "Optics and Detectors": "Optică și detectori",
  Galaxies: "Galaxii",
  Cosmology: "Cosmologie",
  "Data analysis": "Analiza datelor",
};

export function topicLabel(topic: string, lang: Lang) {
  return lang === "ro" ? (RO[topic as Topic] ?? topic) : topic;
}
