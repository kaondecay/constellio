import { createFileRoute } from "@tanstack/react-router";

import { PageShell, Card } from "@/components/PageShell";
import { ExternalLink } from "lucide-react";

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
        content:
          "Hand-picked astronomy olympiad resources, problem books and reading lists.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Resources,
});

type Resource = {
  title: string;
  href?: string;
  note?: string;
};

const sections: { title: string; intro: string; items: Resource[] }[] = [
  {
    title: "Strictly olympiad-related",
    intro:
      "These are the go-to places for real competition problems: past IOAA, IAO, USAAAO and ONAA papers, plus the legendary problem collections most Romanian students grow up with.",
    items: [
      {
        title: "Astroarena Olympiads Archive",
        href: "https://astroarena.github.io/astroarena/olympiads/ioaa.html",
        note: "IOAA problems 2007–2019 and IAO problems 1996–2021.",
      },
      {
        title: "USAAAO Past Exams",
        href: "https://usaaao.org/resources/past-exams/",
        note: "USAAAO problems 2014–2026.",
      },
      {
        title: "ONAA Archive (archived site)",
        href:
          "https://web.archive.org/web/20250324022601/https://astrofiz.ro/onaa/",
        note: "ONAA 2003–2018 + 2021.",
      },
      {
        title: "A problem book in Astronomy and Astrophysics — Aniket Sule",
        note: "Covers IOAA 2007–2012.",
      },
      {
        title: "Astronomy Olympiads — Vladimir Surdin",
        note: "Great starting point for IAO preparation.",
      },
      {
        title: "Culegerile lui Mihail Sandu",
        note:
          "Collections of county, national, baraj and international problems spanning most of the last 20 years — the only place to find past Romanian selection baraje.",
      },
    ],
  },
  {
    title: "Other resources made for olympiad preparation",
    intro:
      "Curated books and problem sets written specifically to help students prepare for astronomy olympiads.",
    items: [
      {
        title: "Fundamentals of Astronomy — Flavio Salvati",
      },
      {
        title: "Astronomie - Culegere de probleme — Lucia Popa",
        note: "In Romanian.",
      },
      {
        title:
          "Culegere de probleme de astronomie si astrofizica pentru olimpiadele nationale si internationale — Marin Dacian Bica",
        note: "In Romanian.",
      },
    ],
  },
  {
    title: "Other useful books",
    intro:
      "Classic undergraduate texts that build the conceptual foundation behind the competition problems.",
    items: [
      { title: "Fundamental Astronomy — H. Karttunen et al." },
      { title: "An Introduction to Modern Astrophysics — Caroll & Ostlie" },
      { title: "Foundations of Astrophysics — Ryden & Peterson" },
    ],
  },
];

function Resources() {
  return (
    <PageShell
      eyebrow="Learn"
      title="Resources"
      intro="A friendly, curated starting point for astronomy olympiad study. Start with problems, then dig into the books."
    >
      <div className="space-y-10">
        {sections.map((section) => (
          <section key={section.title} className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {section.title}
            </h2>
            <p className="max-w-2xl text-muted-foreground">{section.intro}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {section.items.map((item) =>
                item.href ? (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-border/50 bg-card/40 p-5 backdrop-blur-sm transition-colors hover:border-primary/30 hover:bg-card/60"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-medium leading-snug text-foreground">
                        {item.title}
                      </span>
                      <ExternalLink
                        className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    {item.note ? (
                      <p className="mt-3 text-sm text-muted-foreground">
                        {item.note}
                      </p>
                    ) : null}
                  </a>
                ) : (
                  <div
                    key={item.title}
                    className="flex flex-col justify-between rounded-2xl border border-border/50 bg-card/40 p-5 backdrop-blur-sm"
                  >
                    <span className="font-medium leading-snug text-foreground">
                      {item.title}
                    </span>
                    {item.note ? (
                      <p className="mt-3 text-sm text-muted-foreground">
                        {item.note}
                      </p>
                    ) : null}
                  </div>
                )
              )}
            </div>
          </section>
        ))}
      </div>

      <Card title="More coming soon">
        We will keep expanding this list with notes, difficulty tags and direct
        links. If you have a favorite resource we should include, let us know
        through the Contact page.
      </Card>
    </PageShell>
  );
}
