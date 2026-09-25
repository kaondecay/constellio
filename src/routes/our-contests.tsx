import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Sparkles, Tags } from "lucide-react";

import { PageShell } from "@/components/PageShell";
import { MathText } from "@/components/problems/MathText";
import { CONTESTS_INFO, type ContestInfo } from "@/lib/contests";

export const Route = createFileRoute("/our-contests")({
  head: () => ({
    meta: [
      { title: "Our contests · Constellio" },
      {
        name: "description",
        content:
          "OJAA-Sim. and ONAA-Sim., two simulated astronomy olympiads hosted by Constellio: dates, categories and how each contest works.",
      },
      { property: "og:title", content: "Our contests · Constellio" },
      {
        property: "og:description",
        content:
          "OJAA-Sim. and ONAA-Sim., two simulated astronomy olympiads hosted by Constellio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OurContests,
});

function OurContests() {
  return (
    <PageShell
      eyebrow="Compete"
      title="Our contests"
      intro="Two simulated astronomy olympiads, hosted by Constellio."
    >
      <div className="grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-border/40">
        {CONTESTS_INFO.map((contest, index) => (
          <ContestPanel
            key={contest.id}
            contest={contest}
            first={index === 0}
          />
        ))}
      </div>
    </PageShell>
  );
}

function ContestPanel({
  contest,
  first,
}: {
  contest: ContestInfo;
  first: boolean;
}) {
  return (
    <section
      className={first ? "md:px-0 md:pr-10" : "md:px-0 md:pl-10"}
      aria-label={contest.name}
    >
      {/* Logo slot + name */}
      <div className="flex items-center gap-5">
        <LogoSlot logo={contest.logo} name={contest.name} />
        <div className="min-w-0">
          <h2 className="text-3xl font-semibold tracking-tight text-baby-blue">
            {contest.name}
          </h2>
          {contest.short ? (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {contest.short}
            </p>
          ) : null}
        </div>
      </div>

      {/* Dates */}
      <div className="mt-8 rounded-2xl border border-border/50 bg-card/40 p-5 backdrop-blur-sm">
        <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-primary/80">
          <CalendarDays className="size-3.5" aria-hidden="true" />
          Dates
        </div>
        <ul className="mt-3 space-y-1.5">
          {contest.dates.map((date) => (
            <li key={date} className="text-sm text-foreground/90">
              {date}
            </li>
          ))}
        </ul>
      </div>

      {/* Categories */}
      {contest.categories.length > 0 ? (
        <div className="mt-4 rounded-2xl border border-border/50 bg-card/40 p-5 backdrop-blur-sm">
          <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-primary/80">
            <Tags className="size-3.5" aria-hidden="true" />
            Categories
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {contest.categories.map((category) => (
              <li
                key={category}
                className="rounded-full border border-baby-blue/30 bg-baby-blue/5 px-3 py-1 text-xs text-baby-blue/90"
              >
                {category}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Longer description */}
      {contest.description ? (
        <MathText
          text={contest.description}
          className="mt-6 text-sm text-muted-foreground"
        />
      ) : null}
    </section>
  );
}

function LogoSlot({ logo, name }: { logo: string; name: string }) {
  return (
    <div className="relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-baby-blue/40 bg-card/40 sm:size-28">
      {logo ? (
        <img
          src={logo}
          alt={`${name} logo`}
          className="size-full object-contain"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-1.5 text-baby-blue/40">
          <Sparkles className="size-6" aria-hidden="true" />
          <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.24em]">
            Logo
          </span>
        </div>
      )}
    </div>
  );
}
