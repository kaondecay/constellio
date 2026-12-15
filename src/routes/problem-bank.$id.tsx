import { useEffect, useState, type ReactNode } from "react";
import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { PageShell } from "@/components/PageShell";
import { CompletionToggle } from "@/components/problems/CompletionToggle";
import { MathText } from "@/components/problems/MathText";
import { DifficultyStars } from "@/components/problems/Stars";
import { Reticle } from "@/components/quiz/ui";
import { contestStyle } from "@/lib/contestStyle";
import { useI18n } from "@/lib/i18n";
import { parseNumberInput } from "@/lib/numericAnswer";
import { useProblemCompletions } from "@/lib/problemCompletions";
import { checkProblemAnswer, getProblemById } from "@/lib/problems.functions";

export const Route = createFileRoute("/problem-bank/$id")({
  loader: ({ params }) => getProblemById({ data: params.id }),
  // Each problem gets its own tab title, so tabs, history and shares differ.
  head: ({ loaderData }) => {
    const p = loaderData?.problem;
    const title = p
      ? `${p.title} · ${p.contest}${p.year ? ` ${p.year}` : ""} · Constellio`
      : "Problem · Constellio problem bank";
    return {
      meta: [
        { title },
        {
          name: "description",
          content: "An astronomy olympiad problem with the final answer and a worked solution.",
        },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: "An astronomy olympiad problem with the final answer and a worked solution.",
        },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProblemDetail,
});

const GOLD = "#ffc547";

const mono = "font-[family-name:var(--font-mono)]";

/** Quiet text action (reveal answer, next hint, …). */
// 44px tall below lg (TAP): these are the page's core actions on a phone.
const textAction = `group inline-flex min-h-11 items-center gap-2 py-1 lg:min-h-0 ${mono} text-[11px] tracking-[0.16em] uppercase transition focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none`;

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

  // Prev/next along the contest-year, shown by the title and again after the
  // solution, so a student who has read to the end can move on from there.
  const pager = (where: "top" | "bottom") =>
    prev || next ? (
      <nav
        aria-label={t("pb.problemNav")}
        className={
          where === "top"
            ? "flex items-center gap-2"
            : "flex items-center justify-end gap-2 border-t border-white/[0.06] pt-6"
        }
      >
        {prev ? (
          <Link
            to="/problem-bank/$id"
            params={{ id: prev.id }}
            aria-label={`${t("pb.prev")}: ${prev.title}`}
            title={`${t("pb.prev")}: ${prev.title}`}
            className="inline-flex size-11 items-center lg:size-10 justify-center rounded-full border border-white/[0.1] text-muted-foreground transition hover:border-baby-blue/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
          >
            <ArrowLeft size={15} aria-hidden="true" />
          </Link>
        ) : null}
        {next ? (
          <Link
            to="/problem-bank/$id"
            params={{ id: next.id }}
            title={next.title}
            className="group inline-flex h-11 items-center lg:h-10 gap-2 rounded-full border border-primary/35 bg-primary/[0.06] pr-3.5 pl-4 text-sm font-medium text-primary transition hover:border-primary/60 hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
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
    ) : null;

  return (
    <PageShell
      title={data.title}
      titleClassName="text-foreground [overflow-wrap:anywhere]"
      titleSuffix={<CompletionToggle problemId={data.id} size="md" />}
      titleAside={pager("top")}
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

        {/* Numerical answer check: a baby-blue readout strip */}
        {data.numericCheck ? (
          <AnswerCheck key={data.id} problemId={data.id} unit={data.numericCheck.unit} />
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

        {pager("bottom")}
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

type CheckState =
  | { kind: "idle" }
  | { kind: "busy" }
  | { kind: "correct"; saved: boolean }
  | { kind: "incorrect" }
  | { kind: "invalid" }
  | { kind: "error" };

/**
 * "Check your answer": the typed value is graded on the server (10% relative
 * tolerance), so the target never reaches the page. A right answer marks the
 * problem completed for a signed-in user.
 */
function AnswerCheck({ problemId, unit }: { problemId: string; unit: string | null }) {
  const { t } = useI18n();
  const check = useServerFn(checkProblemAnswer);
  const { signedIn, markCompleted } = useProblemCompletions();
  const here = useRouterState({ select: (s) => s.location.href });
  const [value, setValue] = useState("");
  const [state, setState] = useState<CheckState>({ kind: "idle" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    if (parseNumberInput(value) === null) {
      setState({ kind: "invalid" });
      return;
    }
    setState({ kind: "busy" });
    try {
      const { result } = await check({ data: { id: problemId, value } });
      if (result === "correct") {
        if (signedIn) void markCompleted(problemId);
        setState({ kind: "correct", saved: signedIn });
      } else if (result === "incorrect") setState({ kind: "incorrect" });
      else if (result === "invalid") setState({ kind: "invalid" });
      else setState({ kind: "error" });
    } catch {
      setState({ kind: "error" });
    }
  }

  const feedback =
    state.kind === "correct" ? (
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#86efac]">
        <span
          aria-hidden="true"
          className="inline-flex size-[1.125rem] items-center justify-center rounded-full bg-[#a7f3c4] text-[#14532d]"
        >
          <Check strokeWidth={3.25} className="size-[11px]" />
        </span>
        <span className="font-medium">{t("pb.check.correct")}</span>
        <span className="text-muted-foreground">
          {state.saved ? (
            t("pb.check.saved")
          ) : (
            <Link
              to="/quiz"
              search={{ next: here }}
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              {t("pb.check.signIn")}
            </Link>
          )}
        </span>
      </p>
    ) : state.kind === "incorrect" ? (
      <p className="text-sm text-[#ffb4a8]">
        <span className="font-medium">{t("pb.check.tryAgain")}</span>{" "}
        <span className="text-muted-foreground">{t("pb.check.tryAgainBody")}</span>
      </p>
    ) : state.kind === "invalid" ? (
      <p className="text-sm text-muted-foreground">{t("pb.check.invalid")}</p>
    ) : state.kind === "error" ? (
      <p className="text-sm text-muted-foreground">{t("pb.check.error")}</p>
    ) : null;

  const ring =
    state.kind === "correct"
      ? "border-[#86efac]/60"
      : state.kind === "incorrect"
        ? "border-[#ffb4a8]/50"
        : "border-white/[0.1] hover:border-white/[0.18] focus:border-baby-blue/60";

  return (
    <section aria-labelledby="pb-check" className="border-y border-white/[0.08]">
      <div className="grid gap-x-8 gap-y-3 border-l-2 border-baby-blue/60 py-5 pl-5 sm:grid-cols-[14rem_1fr] sm:items-baseline sm:pl-6">
        <h2
          id="pb-check"
          className={`flex items-center gap-2.5 ${mono} text-[11px] tracking-[0.18em] text-muted-foreground uppercase`}
        >
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-baby-blue shadow-[0_0_8px_var(--baby-blue-glow)]"
          />
          {t("pb.check.title")}
        </h2>
        <form onSubmit={submit} className="min-w-0" noValidate>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <label htmlFor="pb-check-input" className="sr-only">
              {t("pb.check.label")}
            </label>
            <input
              id="pb-check-input"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              spellCheck={false}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (state.kind !== "busy") setState({ kind: "idle" });
              }}
              placeholder="1.234e9"
              aria-describedby="pb-check-hint pb-check-feedback"
              className={`h-10 w-44 rounded-lg border bg-white/[0.02] px-3 ${mono} text-[14px] text-foreground tabular-nums outline-none transition duration-200 placeholder:text-muted-foreground/40 focus:bg-white/[0.035] focus:ring-2 focus:ring-baby-blue/15 ${ring}`}
            />
            {unit ? (
              <MathText text={unit} className="w-auto text-sm text-muted-foreground [&_p]:inline" />
            ) : null}
            <button
              type="submit"
              disabled={state.kind === "busy" || !value.trim()}
              className={`${textAction} text-baby-blue hover:text-foreground disabled:pointer-events-none disabled:opacity-45`}
            >
              {t("pb.check.submit")}
              <ArrowRight
                size={13}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>
          </div>
          <p id="pb-check-hint" className="mt-2 text-xs text-muted-foreground/70">
            {t("pb.check.hint")}
          </p>
          <div id="pb-check-feedback" aria-live="polite" className="mt-2 empty:hidden">
            {feedback}
          </div>
        </form>
      </div>
    </section>
  );
}
