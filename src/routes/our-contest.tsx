import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/our-contest")({
  head: () => ({
    meta: [
      { title: "Our contest · Constellio" },
      {
        name: "description",
        content:
          "How the Constellio astronomy contest works: rounds, rules, eligibility and past editions.",
      },
      { property: "og:title", content: "Our contest · Constellio" },
      {
        property: "og:description",
        content: "Rounds, rules and past editions of the Constellio contest.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OurContest,
});

function OurContest() {
  return <PageShell eyebrow="Compete" title="Our contest" />;
}
