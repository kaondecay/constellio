import { useEffect, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { PageShell } from "@/components/PageShell";
import { MathText } from "@/components/problems/MathText";
import { DifficultyStars } from "@/components/problems/Stars";
import { Reticle } from "@/components/quiz/ui";
import { contestStyle } from "@/lib/contestStyle";
import { useI18n } from "@/lib/i18n";
import { getProblemById } from "@/lib/problems.functions";

export const Route = createFileRoute("/problem-bank/$id")({
  loader: ({ params }) => getProblemById({ data: params.id }),
  head: () => ({
    meta: [
      { title: "Problem · Constellio problem bank" },
      {
        name: "description",
        content: "An astronomy olympiad problem with the final answer and a worked solution.",
      },
      { property: "og:title", content: "Problem · Constellio problem bank" },
      {
        property: "og:description",
        content: "An astronomy olympiad problem with the final answer and a worked solution.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProblemDetail,
});

const GOLD = "#ffc547";

const mono = "font-[family-name:var(--font-mono)]";

/** Quiet text action (reveal answer, next hint, …). */
const textAction = `group inline-flex items-center gap-2 py-1 ${mono} text-[11px] tracking-[0.16em] uppercase transition focus-visible:ring-2 focus-visible:ring-[#ffc547]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none`;

function ProblemDetail() {
  const { id } = Route.useParams();
  const { problem: data, siblings } = Route.useLoaderData();
  const { t } = useI18n();
  const [hintsShown, setHintsShown] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setHintsShown(0);
    setShowAnswer(false);
    setShowSolution(false);
  }, [id]);

  if (!data) {
    return (
      <PageShell title={t("pb.notFound")}>
        <Link
          to="/problem-bank"
          className="text-sm text-primary underline-offset-4 hover:underline"
        >
          {t("pb.backToBank")}
        </Link>
      </PageShell>
    );
  }

  const position = siblings.findIndex((p) => p.id === data.id);
  const prev = position > 0 ? siblings[position - 1] : null;
  const next = position >= 0 && position < siblings.length - 1 ? siblings[position + 1] : null;

  // "ioaa-07-05" → #05; a sub-part id like "ioaajr-22-01-4" → #04.
  const last = data.id.split("-").pop() ?? "";
  const problemNumber = /^\d+$/.test(last) ? last.padStart(2, "0") : last.toUpperCase();

  const tag = `inline-flex items-center rounded-full border px-2.5 py-0.5 ${mono} text-[10.5px] tracking-wider whitespace-nowrap transition focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none`;

  return (
    <PageShell
      title={data.title}
      titleClassName="text-foreground [overflow-wrap:anywhere]"
      titleAside={
        prev || next ? (
          <nav aria-label={t("pb.title")} className="flex items-center gap-2">
            {prev ? (
              <Link
                to="/problem-bank/$id"
                params={{ id: prev.id }}
                aria-label={`${t("pb.prev")}: ${prev.title}`}
                title={`${t("pb.prev")}: ${prev.title}`}
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/[0.1] text-muted-foreground transition hover:border-baby-blue/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
              >
                <ArrowLeft size={15} aria-hidden="true" />
              </Link>
            ) : null}
            {next ? (
              <Link
                to="/problem-bank/$id"
                params={{ id: next.id }}
                title={next.title}
                className="group inline-flex h-10 items-center gap-2 rounded-full border border-primary/35 bg-primary/[0.06] pr-3.5 pl-4 text-sm font-medium text-primary transition hover:border-primary/60 hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
              >
                {t("pb.next")}
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            ) : null}
          </nav>
        ) : null
      }
      meta={
        <div className="flex flex-wrap items-center gap-2">
          <span className={`${mono} mr-1 text-xs tracking-[0.12em] text-baby-blue tabular-nums`}>
            #{problemNumber}
          </span>
          <Link
            to="/problem-bank"
            search={{ contest: data.contest, ...(data.year ? { year: data.year } : {}) }}
            title={t("pb.filterBy", { name: `${data.contest} ${data.year || ""}`.trim() })}
            className={`${tag} ${contestStyle(data.contest).badge} hover:brightness-125`}
          >
            {data.contest}
            {data.year ? <span className="ml-1.5 opacity-75">{data.year}</span> : null}
          </Link>
          {data.round ? (
            <Link
              to="/problem-bank"
              search={{ round: data.round }}
              title={t("pb.filterBy", { name: data.round })}
              className={`${tag} border-white/[0.12] text-muted-foreground hover:border-primary/40 hover:text-primary`}
            >
              {data.round}
            </Link>
          ) : null}
        </div>
      }
    >
      {/* Topics and difficulty (the stars show their label on hover) */}
      {data.topics.length || data.difficulty ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 border-b border-white/[0.08] pb-4 text-xs text-muted-foreground">
          {data.topics.map((topic) => (
            <Link
              key={topic}
              to="/problem-bank"
              search={{ category: topic }}
              title={t("pb.filterBy", { name: topic })}
              className={`rounded-full border border-white/[0.08] px-2 py-0.5 ${mono} text-[10px] tracking-[0.12em] uppercase transition hover:border-primary/40 hover:text-primary`}
            >
              {topic}
            </Link>
          ))}
          <DifficultyStars value={data.difficulty} />
        </div>
      ) : null}

      <div className="space-y-14 pt-6 md:space-y-16">
        {/* Problem statement, framed by reticle ticks */}
        <section aria-labelledby="pb-statement">
          <SectionMark id="pb-statement" label={t("pb.statement")} />
          <Reticle className="mt-5">
            <div className="border-y border-white/[0.08] px-1 py-8 sm:px-6 md:py-10">
              <MathText
                text={data.statement}
                className="max-w-[68ch] text-[15px] leading-7 text-foreground/90 [&_.katex-display]:my-6"
              />
              {data.images.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt={t("pb.figure", { title: data.title })}
                  loading="lazy"
                  className="mt-6 max-w-full rounded-lg border border-white/[0.08]"
                />
              ))}
            </div>
          </Reticle>
        </section>

        {data.hints.length > 0 ? (
          <section aria-labelledby="pb-hints" className="max-w-[68ch]">
            <h2
              id="pb-hints"
              className={`${mono} text-[11px] tracking-[0.18em] text-baby-blue/80 uppercase`}
            >
              {t("pb.hints")}
            </h2>
            <div className="mt-3 space-y-3">
              {data.hints.slice(0, hintsShown).map((hint, i) => (
                <div
                  key={i}
                  className="border-l border-baby-blue/30 pl-4 text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="text-foreground">{t("pb.hintN", { n: i + 1 })} </span>
                  <MathText text={hint} className="inline" />
                </div>
              ))}
              {hintsShown < data.hints.length ? (
                <button
                  type="button"
                  onClick={() => setHintsShown((n) => n + 1)}
                  className={`${textAction} text-baby-blue hover:text-foreground`}
                >
                  {hintsShown === 0
                    ? t("pb.showHint")
                    : t("pb.showHintN", { n: hintsShown + 1, total: data.hints.length })}
                  <ArrowRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* Final answer: a gold readout strip */}
        {data.answer ? (
          <section aria-labelledby="pb-answer" className="border-y border-white/[0.08]">
            <div className="grid gap-x-8 gap-y-3 border-l-2 border-[#ffc547]/70 py-5 pl-5 sm:grid-cols-[14rem_1fr] sm:items-baseline sm:pl-6">
              <h2
                id="pb-answer"
                className={`flex items-center gap-2.5 ${mono} text-[11px] tracking-[0.18em] text-muted-foreground uppercase`}
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-[#ffc547] shadow-[0_0_8px_rgba(255,197,71,0.6)]"
                />
                {t("pb.answer")}
              </h2>
              <div className="min-w-0">
                {showAnswer ? (
                  <MathText
                    text={data.answer}
                    className="text-base font-medium text-[#ffc547] [text-shadow:0_0_18px_rgba(255,197,71,0.2)] [&_.katex-display]:my-2"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowAnswer(true)}
                    className={`${textAction} text-[#ffc547]/90 hover:text-[#ffc547]`}
                  >
                    {t("pb.revealAnswer")}
                    <ArrowRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </button>
                )}
              </div>
            </div>
          </section>
        ) : null}

        {/* Worked solution: open derivation log */}
        {data.solution ? (
          <section
            aria-labelledby="pb-solution"
            // The answer strip's bottom hairline already divides; add one only without it.
            className={data.answer ? "" : "border-t border-white/[0.08] pt-8"}
          >
            <SectionMark id="pb-solution" label={t("pb.solution")} />
            <div className="mt-6">
              {showSolution ? (
                <MathText
                  text={data.solution}
                  className="max-w-[68ch] text-[15px] leading-7 text-muted-foreground [&_.katex-display]:my-6"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSolution(true)}
                  className={`${textAction} text-primary hover:text-foreground`}
                >
                  {t("pb.revealSolution")}
                  <ArrowRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>
              )}
            </div>
          </section>
        ) : null}

        {data.sourceUrl ? (
          <p className="border-t border-white/[0.06] pt-6">
            <a
              href={data.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
            >
              {t("pb.source")}
            </a>
          </p>
        ) : null}
      </div>
    </PageShell>
  );
}

/** "PROBLEM STATEMENT" with a small gold orbit dot. */
function SectionMark({ id, label }: { id: string; label: ReactNode }) {
  return (
    <h2
      id={id}
      className={`flex items-center gap-3 ${mono} text-[11px] tracking-[0.18em] text-primary/80 uppercase`}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0">
        <circle cx={8} cy={8} r={6.5} fill="none" stroke="white" strokeOpacity={0.15} />
        <circle cx={8} cy={8} r={1.6} fill={GOLD} />
      </svg>
      {label}
    </h2>
  );
}
