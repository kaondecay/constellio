import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · Constellio" },
      {
        name: "description",
        content:
          "Reach the Constellio team with questions, problem submissions, contest enquiries or corrections.",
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

function Contact() {
  return <PageShell eyebrow="Say hello" title="Contact" />;
}
