import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState, type CSSProperties } from "react";

import { IdeaWeb } from "@/components/home/IdeaWeb";
import {
  HERO_FADE_MS,
  PlanetarySystem,
  type IntroLanding,
} from "@/components/home/PlanetarySystem";
import { Starfield } from "@/components/Starfield";
import { Wordmark } from "@/components/Wordmark";
import { useAuthUser } from "@/hooks/use-auth-user";
import { useI18n } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/") },
      { title: "Constellio: astronomy olympiad archive, quizzes & daily puzzles" },
      {
        name: "description",
        content:
          "A dynamic archive of 1,500+ astronomy olympiad problems, organized by chapter and difficulty with worked solutions, plus timed quizzes and daily astronomy games.",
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
// One gold (#ffc547) throughout: a faint top-lit gradient fill, an inner
// highlight on the upper edge and a warm halo that swells on hover. Sizes are
// kept out of the base so the larger closing button never fights it.
const goldBase =
  "group relative inline-flex items-center rounded-full border border-[#ffc547]/55 bg-[linear-gradient(180deg,rgba(255,213,120,0.2),rgba(255,197,71,0.07))] font-semibold text-[#ffc547] shadow-[inset_0_1px_0_rgba(255,236,180,0.32),0_0_26px_rgba(255,197,71,0.18)] backdrop-blur-sm transition duration-300 hover:border-[#ffc547]/90 hover:bg-[linear-gradient(180deg,rgba(255,213,120,0.28),rgba(255,197,71,0.12))] hover:shadow-[inset_0_1px_0_rgba(255,236,180,0.45),0_0_38px_rgba(255,197,71,0.3)] focus-visible:ring-2 focus-visible:ring-[#ffc547]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";
const goldPill = `${goldBase} gap-2 px-6 py-3 text-sm`;
const goldPillLarge = `${goldBase} gap-2 px-7 py-3.5 text-[15px]`;

// Ghost pill for the secondary hero actions: same height and geometry as the
// gold primary pill (border + py-3 + text-sm), but a hairline border and a
// faint fill so it reads as a button without competing with the gold one.
const ghostPill =
  "group inline-flex items-center gap-2 rounded-full border border-sky-200/15 bg-white/[0.03] px-4 py-3 text-sm font-medium whitespace-nowrap text-slate-100/90 backdrop-blur-sm transition duration-300 hover:border-sky-200/40 hover:bg-white/[0.06] hover:text-slate-50 focus-visible:ring-2 focus-visible:ring-sky-200/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";

/** Four-point starlight glint, used as a small gold accent. */
function Glint({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className={className} fill="currentColor">
      <path d="M6 0 C6.4 4.2 7.8 5.6 12 6 C7.8 6.4 6.4 7.8 6 12 C5.6 7.8 4.2 6.4 0 6 C4.2 5.6 5.6 4.2 6 0 Z" />
    </svg>
  );
}

function Home() {
  const { t } = useI18n();
  // "A living cosmos of challenges — built to be played." The clause after the
  // dash glows warm starlight gold.
  // "Lead, echo.": the part after the first comma is set in gold.
  const headline = t("home.hero.headline");
  const cut = headline.indexOf(", ");
  const lead = cut < 0 ? headline : headline.slice(0, cut + 1);
  const echo = cut < 0 ? "" : headline.slice(cut + 2);
  // The hero stays invisible while the large sun sweeps up past the left
  // column and fades in as the sun settles, from t = 0.58 to 1 of the 3.1 s
  // entrance (~1.3 s). "static": no entrance (reduced motion).
  const [hero, setHero] = useState<"hold" | IntroLanding>("hold");
  // Stable, so the memoised PlanetarySystem never re-renders because of it.
  const onLanded = useCallback((how: IntroLanding) => setHero(how), []);
  // Server HTML: `intro-hold-lg` (CSS failsafe if JS never runs). Mounted:
  // `intro-wait-lg`, lifted by PlanetarySystem once the page has settled.
  // Both hide the hero from lg up only: on stacked layouts the hero sits
  // above the (scroll-gated) system and shows at once.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const heroClass =
    hero === "hold"
      ? mounted
        ? "intro-wait-lg"
        : "intro-hold-lg"
      : hero === "settle"
        ? "opacity-100 transition-opacity ease-out"
        : "";

  return (
    // The home nav is out of flow (floating below lg, fixed from lg; see
    // SiteNav), so pt-16 keeps the headline and solar system clear of it.
    // overflow-clip (both axes, no scroll container): the entrance starts
    // the sun and planets far off-screen, and overflow-x-hidden would make
    // overflow-y compute to auto, so main itself could flash a scrollbar.
    <main className="relative overflow-clip pt-16">
      <Starfield variant="home" />

      <section className="relative mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 py-14 md:px-8 lg:grid-cols-[45fr_55fr] lg:gap-6 xl:grid-cols-[47fr_53fr] lg:py-10">
        {/* Left: headline, signature, one-line lede, actions. Everything sits
            on one left edge so the lede and the buttons line up. */}
        <div
          className={`${heroClass} max-w-xl`}
          style={hero === "settle" ? { transitionDuration: `${HERO_FADE_MS}ms` } : undefined}
        >
          <h1 className="text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-foreground sm:text-[3.4rem] xl:text-[3.9rem]">
            {lead}
            {echo ? (
              <>
                {" "}
                <span className="text-[#ffc547] [text-shadow:0_0_18px_rgba(255,197,71,0.38),0_0_52px_rgba(255,170,40,0.2)]">
                  {echo}
                </span>
              </>
            ) : null}
          </h1>

          <p className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-[family-name:var(--font-display)] text-lg font-medium tracking-tight text-muted-foreground italic sm:text-xl">
              {t("home.hero.only")}
            </span>
            <Wordmark variant="hero" className="text-[4.2rem] sm:text-[5.4rem] xl:text-[6.2rem]" />
          </p>

          {/* Says plainly what the site is: the headline alone never names
              astronomy or the olympiads. A short gold rule ties it to the
              gold of the headline and the primary button. */}
          <div className="mt-5 flex max-w-[30rem] items-start gap-3.5">
            <span
              aria-hidden="true"
              className="mt-[0.7rem] h-px w-6 shrink-0 bg-gradient-to-r from-[#ffc547]/80 to-[#ffc547]/10"
            />
            <p className="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              {t("home.hero.lede")}
            </p>
          </div>

          {/* One line from md up (single-column md, and the xl half-column,
              widened to 47fr for it); w-max lets it spill into the column gap
              rather than wrap. Phones, and the narrow lg half-column
              (1024-1279px, where one line would run into the planets), wrap
              instead: the secondary pills share a group so they drop below
              the primary together, and gap-y-6 clears the sticker hanging off
              the primary's lower edge. */}
          <div className="mt-9 flex flex-wrap items-center gap-x-2.5 gap-y-6 md:w-max md:flex-nowrap lg:w-auto lg:flex-wrap xl:w-max xl:flex-nowrap">
            <Link to="/problem-bank" className={goldPill}>
              {t("home.hero.ctaProblems")}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              {/* "NEW!"-style sticker hanging off the button's lower edge, in
                  the same gold as the button. Out of flow, so the row's gap-y-6
                  leaves room for it when the links wrap on narrow screens. */}
              <span className="pointer-events-none absolute right-4 -bottom-3 z-10 inline-flex -rotate-3 items-center gap-1 rounded-full bg-[linear-gradient(135deg,#ffe7a6,#ffc547_60%,#f3a92c)] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[9.5px] leading-4 font-bold tracking-[0.12em] whitespace-nowrap text-[#1a1300] uppercase shadow-[0_0_0_1.5px_#0b0d17,0_0_14px_rgba(255,197,71,0.5)] transition-transform duration-300 group-hover:-rotate-6">
                <Glint className="size-2" />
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
        {/* No fade here: the entrance in PlanetarySystem reveals it. */}
        <div>
          <PlanetarySystem onLanded={onLanded} />
        </div>
      </section>

      {/* Mission: five ideas joined as a constellation */}
      <section
        aria-labelledby="mission-title"
        className="relative mx-auto w-full max-w-6xl px-5 pt-10 pb-16 md:px-8 lg:pb-12"
      >
        <div className="flex items-center gap-4">
          <Glint className="size-2.5 text-[#ffc547]/80" />
          <p className="eyebrow text-primary/80">{t("home.mission.title")}</p>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-[#ffc547]/30 via-white/10 to-transparent"
          />
        </div>
        <h2
          id="mission-title"
          className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-[2.6rem] md:leading-[1.1]"
        >
          {t("home.web.title")}
        </h2>
        <div className="mt-12 lg:mt-16">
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
 *
 * Open sky, no card: a gold orbit arc with a few stars rises over the
 * headline, and a soft starlight glow sits behind the button.
 */
function AccountCta() {
  const { t } = useI18n();
  const { user, ready } = useAuthUser();
  const signedIn = ready && user !== null;

  return (
    <section
      aria-labelledby="account-cta"
      className={`relative mx-auto flex w-full max-w-6xl flex-col items-center px-5 pt-16 pb-20 text-center transition-opacity duration-500 md:px-8 md:pt-20 md:pb-24 ${
        ready ? "opacity-100" : "invisible opacity-0"
      }`}
    >
      <CtaSky />

      <p className="relative flex items-center gap-3 text-[#ffc547]/85">
        <span
          aria-hidden="true"
          className="h-px w-8 bg-gradient-to-r from-transparent to-[#ffc547]/60 sm:w-12"
        />
        <Glint className="size-2.5" />
        <span className="eyebrow">
          {signedIn ? t("home.account.titleIn") : t("home.account.title")}
        </span>
        <Glint className="size-2.5" />
        <span
          aria-hidden="true"
          className="h-px w-8 bg-gradient-to-l from-transparent to-[#ffc547]/60 sm:w-12"
        />
      </p>

      <h2
        id="account-cta"
        className="relative mt-4 max-w-2xl text-2xl leading-[1.15] font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-3xl"
      >
        {signedIn ? t("home.account.headlineIn") : t("home.account.headline")}
      </h2>

      <p className="relative mt-3 max-w-lg text-[15px] leading-relaxed text-pretty text-muted-foreground">
        {signedIn ? t("home.account.noteIn") : t("home.account.note")}
      </p>

      <div className="relative mt-7">
        {/* Starlight pooled behind the button. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-20 w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,197,71,0.11),rgba(255,197,71,0.03)_55%,transparent)] blur-md"
        />
        {signedIn ? (
          <Link to="/problem-bank" className={goldPillLarge}>
            {t("home.account.continue")}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : (
          // Opens the form on "Create an account", not on "Welcome back".
          <Link to="/quiz" search={{ mode: "up" }} className={goldPillLarge}>
            {t("home.account.cta")}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </section>
  );
}

/** Background linework for the closing CTA: an orbit arc, stars, a glow. */
function CtaSky() {
  // Stars on the arc (centre 500,330, radii 460 x 250), drawn in viewBox units.
  const stars = [
    { x: 92, y: 212, r: 1.8 },
    { x: 262, y: 116, r: 2.4 },
    { x: 738, y: 116, r: 1.6 },
    { x: 905, y: 211, r: 2.1 },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Warm glow behind the headline. */}
      <div className="absolute top-[20%] left-1/2 h-48 w-[min(36rem,100%)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,190,80,0.06),transparent)]" />
      <svg
        viewBox="0 0 1000 360"
        preserveAspectRatio="xMidYMin meet"
        className="absolute top-4 left-1/2 w-[min(42rem,120%)] max-w-none -translate-x-1/2 md:top-2"
      >
        <defs>
          <linearGradient id="cta-arc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffc547" stopOpacity="0" />
            <stop offset="0.22" stopColor="#ffc547" stopOpacity="0.32" />
            <stop offset="0.5" stopColor="#fef3c7" stopOpacity="0.38" />
            <stop offset="0.78" stopColor="#ffc547" stopOpacity="0.32" />
            <stop offset="1" stopColor="#ffc547" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="cta-star">
            <stop offset="0" stopColor="#fff6dc" />
            <stop offset="0.35" stopColor="#ffc547" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffc547" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Main orbit and a faint dashed inner orbit. */}
        <path
          d="M 40 330 A 460 250 0 0 1 960 330"
          fill="none"
          stroke="url(#cta-arc)"
          strokeWidth="1"
        />
        <path
          d="M 130 330 A 370 196 0 0 1 870 330"
          fill="none"
          stroke="url(#cta-arc)"
          strokeOpacity="0.4"
          strokeWidth="0.8"
          strokeDasharray="2 7"
        />
        {/* Two short constellation strokes off the arc. */}
        <path
          d="M 262 116 L 214 52 L 158 70"
          fill="none"
          stroke="#ffc547"
          strokeOpacity="0.18"
          strokeWidth="0.8"
        />
        <path
          d="M 738 116 L 800 66"
          fill="none"
          stroke="#ffc547"
          strokeOpacity="0.16"
          strokeWidth="0.8"
        />
        {[
          { x: 214, y: 52 },
          { x: 158, y: 70 },
          { x: 800, y: 66 },
        ].map((p) => (
          <circle key={`${p.x}`} cx={p.x} cy={p.y} r={1.2} fill="#fef3c7" fillOpacity={0.6} />
        ))}
        {stars.map((s, i) => (
          <g key={s.x}>
            <circle cx={s.x} cy={s.y} r={s.r * 4} fill="url(#cta-star)" opacity={0.45} />
            <circle
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="#fff6dc"
              className="twinkle"
              style={
                {
                  "--o": 1,
                  "--d": "5.5s",
                  "--delay": `${i * 1.3}s`,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                } as CSSProperties
              }
            />
          </g>
        ))}
        {/* The arc's apex: a four-point glint. */}
        <path
          d="M500 66 C501.4 76 504 78.6 514 80 C504 81.4 501.4 84 500 94 C498.6 84 496 81.4 486 80 C496 78.6 498.6 76 500 66 Z"
          fill="#ffe7a6"
          className="mark-glow"
        />
      </svg>
    </div>
  );
}
