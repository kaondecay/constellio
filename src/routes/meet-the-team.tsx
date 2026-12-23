import { createFileRoute } from "@tanstack/react-router";
import type React from "react";

import { PageShell } from "@/components/PageShell";
import { MathText } from "@/components/problems/MathText";
import { useI18n } from "@/lib/i18n";
import { TEAM_MEMBERS, type TeamMember } from "@/lib/team";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/meet-the-team")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/meet-the-team") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/meet-the-team") },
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
  const { t } = useI18n();
  return (
    <PageShell title={t("team.title")} intro={t("team.intro")} wide>
      {/* One row on desktop, open portraits rather than boxed cards. */}
      <ol className="grid grid-cols-1 gap-x-10 gap-y-16 pt-4 md:grid-cols-3">
        {TEAM_MEMBERS.map((member) => (
          <li key={member.id}>
            <Portrait member={member} />
          </li>
        ))}
      </ol>
    </PageShell>
  );
}

function Portrait({ member }: { member: TeamMember }) {
  const { lang } = useI18n();
  // The first paragraph of the bio is a short introduction under the name;
  // everything after it reads as the longer description.
  const paragraphs = member.bio[lang].split(/\n{2,}/);
  const lead = paragraphs[0] ?? "";
  const longer = paragraphs.slice(1).join("\n\n");

  return (
    <article className="flex h-full flex-col">
      <Reticle>
        <PhotoSlot member={member} />
      </Reticle>
      <h2 className="mt-7 text-2xl font-semibold tracking-[-0.02em] text-foreground">
        {member.name}
      </h2>
      {member.role ? (
        <p className="mt-2 font-[family-name:var(--font-mono)] text-[10px] leading-relaxed tracking-[0.2em] text-primary/80 uppercase">
          {member.role[lang]}
        </p>
      ) : null}

      <MathText text={lead} className="mt-5 text-sm leading-relaxed text-foreground/75" />
      {longer ? (
        <MathText text={longer} className="mt-3 text-sm leading-relaxed text-muted-foreground" />
      ) : null}
    </article>
  );
}

/** Telescope-reticle framing: thin "+" ticks just outside each corner. */
function Reticle({ children }: { children: React.ReactNode }) {
  const corners = ["-top-2 -left-2", "-top-2 -right-2", "-bottom-2 -left-2", "-bottom-2 -right-2"];
  return (
    <div className="relative">
      {children}
      {corners.map((pos) => (
        <span key={pos} aria-hidden="true" className={`absolute h-4 w-4 ${pos}`}>
          <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-baby-blue/45" />
          <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-baby-blue/45" />
        </span>
      ))}
    </div>
  );
}

function PhotoSlot({ member }: { member: TeamMember }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-white/[0.02] ring-1 ring-white/[0.06]">
      {member.photo ? (
        <img
          src={member.photo}
          alt={member.name}
          loading="lazy"
          className="size-full object-cover"
          style={member.photoPosition ? { objectPosition: member.photoPosition } : undefined}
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

/** Empty frame: a faint eyepiece crosshair with a centred star. */
function PhotoPlaceholder() {
  return (
    <div className="relative flex size-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,oklch(0.25_0.06_262/0.6),transparent_70%)]">
      <span aria-hidden="true" className="absolute inset-x-[18%] top-1/2 h-px bg-white/[0.06]" />
      <span aria-hidden="true" className="absolute inset-y-[18%] left-1/2 w-px bg-white/[0.06]" />
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
      />
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-6 text-baby-blue/40"
        aria-hidden="true"
      >
        <path d="M12 2.5l2.4 6.1 6.6.4-5.1 4.2 1.6 6.4L12 16.1l-5.5 3.5 1.6-6.4L3 9l6.6-.4L12 2.5z" />
      </svg>
    </div>
  );
}
