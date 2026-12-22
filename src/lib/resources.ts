import type { TKey } from "@/lib/i18n";

export type Kind = "archive" | "problems" | "textbook";

export const KIND_LABEL: Record<Kind, TKey> = {
  archive: "res.tag.archive",
  problems: "res.tag.problems",
  textbook: "res.tag.textbook",
};

export type Resource = {
  /**
   * "Title — Author": the part after the dash is shown as the byline. Stable:
   * it is the React key and the search key, so keep it as is once published.
   */
  title: string;
  /**
   * Shown instead of `title`, per language, for a name that is ours rather than
   * a fixed original title (same "Title — Author" form). Original book titles
   * stay in `title` and are marked `ro`.
   */
  label?: TKey;
  /** A website. Books have none: no PDFs or download links in the Books section. */
  href?: string;
  note?: TKey;
  kind: Kind;
  /** Written in Romanian. */
  ro?: boolean;
};

/** A resources section; `slug` is its element id, so `/resources#<slug>` jumps to it. */
export type ResourceSection = {
  slug: ResourceSectionSlug;
  title: TKey;
  intro: TKey;
  items: Resource[];
};

export const RESOURCE_SECTION_SLUGS = ["online-tools", "books"] as const;
export type ResourceSectionSlug = (typeof RESOURCE_SECTION_SLUGS)[number];

/**
 * Retired section slugs, still accepted as `?section=` or `#anchor` and sent to
 * the section that now holds their items. "online-materials" was merged into
 * "online-tools" in Dec 2026; the rest are older names.
 */
export const LEGACY_SECTION: Record<string, ResourceSectionSlug> = {
  "online-materials": "online-tools",
  "olympiad-materials": "online-tools",
  "olympiad-books": "books",
  "other-books": "books",
};

/** The name shown for an item in the current language. */
export function resourceTitle(item: Resource, t: (key: TKey) => string): string {
  return item.label ? t(item.label) : item.title;
}

/** Edit the list here; section titles, intros and notes live in src/lib/i18n.tsx. */
export const SECTIONS: ResourceSection[] = [
  {
    // Websites, archives and papers to read online: every item has a link.
    slug: "online-tools",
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
        label: "res.title.onaa",
        href: "https://web.archive.org/web/20250324022601/https://astrofiz.ro/onaa/",
        note: "res.note.onaa",
        kind: "archive",
        ro: true,
      },
    ],
  },
  {
    // Recommended books only: titles and authors, never a PDF or download link.
    slug: "books",
    title: "res.s2.title",
    intro: "res.s2.intro",
    items: [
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
        label: "res.title.sandu",
        note: "res.note.sandu",
        kind: "problems",
        ro: true,
      },
      {
        title: "Astronomie: Culegere de probleme — Lucia Popa",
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
      { title: "Fundamentals of Astronomy — Flavio Salvati", kind: "textbook" },
      { title: "Fundamental Astronomy — H. Karttunen et al.", kind: "textbook" },
      { title: "An Introduction to Modern Astrophysics — Carroll & Ostlie", kind: "textbook" },
      { title: "Foundations of Astrophysics — Ryden & Peterson", kind: "textbook" },
      { title: "Introduction to Cosmology — Barbara Ryden", kind: "textbook" },
      { title: "An Introduction to Error Analysis — John R. Taylor", kind: "textbook" },
    ],
  },
];
