import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/PageShell";
import { MathText } from "@/components/problems/MathText";
import { TEAM_MEMBERS, type TeamMember } from "@/lib/team";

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
    <PageShell title="Meet the team" intro="The people behind Constellio.">
      <div className="grid gap-4 md:grid-cols-2 md:items-stretch">
        {TEAM_MEMBERS.map((member, index) => (
          <div
            key={member.id}
            className={
              index === 0
                ? "md:col-span-2 md:justify-self-center md:w-1/2"
                : ""
            }
          >
            <TeamCard member={member} />
          </div>
        ))}
      </div>
    </PageShell>
  );
}

function TeamCard({ member }: { member: TeamMember }) {
  // The first paragraph of the bio sits next to the photo as a short
  // introduction; everything after it becomes the longer description below.
  const paragraphs = member.bio.split(/\n{2,}/);
  const lead = paragraphs[0] ?? "";
  const longer = paragraphs.slice(1).join("\n\n");

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border/50 bg-card/40 p-5 backdrop-blur-sm sm:p-6">
      <h2 className="text-xl font-semibold text-foreground">{member.name}</h2>
      {member.role ? (
        <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.24em] text-primary/80">
          {member.role}
        </p>
      ) : null}

      <div className="mt-4 flex flex-1 flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
        <PhotoSlot member={member} />
        <MathText
          text={lead}
          className="min-w-0 flex-1 text-sm leading-relaxed text-muted-foreground"
        />
      </div>

      {longer ? (
        <div className="mt-5 border-t border-border/40 pt-4">
          <MathText
            text={longer}
            className="text-sm leading-relaxed text-muted-foreground"
          />
        </div>
      ) : null}
    </div>
  );
}

function PhotoSlot({ member }: { member: TeamMember }) {
  return (
    <div className="relative size-40 shrink-0 self-center overflow-hidden rounded-xl border border-border/50 bg-secondary/40 sm:size-56">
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
  );
}

function PhotoPlaceholder() {
  return (
    <div className="flex size-full items-center justify-center bg-[radial-gradient(circle_at_50%_35%,var(--muted),transparent_75%)] text-baby-blue/50">
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-10 opacity-60"
        aria-hidden="true"
      >
        <path d="M12 2.5l2.4 6.1 6.6.4-5.1 4.2 1.6 6.4L12 16.1l-5.5 3.5 1.6-6.4L3 9l6.6-.4L12 2.5z" />
      </svg>
    </div>
  );
}
