import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { PageShell } from "@/components/PageShell";
import { MathText } from "@/components/problems/MathText";
import { CONTESTS_INFO, type ContestInfo } from "@/lib/contests";
import { useI18n, type TKey } from "@/lib/i18n";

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
        content: "OJAA-Sim. and ONAA-Sim., two simulated astronomy olympiads hosted by Constellio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OurContest,
});

/** Label above each contest, in page order. */
const STOPS: TKey[] = ["contests.stop.1", "contests.stop.2"];

function OurContest() {
  const { t } = useI18n();
  return (
    <PageShell title={t("contests.title")} intro={t("contests.intro")} wide>
      {/* A celestial atlas: each contest is a plate on one orbital timeline. */}
      <div className="relative pt-6">
        <span
          aria-hidden="true"
          className="absolute top-8 bottom-0 left-3 w-px -translate-x-1/2 bg-gradient-to-b from-baby-blue/30 via-white/10 to-transparent md:left-4"
        />
        <ol className="space-y-24 md:space-y-32">
          {CONTESTS_INFO.map((contest, index) => (
            <Plate key={contest.id} contest={contest} index={index} />
          ))}
        </ol>
      </div>
    </PageShell>
  );
}

function Plate({ contest, index }: { contest: ContestInfo; index: number }) {
  const { t, lang } = useI18n();
  const name = contest.name[lang];
  const short = contest.short[lang];
  const dates = contest.dates[lang];
  const categories = contest.categories[lang];
  const description = contest.description[lang];
  const featured = index === 0;
  const flipped = index % 2 === 1;

  return (
    <li className="relative pl-10 md:pl-16" aria-label={name}>
      <OrbitNode />
      <p className="eyebrow text-primary/80">
        {STOPS[index] ? t(STOPS[index]) : t("contests.stop.n", { n: index + 1 })}
        <span className="text-muted-foreground/50"> · {contest.id}</span>
      </p>

      <div
        className={`mt-6 grid items-center gap-10 md:gap-14 ${
          flipped ? "md:grid-cols-[1fr_1.1fr]" : "md:grid-cols-[1.15fr_1fr]"
        }`}
      >
        <figure className={flipped ? "md:order-2" : ""}>
          <LogoPlate logo={contest.logo} name={name} alt={t("contests.logo", { name })} />
        </figure>

        <div className="min-w-0">
          <h2
            className={`font-semibold tracking-[-0.03em] text-foreground ${
              featured ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl"
            }`}
          >
            {name}
          </h2>
          {short ? (
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{short}</p>
          ) : null}

          <dl className="mt-8">
            <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-white/[0.06] py-4">
              <dt className="eyebrow pt-0.5 text-muted-foreground">{t("contests.when")}</dt>
              <dd className="space-y-1 text-sm text-foreground/85">
                {dates.length ? (
                  dates.map((date) => <p key={date}>{date}</p>)
                ) : (
                  <p>{t("contests.tbd")}</p>
                )}
              </dd>
            </div>
            {categories.length ? (
              <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-b border-white/[0.06] py-4">
                <dt className="eyebrow pt-0.5 text-muted-foreground">{t("contests.rounds")}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/85">
                    {categories.map((category) => (
                      <li key={category} className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full border border-baby-blue/60"
                        />
                        {category}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>

      {description ? (
        <MathText
          text={description}
          className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground"
        />
      ) : null}
    </li>
  );
}

/** A node on the timeline: a small orbit with a gold body. */
function OrbitNode() {
  return (
    <span
      aria-hidden="true"
      className="absolute top-0 left-0 grid size-6 place-items-center rounded-full border border-baby-blue/35 bg-background md:size-8"
    >
      <span className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--gold-glow)]" />
    </span>
  );
}

/** Feathers the image edges so the logo's near-black backdrop has no visible rim. */
const EDGE_FEATHER: CSSProperties = {
  maskImage:
    "linear-gradient(to right, transparent, black 7%, black 93%, transparent), linear-gradient(to bottom, transparent, black 9%, black 91%, transparent)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 7%, black 93%, transparent), linear-gradient(to bottom, transparent, black 9%, black 91%, transparent)",
  WebkitMaskComposite: "source-in",
};

/** The contest logo floating in a pair of tilted orbits. */
function LogoPlate({ logo, name, alt }: { logo: string; name: string; alt: string }) {
  return (
    <div className="relative mx-auto flex aspect-[2/1] w-full max-w-xl items-center justify-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 200"
        className="absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        <g transform="rotate(-10 200 100)">
          <ellipse cx="200" cy="100" rx="196" ry="74" stroke="white" strokeOpacity="0.07" />
          <ellipse
            cx="200"
            cy="100"
            rx="160"
            ry="54"
            stroke="oklch(0.86 0.07 227)"
            strokeOpacity="0.12"
            strokeDasharray="2 5"
          />
          <circle cx="396" cy="100" r="3" fill="oklch(0.84 0.15 76)" fillOpacity="0.8" />
        </g>
      </svg>
      {logo ? (
        // Logos are neon artwork on black: `screen` drops the black into the sky.
        <img
          src={logo}
          alt={alt}
          className="relative max-h-full w-[82%] object-contain mix-blend-screen"
          style={EDGE_FEATHER}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      ) : (
        <span className="relative font-[family-name:var(--font-display)] text-3xl font-semibold text-foreground/70">
          {name}
        </span>
      )}
    </div>
  );
}
