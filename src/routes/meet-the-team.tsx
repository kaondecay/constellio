import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/PageShell";
import { MathText } from "@/components/problems/MathText";
import { TEAM_MEMBERS } from "@/lib/team";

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
  return (
    <PageShell
      eyebrow="About us"
      title="Meet the team"
      intro="The people behind Constellio."
    >
      <div className="space-y-4">
        {TEAM_MEMBERS.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>
    </PageShell>
  );
}

function TeamCard({ member }: { member: (typeof TEAM_MEMBERS)[number] }) {
  return (
    <div className="flex gap-5 rounded-2xl border border-border/50 bg-card/40 p-5 backdrop-blur-sm sm:gap-6 sm:p-6">
      <div className="relative size-28 shrink-0 overflow-hidden rounded-xl border border-border/50 bg-secondary/40 sm:size-32">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            loading="lazy"
            className="size-full object-cover"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <PhotoPlaceholder />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="text-lg font-semibold text-foreground">{member.name}</h2>
        {member.role ? (
          <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.24em] text-primary/80">
            {member.role}
          </p>
        ) : null}
        <MathText text={member.bio} className="mt-2 text-sm text-muted-foreground" />
      </div>
    </div>
  );
}

function PhotoPlaceholder() {
  return (
    <div className="flex size-full items-center justify-center bg-[radial-gradient(circle_at_50%_35%,var(--muted),transparent_75%)] text-baby-blue/50">
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-8 opacity-60"
        aria-hidden="true"
      >
        <path d="M12 2.5l2.4 6.1 6.6.4-5.1 4.2 1.6 6.4L12 16.1l-5.5 3.5 1.6-6.4L3 9l6.6-.4L12 2.5z" />
      </svg>
    </div>
  );
}
