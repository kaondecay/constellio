import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { PageShell } from "@/components/PageShell";
import { MathText } from "@/components/problems/MathText";
import { btnGhost, btnPrimary, focusRing, linkBtn, mono } from "@/components/quiz/styles";
import { contestStyle } from "@/lib/contestStyle";
import { CONTESTS_INFO, type ContestInfo } from "@/lib/contests";
import { useI18n, type TKey } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/our-contests")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/our-contests") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/our-contests") },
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

/** OJAA or ONAA, read from the file name (`ojaa-sim.md` → OJAA). */
function officialCode(contest: ContestInfo) {
  return contest.id.split("-")[0].toUpperCase();
}

const STAGE_KEY: Record<string, TKey> = {
  OJAA: "contests.stage.ojaa",
  ONAA: "contests.stage.onaa",
};

const nudge = "size-4 transition-transform duration-200 group-hover:translate-x-0.5";

function OurContest() {
  const { t } = useI18n();
  return (
    <PageShell
      eyebrow={t("contests.eyebrow")}
      title={t("contests.title")}
      intro={t("contests.intro")}
      wide
    >
      {/* A celestial atlas: each contest is a plate on one orbital timeline. */}
      <div className="relative pt-6">
        <span
          aria-hidden="true"
          className="absolute top-8 bottom-0 left-3 w-px -translate-x-1/2 bg-gradient-to-b from-baby-blue/30 via-white/10 to-transparent md:left-4"
        />
        <ol className="space-y-24 md:space-y-32">
          {CONTESTS_INFO.map((contest, index) => (
            <Plate key={contest.id} contest={contest} index={index} total={CONTESTS_INFO.length} />
          ))}
        </ol>
      </div>

      <UntilNext />
    </PageShell>
  );
}

function Plate({ contest, index, total }: { contest: ContestInfo; index: number; total: number }) {
  const { t, lang } = useI18n();
  const name = contest.name[lang];
  const short = contest.short[lang];
  const dates = contest.dates[lang];
  const categories = contest.categories[lang];
  const description = contest.description[lang];
  const featured = index === 0;
  const flipped = index % 2 === 1;
  const code = officialCode(contest);
  const stageKey = STAGE_KEY[code];
  const badge = contestStyle(code).badge;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <li
      id={`contest-${contest.id}`}
      className="relative scroll-mt-24 pl-10 md:pl-16"
      aria-label={name}
    >
      <OrbitNode />
      <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className={`${mono} text-[11px] tracking-[0.2em] text-primary/80 tabular-nums`}>
          {pad(index + 1)}
          <span className="text-muted-foreground/45"> / {pad(total)}</span>
        </span>
        <span aria-hidden="true" className="h-px w-6 bg-white/[0.12]" />
        <span
          className={`inline-flex items-center rounded-full border px-2 py-0.5 ${mono} text-[10.5px] tracking-[0.12em] ${badge}`}
        >
          {code}
        </span>
        {stageKey ? (
          <span className="eyebrow text-muted-foreground">
            {t("contests.sim")} · {t(stageKey)}
          </span>
        ) : null}
      </p>

      <div
        className={`mt-6 grid items-center gap-10 md:gap-14 ${
          flipped ? "md:grid-cols-[1fr_1.1fr]" : "md:grid-cols-[1.15fr_1fr]"
        }`}
      >
        <figure className={flipped ? "md:order-2" : ""}>
          <LogoPlate
            logo={contest.logo}
            name={name}
            alt={t("contests.logo", { name })}
            // ONAA-Sim.'s planet is celestial blue, OJAA-Sim.'s gold.
            planet={contest.id.startsWith("onaa") ? "var(--baby-blue)" : "oklch(0.84 0.15 76)"}
            // Every other plate starts half an orbit ahead, so they never move in step.
            phase={index % 2 === 1 ? 0.5 : 0}
          />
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
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              {short}
            </p>
          ) : null}

          <dl className="mt-8 border-b border-white/[0.06]">
            <Readout label={t("contests.when")}>
              {dates.length ? (
                dates.map((date) => (
                  <p key={date} className="leading-relaxed">
                    {date}
                  </p>
                ))
              ) : (
                <p>{t("contests.tbd")}</p>
              )}
            </Readout>
            {categories.length ? (
              <Readout label={t("contests.rounds")}>
                <ol className="space-y-2">
                  {categories.map((category, i) => (
                    <li key={category} className="flex items-baseline gap-3">
                      <span
                        aria-hidden="true"
                        className={`${mono} w-5 shrink-0 text-[11px] text-baby-blue/70 tabular-nums`}
                      >
                        {pad(i + 1)}
                      </span>
                      {category}
                    </li>
                  ))}
                </ol>
              </Readout>
            ) : null}
          </dl>

          {stageKey ? (
            <div className="mt-8">
              <p className="eyebrow text-muted-foreground">{t("contests.prepare")}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/problem-bank" search={{ contest: code }} className={btnPrimary}>
                  {t("contests.pastPapers", { code })}
                  <ArrowRight aria-hidden="true" className={nudge} />
                </Link>
                <Link to="/quiz" search={{ tab: "practice" }} className={btnGhost}>
                  {t("contests.practiceTest")}
                  <ArrowRight aria-hidden="true" className={nudge} />
                </Link>
              </div>
            </div>
          ) : null}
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

/** One line of a plate's observing log: mono label, then the value. */
function Readout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-white/[0.06] py-4">
      <dt className="eyebrow pt-0.5 text-muted-foreground">{label}</dt>
      <dd className="space-y-1 text-sm text-foreground/85">{children}</dd>
    </div>
  );
}

/** Closing: dates are still TBA, so point to the archive and to Contact. */
function UntilNext() {
  const { t } = useI18n();
  return (
    <section
      aria-label={t("contests.next.label")}
      className="mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/[0.08] pt-8 md:mt-24"
    >
      <p className="eyebrow text-muted-foreground">{t("contests.next.label")}</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link to="/problem-bank" search={{ contest: "OJAA,ONAA" }} className={btnGhost}>
          {t("contests.next.bank")}
          <ArrowRight aria-hidden="true" className={nudge} />
        </Link>
        <Link to="/contact" className={linkBtn}>
          {t("contests.next.contact")}
        </Link>
      </div>
    </section>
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

/** Seconds per revolution; the same for every plate, so the planets keep their spacing. */
const ORBIT_SECONDS = 72;
/** The outer orbit (rx 196, ry 74 around 200,100) as a path, starting at its right end. */
const ORBIT_PATH = "M396,100 A196,74 0 1,1 4,100 A196,74 0 1,1 396,100";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * The contest logo floating in a pair of tilted orbits. A small planet
 * revolves along the outer orbit; the orbit SVG sits under the logo (z-0 vs
 * z-10), so the planet always passes behind it. With reduced motion it rests
 * at its starting point.
 */
function LogoPlate({
  logo,
  name,
  alt,
  planet,
  phase,
}: {
  logo: string;
  name: string;
  alt: string;
  /** Planet colour (CSS). */
  planet: string;
  /** Starting point as a fraction of one revolution (0–1). */
  phase: number;
}) {
  const reduced = usePrefersReducedMotion();
  // A negative begin starts the motion part-way round, so plates stay out of phase.
  const begin = `${-(phase * ORBIT_SECONDS).toFixed(2)}s`;
  const rest = phase === 0.5 ? { cx: 4, cy: 100 } : { cx: 396, cy: 100 };
  return (
    <div className="relative mx-auto flex aspect-[2/1] w-full max-w-xl items-center justify-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 200"
        className="absolute inset-0 z-0 h-full w-full overflow-visible"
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
          {reduced ? (
            <circle {...rest} r="3" style={{ fill: planet }} fillOpacity="0.85" />
          ) : (
            <circle cx="0" cy="0" r="3" style={{ fill: planet }} fillOpacity="0.85">
              <animateMotion
                dur={`${ORBIT_SECONDS}s`}
                begin={begin}
                repeatCount="indefinite"
                path={ORBIT_PATH}
              />
            </circle>
          )}
        </g>
      </svg>
      {logo ? (
        // Logos are glowing artwork on pure #000000: `screen` drops the black
        // into the sky, so the edges stay crisp with no mask or box.
        <img
          src={logo}
          alt={alt}
          className="relative z-10 max-h-full w-[82%] object-contain mix-blend-screen"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      ) : (
        <span className="relative z-10 font-[family-name:var(--font-display)] text-3xl font-semibold text-foreground/70">
          {name}
        </span>
      )}
    </div>
  );
}
