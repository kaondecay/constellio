import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useState, type MouseEventHandler } from "react";

import { CelestialMark } from "@/components/CelestialMark";
import { GlobalSearch } from "@/components/GlobalSearch";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Wordmark } from "@/components/Wordmark";
import { useAuthUser } from "@/hooks/use-auth-user";
import { useReturnTo } from "@/hooks/use-return-to";
import { useI18n, type TKey } from "@/lib/i18n";
import { OLYMPIADS, type Olympiad } from "@/lib/problems";

/** `hash` jumps to that element id on the page (the router scrolls it into view). */
type SubLink = { key: TKey; to: string; search?: Record<string, string>; hash?: string };
type NavLink = { to: string; key: TKey; items?: SubLink[] };

/** A label per olympiad: one added to the bank without it fails to compile. */
const OLYMPIAD_KEYS: Record<Olympiad, TKey> = {
  IOAA: "nav.contest.ioaa",
  "IOAA Jr.": "nav.contest.ioaajr",
  USAAAO: "nav.contest.usaaao",
  ONAA: "nav.contest.onaa",
  OJAA: "nav.contest.ojaa",
};

/**
 * Header links. Contact and Meet the team live in the footer (SiteFooter).
 * Sub-links open a page pre-set by its URL: a daily puzzle, a quiz tab, a
 * contest filter on the problem bank, or a resources section (by anchor).
 */
const LINKS: NavLink[] = [
  {
    to: "/problem-bank",
    key: "nav.problems",
    items: OLYMPIADS.map((contest) => ({
      key: OLYMPIAD_KEYS[contest],
      to: "/problem-bank",
      search: { contest },
    })),
  },
  {
    to: "/quiz",
    key: "nav.news",
    items: [
      { key: "nav.quiz.practice", to: "/quiz", search: { tab: "practice" } },
      { key: "nav.quiz.rated", to: "/quiz", search: { tab: "rated" } },
    ],
  },
  {
    to: "/daily-puzzles",
    key: "nav.daily",
    items: [
      { key: "nav.daily.constellio", to: "/daily-puzzles/constellio" },
      { key: "nav.daily.messier", to: "/daily-puzzles/messier-of-the-day" },
    ],
  },
  {
    to: "/sky-gym",
    key: "nav.gym",
    items: [
      { key: "nav.gym.constellations", to: "/sky-gym/constellations" },
      { key: "nav.gym.messiers", to: "/sky-gym/messiers" },
    ],
  },
  { to: "/our-contests", key: "nav.contest" },
  {
    to: "/resources",
    key: "nav.resources",
    items: [
      { key: "nav.res.tools", to: "/resources", hash: "online-tools" },
      { key: "nav.res.books", to: "/resources", hash: "books" },
    ],
  },
];

/** Added to every /quiz link: `returnTo` while signed out, else nothing. */
type QuizSearch = { returnTo?: string };

/**
 * The header's Quizzes links are also how a signed-out visitor reaches the
 * sign-in form, so they remember the page to come back to. Never when signed
 * in: /quiz would bounce straight back.
 */
function useQuizSearch(): QuizSearch {
  const { user, ready } = useAuthUser();
  const returnTo = useReturnTo();
  return ready && !user && returnTo ? { returnTo } : {};
}

function searchFor(to: string, search: Record<string, string> | undefined, quiz: QuizSearch) {
  return to === "/quiz" ? { ...search, ...quiz } : search;
}

/** Brand emblem used by the nav (kept as a named export for older imports). */
export function StarMark({ className = "h-7 w-7" }: { className?: string }) {
  return <CelestialMark className={`mark-glow shrink-0 text-primary ${className}`} />;
}

/** EN | RO switch; a pill glides under the active language. */
export function LanguageToggle() {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      className="relative flex items-center rounded-full border border-white/[0.1] p-0.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest"
      title={t("lang.label")}
      role="group"
      aria-label={t("lang.label")}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-11 rounded-full bg-white/[0.08] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)] transition-transform duration-300 ease-in-out motion-reduce:transition-none lg:w-9 ${
          lang === "ro" ? "translate-x-full" : "translate-x-0"
        }`}
      />
      {(["en", "ro"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 ease-in-out lg:h-7 lg:w-9 ${
            lang === l ? "text-primary" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

/** `onClick` lets the drawer's SheetClose close it from the link itself. */
function Brand({ onClick }: { onClick?: MouseEventHandler }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex shrink-0 items-center gap-2"
      aria-label="Constellio, home"
    >
      <StarMark className="h-6 w-6" />
      {/* Script baseline sits high; nudge it down to align with the mark. */}
      <Wordmark variant="nav" className="translate-y-1 text-[2.1rem]" />
    </Link>
  );
}

/** Drops focus so a menu opened by focus closes after a pick or on Escape. */
function blurActive() {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
}

/** A header link whose sub-links appear on hover or keyboard focus. */
function DesktopItem({ item, quiz }: { item: NavLink; quiz: QuizSearch }) {
  const { t } = useI18n();
  const top = (
    <Link
      to={item.to}
      search={searchFor(item.to, undefined, quiz)}
      activeProps={{
        className:
          "text-foreground after:absolute after:inset-x-2 after:-bottom-[13px] after:h-px after:bg-primary/80 xl:after:inset-x-3",
      }}
      inactiveProps={{ className: "text-muted-foreground/80" }}
      className="relative inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-[13px] font-medium whitespace-nowrap transition hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none xl:px-3"
    >
      {t(item.key)}
      {item.items ? (
        <ChevronDown
          size={12}
          aria-hidden="true"
          className="opacity-60 transition-transform duration-200 ease-in-out group-focus-within/nav:rotate-180 group-hover/nav:rotate-180"
        />
      ) : null}
    </Link>
  );

  if (!item.items) return top;

  return (
    <div
      className="group/nav relative"
      onKeyDown={(e) => {
        if (e.key === "Escape") blurActive();
      }}
    >
      {top}
      {/* pt-3 bridges the gap so the pointer can travel into the panel. */}
      <div className="invisible absolute top-full left-1/2 z-50 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition duration-200 ease-out group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100 motion-reduce:transition-none">
        <ul className="min-w-52 divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/[0.08] bg-background/95 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] backdrop-blur-xl">
          {item.items.map((sub) => (
            <li key={sub.key}>
              <Link
                to={sub.to}
                search={searchFor(sub.to, sub.search, quiz)}
                hash={sub.hash}
                onClick={blurActive}
                activeOptions={{ includeSearch: true, includeHash: Boolean(sub.hash) }}
                activeProps={{ className: "text-primary" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="block px-4 py-2.5 text-[13px] whitespace-nowrap transition-colors duration-200 ease-in-out hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
              >
                {t(sub.key)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The drawer below lg: top-level pages, each sub-list behind its own chevron. */
function MobileMenu({ quiz }: { quiz: QuizSearch }) {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState<string[]>([]);
  const toggle = (to: string) =>
    setExpanded((open) => (open.includes(to) ? open.filter((x) => x !== to) : [...open, to]));
  return (
    // Every open and close starts with all sub-lists collapsed.
    <Sheet onOpenChange={() => setExpanded([])}>
      <SheetTrigger
        className="inline-flex size-11 items-center justify-center rounded-full border border-white/[0.1] text-muted-foreground transition hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
        aria-label="Open menu"
      >
        <Menu size={18} />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-72 overflow-y-auto border-white/[0.08] bg-background/95 backdrop-blur-xl"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="mt-2">
          <SheetClose asChild>
            <Brand />
          </SheetClose>
        </div>
        <nav className="mt-8 flex flex-col border-t border-white/[0.06]" aria-label="Main">
          {[{ to: "/", key: "nav.home" as TKey } as NavLink, ...LINKS].map((l, i) => {
            const isOpen = expanded.includes(l.to);
            const listId = `mobile-sub${l.to.replaceAll("/", "-")}`;
            return (
              <div key={l.to} className="border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <SheetClose asChild>
                    <Link
                      to={l.to}
                      search={searchFor(l.to, undefined, quiz)}
                      activeOptions={{ exact: l.to === "/" }}
                      activeProps={{ className: "text-primary" }}
                      inactiveProps={{ className: "text-muted-foreground" }}
                      className="group flex min-h-12 min-w-0 flex-1 items-center gap-4 text-[15px] font-medium transition hover:text-foreground focus-visible:bg-white/[0.04] focus-visible:outline-none"
                    >
                      <span className="w-6 font-[family-name:var(--font-mono)] text-[10.5px] text-muted-foreground/50 tabular-nums">
                        {String(i).padStart(2, "0")}
                      </span>
                      {t(l.key)}
                    </Link>
                  </SheetClose>
                  {l.items ? (
                    <button
                      type="button"
                      onClick={() => toggle(l.to)}
                      aria-expanded={isOpen}
                      aria-controls={listId}
                      aria-label={t("nav.submenu", { name: t(l.key) })}
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
                    >
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={`transition-transform duration-200 ease-in-out motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  ) : null}
                </div>
                {l.items ? (
                  <ul id={listId} hidden={!isOpen} className="pb-2 pl-10">
                    {l.items.map((sub) => (
                      <li key={sub.key}>
                        <SheetClose asChild>
                          <Link
                            to={sub.to}
                            search={searchFor(sub.to, sub.search, quiz)}
                            hash={sub.hash}
                            activeOptions={{ includeSearch: true, includeHash: Boolean(sub.hash) }}
                            activeProps={{ className: "text-primary" }}
                            inactiveProps={{ className: "text-muted-foreground/80" }}
                            className="flex min-h-11 items-center text-[13.5px] transition hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
                          >
                            {t(sub.key)}
                          </Link>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export function SiteNav() {
  const isHome = useRouterState({ select: (s) => s.location.pathname === "/" });
  const quiz = useQuizSearch();

  return (
    // One bar everywhere. On home it floats over the starry hero below lg (logo,
    // search, en | ro, menu) and becomes a fixed glass bar with the full nav
    // from lg up; being out of flow, it leaves the hero's pt-16 to clear it.
    <header
      className={`z-40 h-16 ${
        isHome
          ? "absolute inset-x-0 top-0 lg:fixed lg:bg-background/75 lg:backdrop-blur-md"
          : "sticky top-0 bg-background/75 backdrop-blur-md"
      }`}
    >
      {/* The footer's gold rim, straight, along the bottom edge. */}
      <span aria-hidden="true" className="header-rim" />
      {/* Same container as the hero (max-w-7xl, px-5 md:px-8), so the logo and
          the right-hand controls line up with the content edges below. */}
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        {/* Left group: logo flush left, links right beside it. The first link's
            padding is pulled back so its text sits gap-6/8 from the wordmark. */}
        <div className="flex min-w-0 items-center gap-6 xl:gap-8">
          <Brand />
          <nav className="hidden items-center lg:-ml-2 lg:flex xl:-ml-3 xl:gap-1" aria-label="Main">
            {LINKS.map((l) => (
              <DesktopItem key={l.to} item={l} quiz={quiz} />
            ))}
          </nav>
        </div>
        {/* Right group: search, en | ro and (below lg) the menu, flush right. */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <GlobalSearch />
          <LanguageToggle />
          <div className="lg:hidden">
            <MobileMenu quiz={quiz} />
          </div>
        </div>
      </div>
    </header>
  );
}
