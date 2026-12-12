import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageShell } from "@/components/PageShell";
import { useI18n, type TKey } from "@/lib/i18n";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources · Constellio" },
      {
        name: "description",
        content:
          "Hand-picked astronomy olympiad resources, problem books and reading lists for learning observational astronomy.",
      },
      { property: "og:title", content: "Resources · Constellio" },
      {
        property: "og:description",
        content: "Hand-picked astronomy olympiad resources, problem books and reading lists.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Resources,
});

type Kind = "archive" | "problems" | "textbook";

const KIND_LABEL: Record<Kind, TKey> = {
  archive: "res.tag.archive",
  problems: "res.tag.problems",
  textbook: "res.tag.textbook",
};

type Resource = {
  /** "Title — Author": the part after the dash is shown as the byline. */
  title: string;
  href?: string;
  note?: TKey;
  kind: Kind;
  /** Written in Romanian. */
  ro?: boolean;
};

/** Edit the list here; section titles, intros and notes live in src/lib/i18n.tsx. */
const SECTIONS: { title: TKey; intro: TKey; items: Resource[] }[] = [
  {
    title: "res.s1.title",
    intro: "res.s1.intro",
    items: [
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
    title: "res.s3.title",
    intro: "res.s3.intro",
    items: [
      { title: "Fundamental Astronomy — H. Karttunen et al.", kind: "textbook" },
      { title: "An Introduction to Modern Astrophysics — Caroll & Ostlie", kind: "textbook" },
      { title: "Foundations of Astrophysics — Ryden & Peterson", kind: "textbook" },
    ],
  },
];

const ROMAN = ["I", "II", "III", "IV", "V"];

/** Catalogue numbers run on across sections: where each section starts. */
const OFFSETS = SECTIONS.map((_, s) =>
  SECTIONS.slice(0, s).reduce((sum, sec) => sum + sec.items.length, 0),
);

function Resources() {
  const { t } = useI18n();

  return (
    <PageShell title={t("res.title")} intro={t("res.intro")} wide>
      <div className="space-y-20">
        {SECTIONS.map((section, s) => (
          <section key={section.title} aria-labelledby={`res-${s}`}>
            <header className="grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
              <div className="flex items-start gap-4">
                <SectionMarker />
                <div>
                  <p className="eyebrow text-primary/80">§ {ROMAN[s] ?? s + 1}</p>
                  <h2
                    id={`res-${s}`}
                    className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-foreground"
                  >
                    {t(section.title)}
                  </h2>
                </div>
              </div>
              <div className="md:pt-6">
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {t(section.intro)}
                </p>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.14em] text-muted-foreground/60 uppercase">
                  {t("res.entries", { n: section.items.length })}
                </p>
              </div>
            </header>

            <ol className="mt-8 border-t border-white/[0.06]">
              {section.items.map((item, i) => (
                <li key={item.title} className="border-b border-white/[0.06]">
                  <Row item={item} number={OFFSETS[s] + i + 1} />
                </li>
              ))}
            </ol>
          </section>
        ))}

        <aside className="flex gap-4 border-t border-white/[0.06] pt-8">
          <span
            aria-hidden="true"
            className="mt-2 size-1.5 shrink-0 rounded-full bg-baby-blue/70 shadow-[0_0_8px_var(--baby-blue-glow)]"
          />
          <div className="max-w-2xl">
            <h2 className="text-base font-semibold text-foreground">{t("res.more.title")}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {t("res.more.body")}
            </p>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}

function Row({ item, number }: { item: Resource; number: number }) {
  const { t } = useI18n();
  const [name, author] = item.title.split(" — ");
  const body = (
    <>
      <span className="pt-1 font-[family-name:var(--font-mono)] text-xs text-muted-foreground/50 tabular-nums">
        R·{String(number).padStart(2, "0")}
      </span>

      <span className="min-w-0">
        <span
          className={`block text-base leading-snug font-semibold tracking-[-0.01em] text-foreground transition-colors duration-300 md:text-lg ${
            item.href ? "group-hover:text-primary" : ""
          }`}
        >
          {name}
        </span>
        {author ? <span className="mt-1 block text-sm text-baby-blue/70">{author}</span> : null}
        {item.note ? (
          <span className="mt-1.5 block max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {t(item.note)}
          </span>
        ) : null}
        <span className="mt-3 flex flex-wrap gap-2 sm:hidden">
          <Tags item={item} />
        </span>
      </span>

      <span className="hidden items-center gap-2 self-center sm:flex">
        <Tags item={item} />
        <span className="w-5">
          {item.href ? (
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="text-muted-foreground/60 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
            />
          ) : null}
        </span>
      </span>
    </>
  );

  const rowClass =
    "group grid grid-cols-[3rem_1fr] gap-x-4 py-5 transition-colors duration-300 sm:grid-cols-[3.5rem_1fr_auto] sm:px-3";

  return item.href ? (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${rowClass} hover:bg-white/[0.025] focus-visible:bg-white/[0.04] focus-visible:outline-none`}
    >
      {body}
      <span className="sr-only">({t("res.newTab")})</span>
    </a>
  ) : (
    <div className={`${rowClass} hover:bg-white/[0.015]`}>{body}</div>
  );
}

function Tags({ item }: { item: Resource }) {
  const { t } = useI18n();
  const tag =
    "rounded-full border border-white/[0.08] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.12em] text-muted-foreground uppercase";
  return (
    <>
      <span className={tag}>{t(KIND_LABEL[item.kind])}</span>
      {item.ro ? <span className={`${tag} text-baby-blue/70`}>RO</span> : null}
    </>
  );
}

/** A small orbit with a body on it, marking each catalogue section. */
function SectionMarker() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="mt-0.5 size-8 shrink-0">
      <circle cx={16} cy={16} r={13} fill="none" stroke="white" strokeOpacity={0.12} />
      <circle cx={16} cy={16} r={2} fill="oklch(0.84 0.15 76)" />
      <circle cx={25.2} cy={6.8} r={1.6} fill="oklch(0.86 0.07 227)" />
    </svg>
  );
}
