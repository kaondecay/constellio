import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { IdeaWeb } from "@/components/home/IdeaWeb";
import { PlanetarySystem } from "@/components/home/PlanetarySystem";
import { Starfield } from "@/components/Starfield";
import { Wordmark } from "@/components/Wordmark";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Constellio — astronomy olympiad archive, quizzes & daily puzzles" },
      {
        name: "description",
        content:
          "A dynamic archive of 1,000+ astronomy olympiad problems, organized by chapter and difficulty with worked solutions, plus timed quizzes and daily astronomy games.",
      },
      { property: "og:title", content: "Constellio" },
      {
        property: "og:description",
        content:
          "An astronomy olympiad archive with timed multiple-choice drills and daily sky puzzles.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const textLink =
  "group inline-flex items-center gap-1.5 rounded-full px-1 py-2 text-sm font-medium text-foreground/80 decoration-white/25 underline-offset-[6px] transition hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none";

function Home() {
  const { t } = useI18n();
  // "A living cosmos of challenges — built to be played." The clause after the
  // dash glows warm starlight gold.
  const [lead, echo] = t("home.hero.headline").split(" — ");

  return (
    // The home nav is out of flow (floating below lg, fixed from lg; see
    // SiteNav), so pt-16 keeps the headline and solar system clear of it.
    <main className="relative overflow-x-hidden pt-16">
      <Starfield variant="home" />

      <section className="relative mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 py-14 md:px-8 lg:grid-cols-[45fr_55fr] lg:gap-6 lg:py-10">
        {/* Left: one focal statement, then the actions */}
        <div className="fade-up max-w-xl">
          <h1 className="text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-foreground sm:text-[3.4rem] xl:text-[3.9rem]">
            {lead}
            {echo ? (
              <>
                {" "}
                <span className="text-[#ffc547] [text-shadow:0_0_22px_rgba(255,197,71,0.3)]">
                  — {echo}
                </span>
              </>
            ) : null}
          </h1>

          <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-[family-name:var(--font-display)] text-lg font-medium tracking-tight text-muted-foreground italic sm:text-xl">
              {t("home.hero.only")}
            </span>
            <Wordmark variant="hero" className="text-[4.2rem] sm:text-[5.4rem] xl:text-[6.2rem]" />
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-5">
            <Link
              to="/problem-bank"
              className="group relative inline-flex items-center gap-2 rounded-full border border-[#ffc547]/50 bg-[#ffc547]/[0.10] px-6 py-3 text-sm font-semibold text-[#ffc547] shadow-[0_0_24px_rgba(255,197,71,0.16)] backdrop-blur-sm transition duration-300 hover:border-[#ffc547]/80 hover:bg-[#ffc547]/[0.18] focus-visible:ring-2 focus-visible:ring-[#ffc547]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              {t("home.hero.ctaProblems")}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              {/* "NEW!"-style sticker hanging off the button's lower edge. It is
                  out of flow, so the row's gap-y-5 leaves room for it when the
                  links wrap on narrow screens. */}
              <span className="pointer-events-none absolute right-4 -bottom-3 z-10 -rotate-3 rounded-full bg-[#ffe03a] px-2.5 py-0.5 text-[10px] leading-4 font-extrabold tracking-[0.08em] whitespace-nowrap text-[#1a1300] uppercase shadow-[0_0_0_1.5px_#0b0d17,0_0_16px_rgba(255,224,58,0.55)] transition-transform duration-300 group-hover:-rotate-6">
                {t("home.hero.badge")}
              </span>
            </Link>
            <Link to="/quiz" className={textLink}>
              {t("home.hero.ctaQuiz")}
              <ArrowRight
                size={14}
                className="text-baby-blue/70 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link to="/daily-puzzles" className={textLink}>
              {t("home.hero.ctaGames")}
              <ArrowRight
                size={14}
                className="text-baby-blue/70 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Right: the site as a planetary system */}
        <div className="fade-up [animation-delay:150ms]">
          <PlanetarySystem />
        </div>
      </section>

      {/* Mission: five ideas joined as a constellation */}
      <section
        aria-labelledby="mission-title"
        className="relative mx-auto w-full max-w-6xl px-5 pt-8 pb-28 md:px-8"
      >
        <div className="flex items-center gap-4">
          <p className="eyebrow text-primary/80">{t("home.mission.title")}</p>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent"
          />
        </div>
        <h2
          id="mission-title"
          className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl"
        >
          {t("home.web.title")}
        </h2>
        <div className="mt-14">
          <IdeaWeb />
        </div>
      </section>
    </main>
  );
}
