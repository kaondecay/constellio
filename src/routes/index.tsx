import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { IdeaWeb } from "@/components/home/IdeaWeb";
import { PlanetarySystem } from "@/components/home/PlanetarySystem";
import { Starfield } from "@/components/Starfield";
import { Wordmark } from "@/components/Wordmark";
import { useAuthUser } from "@/hooks/use-auth-user";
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

// Gold pill for the primary actions (Explore Problem Bank, Create account).
const goldPill =
  "group relative inline-flex items-center gap-2 rounded-full border border-[#ffc547]/50 bg-[#ffc547]/[0.10] px-6 py-3 text-sm font-semibold text-[#ffc547] shadow-[0_0_24px_rgba(255,197,71,0.16)] backdrop-blur-sm transition duration-300 hover:border-[#ffc547]/80 hover:bg-[#ffc547]/[0.18] focus-visible:ring-2 focus-visible:ring-[#ffc547]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";

// Ghost pill for the secondary hero actions: same height and geometry as the
// gold primary pill (border + py-3 + text-sm), but a hairline border and a
// faint fill so it reads as a button without competing with the gold one.
const ghostPill =
  "group inline-flex items-center gap-2 rounded-full border border-sky-200/15 bg-white/[0.03] px-4 py-3 text-sm font-medium whitespace-nowrap text-slate-100/90 backdrop-blur-sm transition duration-300 hover:border-sky-200/40 hover:bg-white/[0.06] hover:text-slate-50 focus-visible:ring-2 focus-visible:ring-sky-200/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";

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

      <section className="relative mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 py-14 md:px-8 lg:grid-cols-[45fr_55fr] lg:gap-6 xl:grid-cols-[47fr_53fr] lg:py-10">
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

          {/* Says plainly what the site is: the headline alone never names
              astronomy or the olympiads. */}
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            {t("home.hero.lede")}
          </p>

          {/* One line from md up (single-column md, and the xl half-column,
              widened to 47fr for it); w-max lets it spill into the column gap
              rather than wrap. Phones, and the narrow lg half-column
              (1024-1279px, where one line would run into the planets), wrap
              instead: the secondary pills share a group so they drop below
              the primary together, and gap-y-6 clears the sticker hanging off
              the primary's lower edge. */}
          <div className="mt-10 flex flex-wrap items-center gap-x-2.5 gap-y-6 md:w-max md:flex-nowrap lg:w-auto lg:flex-wrap xl:w-max xl:flex-nowrap">
            <Link to="/problem-bank" className={goldPill}>
              {t("home.hero.ctaProblems")}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              {/* "NEW!"-style sticker hanging off the button's lower edge. It is
                  out of flow, so the row's gap-y-6 leaves room for it when the
                  links wrap on narrow screens. */}
              <span className="pointer-events-none absolute right-4 -bottom-3 z-10 -rotate-3 rounded-full bg-[#ffe03a] px-2.5 py-0.5 text-[10px] leading-4 font-extrabold tracking-[0.08em] whitespace-nowrap text-[#1a1300] uppercase shadow-[0_0_0_1.5px_#0b0d17,0_0_16px_rgba(255,224,58,0.55)] transition-transform duration-300 group-hover:-rotate-6">
                {t("home.hero.badge")}
              </span>
            </Link>
            <div className="flex flex-wrap items-center gap-2.5 md:flex-nowrap lg:flex-wrap xl:flex-nowrap">
              <Link to="/quiz" className={ghostPill}>
                {t("home.hero.ctaQuiz")}
                <ArrowRight
                  size={16}
                  className="text-slate-100/60 transition duration-300 group-hover:translate-x-0.5 group-hover:text-slate-100/90"
                />
              </Link>
              <Link to="/daily-puzzles" className={ghostPill}>
                {t("home.hero.ctaGames")}
                <ArrowRight
                  size={16}
                  className="text-slate-100/60 transition duration-300 group-hover:translate-x-0.5 group-hover:text-slate-100/90"
                />
              </Link>
            </div>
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
        className="relative mx-auto w-full max-w-6xl px-5 pt-8 pb-10 md:px-8"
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

      <AccountCta />
    </main>
  );
}

/**
 * Closing call to action: create an account (or log in) to keep progress.
 * Signed-in visitors get a way back to the problems instead. Held invisible
 * until the session is known, so the wrong button never flashes.
 */
function AccountCta() {
  const { t } = useI18n();
  const { user, ready } = useAuthUser();
  const signedIn = ready && user !== null;

  return (
    <section
      aria-labelledby="account-cta"
      className={`relative mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-28 text-center transition-opacity duration-500 md:px-8 ${
        ready ? "opacity-100" : "invisible opacity-0"
      }`}
    >
      <h2 id="account-cta" className="sr-only">
        {signedIn ? t("home.account.titleIn") : t("home.account.title")}
      </h2>
      {signedIn ? (
        <Link to="/problem-bank" className={goldPill}>
          {t("home.account.continue")}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : (
        // Opens the form on "Create an account", not on "Welcome back".
        <Link to="/quiz" search={{ mode: "up" }} className={goldPill}>
          {t("home.account.cta")}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
      <p className="mt-4 max-w-md text-[13px] leading-relaxed text-muted-foreground">
        {signedIn ? t("home.account.noteIn") : t("home.account.note")}
      </p>
    </section>
  );
}
