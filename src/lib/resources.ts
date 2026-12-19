import type { TKey } from "@/lib/i18n";

export type Kind = "archive" | "problems" | "textbook";

export const KIND_LABEL: Record<Kind, TKey> = {
  archive: "res.tag.archive",
  problems: "res.tag.problems",
  textbook: "res.tag.textbook",
};

export type Resource = {
  /** "Title — Author": the part after the dash is shown as the byline. */
  title: string;
  href?: string;
  note?: TKey;
  kind: Kind;
  /** Written in Romanian. */
  ro?: boolean;
};

/** A resources section; `slug` is its anchor and its `?section=` value on /resources. */
export type ResourceSection = {
  slug: ResourceSectionSlug;
  title: TKey;
  intro: TKey;
  items: Resource[];
};

export const RESOURCE_SECTION_SLUGS = [
  "olympiad-materials",
  "olympiad-books",
  "other-books",
] as const;
export type ResourceSectionSlug = (typeof RESOURCE_SECTION_SLUGS)[number];

/** Edit the list here; section titles, intros and notes live in src/lib/i18n.tsx. */
export const SECTIONS: ResourceSection[] = [
  {
    slug: "olympiad-materials",
    title: "res.s1.title",
    intro: "res.s1.intro",
    items: [
      {
        title: "aoXiv",
        href: "https://aoxiv.aoguide.app/",
        note: "res.note.aoxiv",
        kind: "archive",
      },
      {
        title: "Astroarena Olympiads Archive",
        href: "https://astroarena.github.io/astroarena/olympiads/ioaa.html",
        note: "res.note.astroarena",
        kind: "archive",
      },
      {
        title: "USAAAO Past Exams",
        href: "https://usaaao.org/resources/past-exams/",
        note: "res.note.usaaao",
        kind: "archive",
      },
      {
        title: "ONAA Archive (archived site)",
        href: "https://web.archive.org/web/20250324022601/https://astrofiz.ro/onaa/",
        note: "res.note.onaa",
        kind: "archive",
        ro: true,
      },
      {
        title: "A problem book in Astronomy and Astrophysics — Aniket Sule",
        note: "res.note.sule",
        kind: "problems",
      },
      {
        title: "Astronomy Olympiads — Vladimir Surdin",
        note: "res.note.surdin",
        kind: "problems",
      },
      {
        title: "Culegerile lui Mihail Sandu",
        note: "res.note.sandu",
        kind: "problems",
        ro: true,
      },
    ],
  },
  {
    slug: "olympiad-books",
    title: "res.s2.title",
    intro: "res.s2.intro",
    items: [
      { title: "Fundamentals of Astronomy — Flavio Salvati", kind: "textbook" },
      {
        title: "Astronomie - Culegere de probleme — Lucia Popa",
        note: "res.note.romanian",
        kind: "problems",
        ro: true,
      },
      {
        title:
          "Culegere de probleme de astronomie si astrofizica pentru olimpiadele nationale si internationale — Marin Dacian Bica",
        note: "res.note.romanian",
        kind: "problems",
        ro: true,
      },
    ],
  },
  {
    slug: "other-books",
    title: "res.s3.title",
    intro: "res.s3.intro",
    items: [
      { title: "Fundamental Astronomy — H. Karttunen et al.", kind: "textbook" },
      { title: "An Introduction to Modern Astrophysics — Caroll & Ostlie", kind: "textbook" },
      { title: "Foundations of Astrophysics — Ryden & Peterson", kind: "textbook" },
      { title: "Introduction to Cosmology — Barbara Ryden", kind: "textbook" },
      { title: "An Introduction to Error Analysis — John R. Taylor", kind: "textbook" }
    ],
  },
];
