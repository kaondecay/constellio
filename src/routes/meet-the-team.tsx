import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/meet-the-team")({
  head: () => ({
    meta: [
      { title: "Meet the team · Constellio" },
      {
        name: "description",
        content:
          "The people behind Constellio: puzzle design, problem writing and contest organisation.",
      },
      { property: "og:title", content: "Meet the team · Constellio" },
      {
        property: "og:description",
        content: "The people behind the puzzles, problems and the contest.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MeetTheTeam,
});

function MeetTheTeam() {
  return <PageShell eyebrow="About us" title="Meet the team" />;
}
