import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail, Phone, type LucideIcon } from "lucide-react";

import { ConstellioMark } from "@/components/ConstellioMark";
import { PageShell } from "@/components/PageShell";
import { useI18n, type TKey } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · Constellio" },
      {
        name: "description",
        content:
          "Reach the Constellio team by email, Instagram or phone with questions, problem submissions, contest enquiries or corrections.",
      },
      { property: "og:title", content: "Contact · Constellio" },
      {
        property: "og:description",
        content: "Questions, submissions and contest enquiries.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

type Channel = {
  label: TKey;
  /** Shown as-is in both languages. */
  value: string;
  href: string;
  icon: LucideIcon;
  /** Opens in a new tab (web links, not mailto:/tel:). */
  external?: boolean;
};

/** Edit the channels here; labels live in src/lib/i18n.tsx. */
const CHANNELS: Channel[] = [
  {
    label: "contact.email.label",
    value: "constellio.net@gmail.com",
    href: "mailto:constellio.net@gmail.com",
    icon: Mail,
  },
  {
    label: "contact.instagram.label",
    value: "@constellio_net",
    href: "https://www.instagram.com/constellio_net/",
    icon: Instagram,
    external: true,
  },
  {
    label: "contact.phone.label",
    value: "+40 754 386 331",
    href: "tel:+40754386331",
    icon: Phone,
  },
];

function Contact() {
  const { t } = useI18n();

  return (
    <PageShell title={t("contact.title")} intro={t("contact.intro")} wide>
      <section aria-labelledby="contact-channels">
        <header className="flex items-center gap-4">
          <ConstellioMark className="mark-glow size-8 shrink-0 text-primary" />
          <h2
            id="contact-channels"
            className="text-2xl font-semibold tracking-[-0.02em] text-foreground"
          >
            {t("contact.channels.title")}
          </h2>
        </header>

        <ul className="mt-8 border-t border-white/[0.06]">
          {CHANNELS.map((channel) => (
            <li key={channel.href} className="border-b border-white/[0.06]">
              <Row channel={channel} />
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}

function Row({ channel }: { channel: Channel }) {
  const { t } = useI18n();
  const Icon = channel.icon;

  return (
    <a
      href={channel.href}
      {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group grid grid-cols-[1fr_auto] items-center gap-x-4 py-5 transition-colors duration-300 hover:bg-white/[0.025] focus-visible:bg-white/[0.04] focus-visible:outline-none sm:px-3"
    >

      <span className="min-w-0">
        <span className="eyebrow flex items-center gap-2 text-muted-foreground">
          <Icon size={13} aria-hidden="true" className="text-baby-blue/70" />
          {t(channel.label)}
        </span>
        <span className="mt-1.5 block text-base leading-snug font-semibold tracking-[-0.01em] break-all text-foreground transition-colors duration-300 group-hover:text-primary md:text-lg">
          {channel.value}
        </span>
      </span>

      <span className="w-5">
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="text-muted-foreground/60 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
        />
      </span>
      {channel.external ? <span className="sr-only">({t("res.newTab")})</span> : null}
    </a>
  );
}
