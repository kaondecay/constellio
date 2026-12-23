import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { PageShell } from "@/components/PageShell";
import { useI18n } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/credits")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/credits") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/credits") },
      { title: "Credits · Constellio" },
      {
        name: "description",
        content: "Attribution for the icons used on Constellio.",
      },
      { property: "og:title", content: "Credits · Constellio" },
      {
        property: "og:description",
        content: "Icon attributions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Credits,
});

/**
 * Flaticon attributions. Kept verbatim (href, title and text) as the licence
 * asks, so they are not translated.
 */
const ICON_CREDITS = [
  {
    href: "https://www.flaticon.com/free-icons/planet",
    title: "planet icons",
    text: "Planet icons created by juicy_fish - Flaticon",
  },
  {
    href: "https://www.flaticon.com/free-icons/planet",
    title: "planet icons",
    text: "Planet icons created by BZZRINCANTATION - Flaticon",
  },
  {
    href: "https://www.flaticon.com/free-icons/planet",
    title: "planet icons",
    text: "Planet icons created by Umeicon - Flaticon",
  },
  {
    href: "https://www.flaticon.com/free-icons/planet",
    title: "planet icons",
    text: "Planet icons created by Magnific - Flaticon",
  },
  {
    href: "https://www.flaticon.com/free-icons/planet",
    title: "planet icons",
    text: "Planet icons created by tulpahn - Flaticon",
  },
  {
    href: "https://www.flaticon.com/free-icons/jupiter",
    title: "jupiter icons",
    text: "Jupiter icons created by graphicmall - Flaticon",
  },
  {
    href: "https://www.flaticon.com/free-icons/solar-system",
    title: "solar system icons",
    text: "Solar system icons created by Icongeek26 - Flaticon",
  },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-white/[0.06] pt-7">
      <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground md:text-2xl">
        {title}
      </h2>
      <div className="mt-3 text-[15px] leading-relaxed text-pretty text-foreground/80 md:text-base">
        {children}
      </div>
    </section>
  );
}

function Credits() {
  const { t } = useI18n();

  return (
    <PageShell title={t("credits.title")} narrow>
      <div className="space-y-9">
        <Section title={t("credits.icons.title")}>
          <ul className="grid gap-x-8 gap-y-2.5 text-sm sm:grid-cols-2">
            {ICON_CREDITS.map((credit) => (
              <li key={credit.text}>
                <a
                  href={credit.href}
                  title={credit.title}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground underline decoration-white/15 underline-offset-4 transition hover:text-primary hover:decoration-primary/40 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
                >
                  {credit.text}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </PageShell>
  );
}
