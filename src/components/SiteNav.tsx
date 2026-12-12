import { Link, useRouterState } from "@tanstack/react-router";
import { Menu } from "lucide-react";

import { ConstellioMark } from "@/components/ConstellioMark";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Wordmark } from "@/components/Wordmark";
import { useI18n, type TKey } from "@/lib/i18n";

const LINKS: { to: string; key: TKey }[] = [
  { to: "/problem-bank", key: "nav.problems" },
  { to: "/quiz", key: "nav.news" },
  { to: "/daily-puzzles", key: "nav.daily" },
  { to: "/our-contests", key: "nav.contest" },
  { to: "/resources", key: "nav.resources" },
  { to: "/meet-the-team", key: "nav.team" },
  { to: "/contact", key: "nav.contact" },
];

/** Brand emblem used by the nav (kept as a named export for older imports). */
export function StarMark({ className = "h-7 w-7" }: { className?: string }) {
  return <ConstellioMark className={`mark-glow shrink-0 text-primary ${className}`} />;
}

export function LanguageToggle() {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      className="flex items-center rounded-full border border-white/[0.1] p-0.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest"
      title={t("lang.label")}
      role="group"
      aria-label={t("lang.label")}
    >
      {(["en", "ro"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 transition ${
            lang === l
              ? "bg-white/[0.07] text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function Brand() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Constellio, home">
      <StarMark className="h-6 w-6" />
      {/* Script baseline sits high; nudge it down to align with the mark. */}
      <Wordmark variant="nav" className="translate-y-1 text-[2.1rem]" />
    </Link>
  );
}

function MobileMenu() {
  const { t } = useI18n();
  return (
    <Sheet>
      <SheetTrigger
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] text-muted-foreground transition hover:text-foreground"
        aria-label="Open menu"
      >
        <Menu size={18} />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-72 border-white/[0.08] bg-background/95 backdrop-blur-xl"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="mt-2">
          <Brand />
        </div>
        <nav className="mt-8 flex flex-col">
          {[{ to: "/", key: "nav.home" as TKey }, ...LINKS].map((l) => (
            <SheetClose asChild key={l.to}>
              <Link
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-primary" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="border-b border-white/[0.06] py-3 text-[15px] font-medium transition hover:text-foreground"
              >
                {t(l.key)}
              </Link>
            </SheetClose>
          ))}
        </nav>
        <div className="mt-8">
          <LanguageToggle />
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function SiteNav() {
  const { t } = useI18n();
  const isHome = useRouterState({ select: (s) => s.location.pathname === "/" });

  if (isHome) {
    // Home: the planetary system already links everywhere, so keep the bar
    // minimal and let it float over the starry backdrop.
    return (
      <header className="absolute inset-x-0 top-0 z-40 h-16">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 md:px-8">
          <Brand />
          <div className="hidden items-center gap-5 md:flex">
            <Link
              to="/meet-the-team"
              className="text-[13px] font-medium text-muted-foreground transition hover:text-foreground"
            >
              {t("nav.team")}
            </Link>
            <LanguageToggle />
          </div>
          <div className="md:hidden">
            <MobileMenu />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/[0.06] bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <Brand />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeProps={{
                className:
                  "text-foreground after:absolute after:inset-x-3 after:-bottom-[13px] after:h-px after:bg-primary/80",
              }}
              inactiveProps={{ className: "text-muted-foreground/80" }}
              className="relative rounded-full px-3 py-1.5 text-[13px] font-medium transition hover:text-foreground"
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <LanguageToggle />
          </div>
          <div className="lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
