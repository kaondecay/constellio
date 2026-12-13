import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail, Phone, type LucideIcon } from "lucide-react";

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
  note: TKey;
  /** Shown as-is in both languages. */
  value: string;
  href: string;
  icon: LucideIcon;
  /** Opens in a new tab (web links, not mailto:/tel:). */
  external?: boolean;
};

/** Edit the channels here; labels and notes live in src/lib/i18n.tsx. */
const CHANNELS: Channel[] = [
  {
    label: "contact.email.label",
    note: "contact.email.note",
    value: "constellio.net@gmail.com",
    href: "mailto:constellio.net@gmail.com",
    icon: Mail,
  },
  {
    label: "contact.instagram.label",
    note: "contact.instagram.note",
    value: "@constellio_net",
    href: "https://www.instagram.com/constellio_net/",
    icon: Instagram,
    external: true,
  },
  {
    label: "contact.phone.label",
    note: "contact.phone.note",
    value: "+40 754 386 331",
    href: "tel:+40754386331",
    icon: Phone,
  },
];

function Contact() {
  const { t } = useI18n();

  return (
    <PageShell title={t("contact.title")} intro={t("contact.intro")} wide>
      <div className="space-y-20">
        <section aria-labelledby="contact-channels">
          <header className="grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
            <div className="flex items-start gap-4">
              <SectionMarker />
              <div>
                <p className="eyebrow text-primary/80">§ I</p>
                <h2
                  id="contact-channels"
                  className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-foreground"
                >
                  {t("contact.channels.title")}
                </h2>
              </div>
            </div>
            <div className="md:pt-6">
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                {t("contact.channels.intro")}
              </p>
              <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.14em] text-muted-foreground/60 uppercase">
                {t("contact.channels.count", { n: CHANNELS.length })}
              </p>
            </div>
          </header>

          <ol className="mt-8 border-t border-white/[0.06]">
            {CHANNELS.map((channel, i) => (
              <li key={channel.href} className="border-b border-white/[0.06]">
                <Row channel={channel} number={i + 1} />
              </li>
            ))}
          </ol>
        </section>

        <aside className="flex gap-4 border-t border-white/[0.06] pt-8">
          <span
            aria-hidden="true"
            className="mt-2 size-1.5 shrink-0 rounded-full bg-baby-blue/70 shadow-[0_0_8px_var(--baby-blue-glow)]"
          />
          <div className="max-w-2xl">
            <h2 className="text-base font-semibold text-foreground">{t("contact.topics.title")}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {t("contact.topics.body")}
            </p>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}

function Row({ channel, number }: { channel: Channel; number: number }) {
  const { t } = useI18n();
  const Icon = channel.icon;

  return (
    <a
      href={channel.href}
      {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group grid grid-cols-[3rem_1fr_auto] items-start gap-x-4 py-5 transition-colors duration-300 hover:bg-white/[0.025] focus-visible:bg-white/[0.04] focus-visible:outline-none sm:grid-cols-[3.5rem_1fr_auto] sm:px-3"
    >
      <span className="pt-1 font-[family-name:var(--font-mono)] text-xs text-muted-foreground/50 tabular-nums">
        C·{String(number).padStart(2, "0")}
      </span>

      <span className="min-w-0">
        <span className="eyebrow flex items-center gap-2 text-muted-foreground">
          <Icon size={13} aria-hidden="true" className="text-baby-blue/70" />
          {t(channel.label)}
        </span>
        <span className="mt-1.5 block text-base leading-snug font-semibold tracking-[-0.01em] break-all text-foreground transition-colors duration-300 group-hover:text-primary md:text-lg">
          {channel.value}
        </span>
        <span className="mt-1.5 block max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {t(channel.note)}
        </span>
      </span>

      <span className="w-5 self-center">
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

/** A small orbit with a body on it, as on the Resources page. */
function SectionMarker() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="mt-0.5 size-8 shrink-0">
      <circle cx={16} cy={16} r={13} fill="none" stroke="white" strokeOpacity={0.12} />
      <circle cx={16} cy={16} r={2} fill="oklch(0.84 0.15 76)" />
      <circle cx={25.2} cy={6.8} r={1.6} fill="oklch(0.86 0.07 227)" />
    </svg>
  );
}
