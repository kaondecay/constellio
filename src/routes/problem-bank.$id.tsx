import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

import { PageShell } from "@/components/PageShell";
import { MathText } from "@/components/problems/MathText";
import { DifficultyStars } from "@/components/problems/Stars";
import { loadProblem, PROBLEM_INDEX } from "@/lib/problemContent";
import { difficultyLabel } from "@/lib/problems";

export const Route = createFileRoute("/problem-bank/$id")({
  head: () => ({
    meta: [
      { title: "Problem · Constellio problem bank" },
      {
        name: "description",
        content:
          "An astronomy olympiad problem with hints, the final answer and a full worked solution.",
      },
      { property: "og:title", content: "Problem · Constellio problem bank" },
      {
        property: "og:description",
        content:
          "An astronomy olympiad problem with hints, answer and full solution.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProblemDetail,
});

function ProblemDetail() {
  const { id } = Route.useParams();
  const [hintsShown, setHintsShown] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setHintsShown(0);
    setShowAnswer(false);
    setShowSolution(false);
  }, [id]);

  const { data, isPending, isError } = useQuery({
    queryKey: ["problem", id],
    queryFn: () => loadProblem(id),
  });

  if (isPending) {
    return <PageShell eyebrow="Practice" title="Loading problem…" />;
  }

  if (isError || !data) {
    return (
      <PageShell eyebrow="Practice" title="Problem not found">
        <Link
          to="/problem-bank"
          className="text-sm text-primary underline-offset-4 hover:underline"
        >
          Back to the problem bank
        </Link>
      </PageShell>
    );
  }

  const siblings = PROBLEM_INDEX.filter(
    (p) => p.contest === data.contest && p.year === data.year,
  );
  const position = siblings.findIndex((p) => p.id === data.id);
  const prev = position > 0 ? siblings[position - 1] : null;
  const next =
    position >= 0 && position < siblings.length - 1
      ? siblings[position + 1]
      : null;

  const problemNumber = (data.id.split("-").pop() ?? "").toUpperCase();

  return (
    <PageShell
      title={data.title}
      subtitle={`${data.contest} ${data.year} - Problem ${problemNumber}`}
    >
      <Link
        to="/problem-bank"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-primary"
      >
        <ArrowLeft size={14} /> Back to the list
      </Link>

      {(prev || next) && (
        <div className="flex items-center justify-between gap-3">
          {prev ? (
            <Link
              to="/problem-bank/$id"
              params={{ id: prev.id }}
              className="inline-flex max-w-[45%] items-center gap-2 rounded-full border border-baby-blue/40 px-4 py-2 text-xs uppercase tracking-widest text-baby-blue transition hover:bg-baby-blue/10"
            >
              <ChevronLeft size={14} className="shrink-0" />
              <span className="truncate">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to="/problem-bank/$id"
              params={{ id: next.id }}
              className="inline-flex max-w-[45%] items-center gap-2 rounded-full border border-baby-blue/40 px-4 py-2 text-xs uppercase tracking-widest text-baby-blue transition hover:bg-baby-blue/10"
            >
              <span className="truncate">{next.title}</span>
              <ChevronRight size={14} className="shrink-0" />
            </Link>
          ) : (
            <span />
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
        {data.round && <span>{data.round}</span>}
        {data.topics.map((t) => (
          <span
            key={t}
            className="rounded-full border border-border/60 px-3 py-1"
          >
            {t}
          </span>
        ))}
        <span className="inline-flex items-center gap-2">
          <DifficultyStars value={data.difficulty} />
          {difficultyLabel(data.difficulty)}
        </span>
      </div>

      <div className="rounded-2xl border border-border/50 bg-card/40 p-6 backdrop-blur-sm">
        <h2 className="text-[11px] uppercase tracking-[0.28em] text-primary/80">
          Problem
        </h2>
        <MathText
          text={data.statement}
          className="mt-4 text-sm text-foreground"
        />
        {data.images.map((src) => (
          <img
            key={src}
            src={src}
            alt={`Figure for ${data.title}`}
            loading="lazy"
            className="mt-4 max-w-full rounded-xl border border-border/50"
          />
        ))}
      </div>

      {data.hints.length > 0 && (
        <div className="rounded-2xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <h2 className="text-[11px] uppercase tracking-[0.28em] text-primary/80">
            Hints
          </h2>
          <div className="mt-4 space-y-4">
            {data.hints.slice(0, hintsShown).map((hint, i) => (
              <div key={i} className="text-sm text-muted-foreground">
                <span className="text-foreground">Hint {i + 1}. </span>
                <MathText text={hint} className="inline" />
              </div>
            ))}
            {hintsShown < data.hints.length && (
              <button
                type="button"
                onClick={() => setHintsShown((n) => n + 1)}
                className="rounded-full border border-primary/50 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/10"
              >
                {hintsShown === 0
                  ? "Show a hint"
                  : `Show hint ${hintsShown + 1} of ${data.hints.length}`}
              </button>
            )}
          </div>
        </div>
      )}

      {data.answer && (
        <div className="rounded-2xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <h2 className="text-[11px] uppercase tracking-[0.28em] text-primary/80">
            Final answer
          </h2>
          {showAnswer ? (
            <MathText
              text={data.answer}
              className="mt-4 text-sm text-foreground"
            />
          ) : (
            <button
              type="button"
              onClick={() => setShowAnswer(true)}
              className="mt-4 rounded-full border border-primary/50 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/10"
            >
              Reveal answer
            </button>
          )}
        </div>
      )}

      {data.solution && (
        <div className="rounded-2xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm">
          <h2 className="text-[11px] uppercase tracking-[0.28em] text-primary/80">
            Solution
          </h2>
          {showSolution ? (
            <MathText
              text={data.solution}
              className="mt-4 text-sm text-muted-foreground"
            />
          ) : (
            <button
              type="button"
              onClick={() => setShowSolution(true)}
              className="mt-4 rounded-full border border-primary/50 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/10"
            >
              Reveal full solution
            </button>
          )}
        </div>
      )}

      {data.sourceUrl && (
        <a
          href={data.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="text-xs text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
        >
          Original source
        </a>
      )}
    </PageShell>
  );
}
