import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";
import type { ReactNode } from "react";

import { PageShell } from "@/components/PageShell";
import { CHANNELS } from "@/lib/contactChannels";
import { useI18n, type TKey } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";

const EMAIL = CHANNELS.find((c) => c.href.startsWith("mailto:"))!;

export const Route = createFileRoute("/privacy")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/privacy") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/privacy") },
      { title: "Privacy Policy · Constellio" },
      {
        name: "description",
        content:
          "What Constellio stores when you use the site or sign in, which services we rely on, and how to ask for your data or delete your account.",
      },
      { property: "og:title", content: "Privacy Policy · Constellio" },
      {
        property: "og:description",
        content: "What we store, why, and how to have it deleted.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

const textLink =
  "font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-foreground hover:decoration-foreground/40 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-white/[0.06] pt-7">
      <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground md:text-2xl">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-pretty text-foreground/80 md:text-base">
        {children}
      </div>
    </section>
  );
}

function Bullets({ items }: { items: TKey[] }) {
  const { t } = useI18n();
  return (
    <ul className="space-y-2">
      {items.map((key) => (
        <li key={key} className="relative pl-5">
          <span
            aria-hidden="true"
            className="absolute top-[0.7em] left-0.5 size-1.5 rounded-full bg-baby-blue/60"
          />
          {t(key)}
        </li>
      ))}
    </ul>
  );
}

function Privacy() {
  const { t } = useI18n();
  const mail = (
    <a href={EMAIL.href} className={`${textLink} break-all`}>
      {EMAIL.value}
    </a>
  );

  return (
    <PageShell
      title={t("privacy.title")}
      subtitle={t("privacy.updated")}
      intro={t("privacy.intro")}
      narrow
    >
      <div className="space-y-9">
        <Section title={t("privacy.who.title")}>
          <p>{t("privacy.who.body")}</p>
          <p>
            <Link to="/meet-the-team" className={textLink}>
              {t("privacy.who.link")}
            </Link>
          </p>
        </Section>

        <Section title={t("privacy.account.title")}>
          <p>{t("privacy.account.lead")}</p>
          <Bullets
            items={[
              "privacy.account.email",
              "privacy.account.google",
              "privacy.account.quiz",
              "privacy.account.solved",
              "privacy.account.streak",
              "privacy.account.attempts",
              "privacy.account.meta",
            ]}
          />
        </Section>

        <Section title={t("privacy.browser.title")}>
          <p>{t("privacy.browser.lead")}</p>
          <Bullets
            items={[
              "privacy.browser.lang",
              "privacy.browser.daily",
              "privacy.browser.session",
              "privacy.browser.salt",
              "privacy.browser.search",
            ]}
          />
          <p>{t("privacy.browser.clear")}</p>
        </Section>

        <Section title={t("privacy.services.title")}>
          <p>{t("privacy.services.lead")}</p>
          <Bullets
            items={[
              "privacy.services.supabase",
              "privacy.services.cloudflare",
              "privacy.services.google",
            ]}
          />
        </Section>

        <Section title={t("privacy.sharing.title")}>
          <p>{t("privacy.sharing.body")}</p>
        </Section>

        <Section title={t("privacy.students.title")}>
          <p>{t("privacy.students.body")}</p>
        </Section>

        <Section title={t("privacy.rights.title")}>
          <p>{t("privacy.rights.body")}</p>
          <p className="flex items-center gap-2">
            <Mail size={15} aria-hidden="true" className="shrink-0 text-baby-blue/70" />
            {mail}
          </p>
        </Section>

        <Section title={t("privacy.contact.title")}>
          <p>{t("privacy.contact.body")}</p>
          <p className="flex items-center gap-2">
            <Mail size={15} aria-hidden="true" className="shrink-0 text-baby-blue/70" />
            {mail}
          </p>
          <p>
            <Link to="/contact" className={`group inline-flex items-center gap-2 ${textLink}`}>
              {t("privacy.contact.page")}
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 ease-in-out group-hover:translate-x-0.5"
              />
            </Link>
          </p>
        </Section>

        <p className="border-t border-white/[0.06] pt-7 text-sm leading-relaxed text-muted-foreground">
          {t("privacy.changes")}
        </p>
      </div>
    </PageShell>
  );
}
