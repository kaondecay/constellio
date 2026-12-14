import { useEffect, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { PageShell } from "@/components/PageShell";
import { ContestBadge } from "@/components/problems/ContestBadge";
import { MathText } from "@/components/problems/MathText";
import { DifficultyStars } from "@/components/problems/Stars";
import { Reticle } from "@/components/quiz/ui";
import { useI18n, type TKey } from "@/lib/i18n";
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

function difficultyKey(value: number): TKey {
  const n = Number.isInteger(value) && value >= 1 && value <= 5 ? value : 3;
  return `pb.diff.${n}` as TKey;
}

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

  const problemNumber = (data.id.split("-").pop() ?? "").toUpperCase();

  return (
    <PageShell
      title={data.title}
      subtitle={`${data.contest} ${data.year} · ${t("pb.problemNo", { n: problemNumber })}`}
      titleClassName="text-foreground [overflow-wrap:anywhere]"
    >
      {/* Celestial bearing: back, then previous / next along one hairline */}
      <nav aria-label={t("pb.title")} className="border-b border-white/[0.08] pb-4">
        <Link
          to="/problem-bank"
          className={`inline-flex items-center gap-2 ${mono} text-[11px] tracking-widest text-muted-foreground uppercase transition hover:text-primary`}
        >
          <ArrowLeft size={14} aria-hidden="true" /> {t("pb.back")}
        </Link>

        {prev || next ? (
          <div className="mt-4 grid grid-cols-2 gap-6">
            <div className="min-w-0">
              {prev ? (
                <BearingLink id={prev.id} title={prev.title} label={t("pb.prev")} dir="prev" />
              ) : null}
            </div>
            <div className="min-w-0 text-right">
              {next ? (
                <BearingLink id={next.id} title={next.title} label={t("pb.next")} dir="next" />
              ) : null}
            </div>
          </div>
        ) : null}
      </nav>

      {/* Meta: contest, round, topics, difficulty */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs text-muted-foreground">
        <Link
          to="/problem-bank"
          search={{ contest: data.contest, ...(data.year ? { year: data.year } : {}) }}
          className="rounded-full transition hover:opacity-100 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
        >
          <ContestBadge
            contest={data.contest}
            year={data.year}
            className="opacity-85 transition hover:opacity-100"
          />
        </Link>
        {data.round ? <span>{data.round}</span> : null}
        {data.topics.map((topic) => (
          <Link
            key={topic}
            to="/problem-bank"
            search={{ category: topic }}
            className={`rounded-full border border-white/[0.08] px-2 py-0.5 ${mono} text-[10px] tracking-[0.12em] uppercase transition hover:border-primary/40 hover:text-primary`}
          >
            {topic}
          </Link>
        ))}
        <span className="inline-flex items-center gap-2">
          <DifficultyStars value={data.difficulty} />
          {t(difficultyKey(data.difficulty))}
        </span>
      </div>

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

/** Previous / next problem as a plain directional link with the title beneath. */
function BearingLink({
  id,
  title,
  label,
  dir,
}: {
  id: string;
  title: string;
  label: string;
  dir: "prev" | "next";
}) {
  return (
    <Link
      to="/problem-bank/$id"
      params={{ id }}
      className="group block rounded-sm focus-visible:ring-2 focus-visible:ring-baby-blue/60 focus-visible:outline-none"
    >
      <span
        className={`inline-flex items-center gap-1.5 text-sm font-medium text-baby-blue transition group-hover:text-foreground ${
          dir === "next" ? "flex-row-reverse" : ""
        }`}
      >
        {dir === "prev" ? (
          <ArrowLeft
            size={14}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5"
          />
        ) : (
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          />
        )}
        {label}
      </span>
      <span className="mt-1 block truncate text-xs text-muted-foreground/70">{title}</span>
    </Link>
  );
}
