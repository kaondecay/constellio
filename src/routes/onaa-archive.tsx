import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/onaa-archive")({
  head: () => ({
    meta: [
      { title: "ONAA Archive · Constellio" },
      {
        name: "description",
        content:
          "Short reads on upcoming sky events, meteor showers, eclipses and astronomy research worth knowing about.",
      },
      { property: "og:title", content: "ONAA Archive · Constellio" },
      {
        property: "og:description",
        content: "Sky events and astronomy updates, in short reads.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AstroNews,
});

function AstroNews() {
  return <PageShell eyebrow="Read" title="ONAA Archive" />;
}
