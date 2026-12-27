import { createFileRoute } from "@tanstack/react-router";

import { SkyGymTrainer } from "@/components/skygym/Trainer";
import { canonicalUrl } from "@/lib/seo";

const TITLE = "Messier trainer · Sky Gym · Constellio";
const DESCRIPTION =
  "Recognise Messier objects by their place among the stars: five difficulty tiers or your own mix, up to all 110. Free, unlimited practice.";

export const Route = createFileRoute("/sky-gym/messiers")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/sky-gym/messiers") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/sky-gym/messiers") },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MessiersTrainer,
});

function MessiersTrainer() {
  return <SkyGymTrainer mode="messiers" />;
}
