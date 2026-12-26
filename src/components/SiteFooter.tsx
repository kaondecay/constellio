import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CelestialMark } from "@/components/CelestialMark";
import { Wordmark } from "@/components/Wordmark";
import { CHANNELS } from "@/lib/contactChannels";
import { useI18n } from "@/lib/i18n";

/**
 * Site-wide footer: contact channels and the way to the team page, below a
 * planet's curved gold rim (`.footer-horizon`, `.limb` in styles.css). It
 * overlaps the bottom padding of the page, hence pointer-events.
 */
export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="footer-horizon pointer-events-none relative overflow-hidden">
      <div aria-hidden="true" className="limb-glow" />
      <div aria-hidden="true" className="limb" />
      <div className="pointer-events-auto relative mx-auto grid max-w-7xl gap-8 px-5 pt-36 pb-8 min-[520px]:pt-44 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-10 md:px-8">
        <div className="space-y-4">
          <Link to="/" className="inline-flex items-center gap-2" aria-label="Constellio, home">
            <CelestialMark className="mark-glow size-6 shrink-0 text-primary" />
            <Wordmark variant="nav" className="translate-y-1 text-[2.1rem]" />
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {t("footer.tagline")}
          </p>
          <Link
            to="/meet-the-team"
            className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
          >
            {t("footer.team")}
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 ease-in-out group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div>
          <Link
            to="/contact"
            className="eyebrow text-muted-foreground transition hover:text-primary"
          >
            {t("footer.contact")}
          </Link>
          <ul className="mt-3 flex flex-wrap gap-2 md:justify-end">
            {CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <li key={channel.href}>
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/[0.08] px-3.5 text-[13px] text-muted-foreground transition hover:border-primary/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
                  >
                    <Icon size={14} aria-hidden="true" className="text-baby-blue/70" />
                    <span className="sr-only">{t(channel.label)}: </span>
                    {channel.value}
                    {channel.external ? <span className="sr-only">({t("res.newTab")})</span> : null}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.14em] uppercase md:justify-end">
            <Link
              to="/privacy"
              className="text-muted-foreground/80 underline decoration-white/15 underline-offset-4 transition hover:text-primary hover:decoration-primary/40 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
            >
              {t("footer.privacy")}
            </Link>
            <Link
              to="/credits"
              className="text-muted-foreground/80 underline decoration-white/15 underline-offset-4 transition hover:text-primary hover:decoration-primary/40 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
            >
              {t("footer.credits")}
            </Link>
            <p className="text-muted-foreground/50" suppressHydrationWarning>
              {t("footer.rights", { year: new Date().getFullYear() })}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
