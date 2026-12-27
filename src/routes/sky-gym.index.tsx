import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";

import { PageShell } from "@/components/PageShell";
import { ConstellationsArt, MessiersArt } from "@/components/skygym/SkyPlate";
import { useGymText } from "@/components/skygym/text";
import {
  SKY_GYM_DIFFICULTIES,
  SKY_GYM_TIERS,
  tierIds,
  type SkyGymMode,
} from "@/data/skyGymTiers";
import { useI18n, type TKey } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";

const DESCRIPTION =
  "Unlimited observing practice: recognise all 88 constellations and all 110 Messier objects on a celestial globe.";

export const Route = createFileRoute("/sky-gym/")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/sky-gym") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/sky-gym") },
      { title: "Sky Gym · Constellio" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Sky Gym · Constellio" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SkyGymHub,
});

type Trainer = {
  id: string;
  /** The object catalogue the trainer uses. */
  mode: SkyGymMode;
  to: "/sky-gym/constellations" | "/sky-gym/messiers";
  title: TKey;
  accent: "gold" | "blue";
  art: (props: { label: string }) => ReactNode;
};

/** The hub's cards, in order: a new trainer is one more entry. */
const TRAINERS: Trainer[] = [
  {
    id: "constellations",
    mode: "constellations",
    to: "/sky-gym/constellations",
    title: "nav.gym.constellations",
    accent: "gold",
    art: ConstellationsArt,
  },
  {
    id: "messiers",
    mode: "messiers",
    to: "/sky-gym/messiers",
    title: "nav.gym.messiers",
    accent: "blue",
    art: MessiersArt,
  },
];

function SkyGymHub() {
  const { t } = useI18n();
  return (
    <PageShell eyebrow={t("gym.eyebrow")} title={t("gym.title")} intro={t("gym.intro")} wide>
      <p className="border-b border-white/[0.06] pb-4 text-sm text-baby-blue">{t("gym.free")}</p>
      {/* Same plates as the daily puzzles: 6-row subgrids, so neighbours line up.
          Margins separate the rows, as a row gap would open the subgrids too. */}
      <div className="grid gap-x-14 pt-6 lg:grid-cols-2 [&>*+*]:mt-20 lg:[&>*:nth-child(2)]:mt-0">
        {TRAINERS.map((trainer) => (
          <Plate key={trainer.id} {...trainer} />
        ))}
      </div>
    </PageShell>
  );
}

const ACCENT = {
  gold: { text: "text-primary", line: "bg-primary" },
  blue: { text: "text-baby-blue", line: "bg-baby-blue" },
};

/** One trainer: art on top, words below; the whole plate is the link. */
function Plate({ id, mode, to, title, accent, art: Art }: Trainer) {
  const { t, tm, unit } = useGymText(mode);
  const colors = ACCENT[accent];
  const total = tierIds(mode, 5).length;

  // The pointer feeds --px / --py, which the art's layers drift with.
  const track = (e: MouseEvent<HTMLAnchorElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const { style } = e.currentTarget;
    style.setProperty("--px", (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    style.setProperty("--py", (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
  };
  const reset = (e: MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty("--px", "0");
    e.currentTarget.style.setProperty("--py", "0");
  };

  return (
    <Link
      to={to}
      aria-labelledby={`gym-${id}-title gym-${id}-cta`}
      aria-describedby={`gym-${id}-desc gym-${id}-pool`}
      onMouseMove={track}
      onMouseLeave={reset}
      style={{ "--px": 0, "--py": 0 } as CSSProperties}
      className="group row-span-6 grid grid-rows-subgrid rounded-3xl focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-none"
    >
      <figure className="relative flex items-center justify-center [&>svg]:aspect-square [&>svg]:h-auto [&>svg]:w-full [&>svg]:max-w-[min(100%,27rem)] sm:[&>svg]:max-w-[min(100%,30rem)] lg:[&>svg]:max-w-[min(100%,33rem)]">
        <Art label={tm("art")} />
      </figure>
      <p className={`eyebrow mt-8 max-w-xl ${colors.text} opacity-80`}>{tm("kind")}</p>
      <h2
        id={`gym-${id}-title`}
        className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl"
      >
        {t(title)}
      </h2>
      <p
        id={`gym-${id}-desc`}
        className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground"
      >
        {tm("desc")}
      </p>
      <div id={`gym-${id}-pool`} className="mt-5 max-w-xl">
        <p className="text-sm text-foreground/85">
          {total} {unit(total)} · {t("gym.tiersN", { n: SKY_GYM_TIERS.length })}
          {SKY_GYM_DIFFICULTIES[mode].includes("mixed") ? ` ${t("gym.mixed.plus")}` : null}
        </p>
        <dl
          aria-label={t("gym.tierSizes")}
          className="mt-3 grid grid-cols-5 border-y border-white/[0.08] py-2.5"
        >
          {SKY_GYM_TIERS.map((tier) => (
            <div key={tier} className="flex min-w-0 flex-col-reverse justify-end pr-2">
              <dt className="mt-0.5 text-[11.5px] leading-tight text-muted-foreground">
                {t(`pb.diff.${tier}`)}
              </dt>
              <dd className="font-[family-name:var(--font-mono)] text-sm text-foreground tabular-nums">
                {tierIds(mode, tier).length}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <span
        className={`mt-6 inline-flex items-center gap-2 self-start justify-self-start text-sm font-semibold ${colors.text}`}
      >
        <span id={`gym-${id}-cta`} className="relative">
          {tm("cta")}
          <span
            aria-hidden="true"
            className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-[0.35] ${colors.line} opacity-60 transition-transform duration-500 group-hover:scale-x-100`}
          />
        </span>
        <ArrowRight
          size={15}
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
