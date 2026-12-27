import { createFileRoute } from "@tanstack/react-router";

import { SkyGymTrainer } from "@/components/skygym/Trainer";
import { canonicalUrl } from "@/lib/seo";

const TITLE = "Constellation trainer · Sky Gym · Constellio";
const DESCRIPTION =
  "Recognise constellations on a celestial globe: five difficulty tiers, up to all 88, with or without lines. Free, unlimited practice.";

export const Route = createFileRoute("/sky-gym/constellations")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/sky-gym/constellations") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/sky-gym/constellations") },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConstellationsTrainer,
});

function ConstellationsTrainer() {
  return <SkyGymTrainer mode="constellations" />;
}
