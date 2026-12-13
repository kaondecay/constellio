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
          className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 transition lg:min-h-0 lg:min-w-0 lg:px-2.5 lg:py-1 ${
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
        className="inline-flex size-11 items-center justify-center rounded-full border border-white/[0.1] text-muted-foreground transition hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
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
        <nav className="mt-8 flex flex-col border-t border-white/[0.06]" aria-label="Main">
          {[{ to: "/", key: "nav.home" as TKey }, ...LINKS].map((l, i) => (
            <SheetClose asChild key={l.to}>
              <Link
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-primary" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="group flex min-h-12 items-center gap-4 border-b border-white/[0.06] text-[15px] font-medium transition hover:text-foreground focus-visible:bg-white/[0.04] focus-visible:outline-none"
              >
                <span className="w-6 font-[family-name:var(--font-mono)] text-[10.5px] text-muted-foreground/50 tabular-nums">
                  {String(i).padStart(2, "0")}
                </span>
                {t(l.key)}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export function SiteNav() {
  const { t } = useI18n();
  const isHome = useRouterState({ select: (s) => s.location.pathname === "/" });

  return (
    // One bar everywhere. On home it floats over the starry hero below lg (logo,
    // en | ro, menu) and becomes a fixed glass bar with the full nav from lg up;
    // being out of flow, it leaves the hero's pt-16 to clear it.
    <header
      className={`z-40 h-16 ${
        isHome
          ? "absolute inset-x-0 top-0 lg:fixed lg:border-b lg:border-white/[0.06] lg:bg-background/75 lg:backdrop-blur-md"
          : "sticky top-0 border-b border-white/[0.06] bg-background/75 backdrop-blur-md"
      }`}
    >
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
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageToggle />
          <div className="lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
