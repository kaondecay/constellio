import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, X } from "lucide-react";

import { PageShell } from "@/components/PageShell";
import { SignedInReadout } from "@/components/SignedInAs";
import { ChoiceList } from "@/components/problems/ChoiceList";
import { CompletionToggle } from "@/components/problems/CompletionToggle";
import { MathInline, MathText } from "@/components/problems/MathText";
import { problemChoices } from "@/lib/quizChoices";
import { DifficultyStars } from "@/components/problems/Stars";
import { recallListSearch, topicLabel } from "@/components/problems/bankContext";
import { useReturnTo } from "@/hooks/use-return-to";
import { contestStyle } from "@/lib/contestStyle";
import { useI18n, type Lang, type TKey } from "@/lib/i18n";
import {
  parseNumericInput,
  type NumericCheck,
  type NumericCheckInfo,
  type NumericInputProblem,
} from "@/lib/numericAnswer";
import { useProblemCompletions } from "@/lib/problemCompletions";
import type { ProblemBankSearch } from "@/lib/problems";
import { problemDescription } from "@/lib/problemSeo";
import {
  checkProblemAnswer,
  checkProblemParts,
  getProblemById,
  PROBLEM_STALE_TIME,
  type ProblemView,
} from "@/lib/problems.functions";
import { contestLanguage } from "@/lib/quizPractice";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/problem-bank/$id")({
  loader: async ({ params }) => {
    const { problem, siblings } = await getProblemById({ data: params.id });
    // A real HTTP 404 for an id no file has, not a 200 with an error message.
    if (!problem) throw notFound();
    return { problem, siblings };
  },
  staleTime: PROBLEM_STALE_TIME,
  // Each problem gets its own tab title, so tabs, history and shares differ.
  head: ({ loaderData }) => {
    // No loader data: the problem does not exist. Keep it out of search results.
    if (!loaderData) {
      return {
        meta: [
          { title: "Problem · Constellio problem bank" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const p = loaderData.problem;
    const title = `${p.title} · ${p.contest}${p.year ? ` ${p.year}` : ""} · Constellio`;
    const description = problemDescription(p);
    const canonical = canonicalUrl(`/problem-bank/${encodeURIComponent(p.id)}`);
    return {
      links: [{ rel: "canonical", href: canonical }],
      meta: [
        { property: "og:url", content: canonical },
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
    };
  },
  component: ProblemDetail,
  notFoundComponent: ProblemNotFound,
});

const mono = "font-[family-name:var(--font-mono)]";
/** Polar Blue focus ring on every custom control (Two Temperatures). */
const focusRing =
  "focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";
/** 44px tall below lg (TAP), compact on desktop. */
const TAP = "min-h-11 lg:min-h-9";
/** Mono label of the instrument layer. */
const monoLabel = `${mono} text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase`;
/** Content that appears on request: fade plus a small rise, off under reduced motion. */
const reveal =
  "animate-in fade-in-0 slide-in-from-top-1 duration-300 ease-out motion-reduce:animate-none";

/** Hairline ghost pill: hints and the answer. */
const ghostPill = `group inline-flex ${TAP} items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 text-sm text-foreground/85 transition duration-200 hover:border-white/25 hover:text-foreground disabled:pointer-events-none disabled:opacity-40 ${focusRing}`;
/** Starlight Gold pill: the two actions that matter (check, worked solution). No halo. */
const goldPill = `group inline-flex ${TAP} items-center gap-2 rounded-full border border-[#ffc547]/50 bg-[#ffc547]/10 px-5 text-sm font-semibold text-[#ffc547] transition duration-200 hover:border-[#ffc547]/80 hover:bg-[#ffc547]/[0.18] disabled:pointer-events-none disabled:opacity-40 ${focusRing}`;

const nudge = "transition-transform duration-200 group-hover:translate-x-0.5";

/** A title for tooltips and screen readers: math delimiters dropped. */
const plain = (title: string) => title.replace(/\$+/g, "").replace(/\s+/g, " ").trim();

/** The title in the chosen language; English when there is no translation. */
const titleIn = (lang: Lang, p: { title: string; titleRo?: string }) =>
  (lang === "ro" && p.titleRo) || p.title;

/** Moves focus to content that replaced the button that revealed it. */
function focusSoon(ref: RefObject<HTMLElement | null>) {
  requestAnimationFrame(() => ref.current?.focus({ preventScroll: true }));
}

/** The list's last filters and page (this tab), for the archive link. */
function useListSearch() {
  const [search, setSearch] = useState<ProblemBankSearch & { page?: number }>({});
  useEffect(() => {
    setSearch(recallListSearch() as ProblemBankSearch & { page?: number });
  }, []);
  return search;
}

function BackLink({ search }: { search: ProblemBankSearch }) {
  const { t } = useI18n();
  return (
    <Link
      to="/problem-bank"
      search={search}
      aria-label={t("pb.backLabel")}
      className={`group -ml-3 inline-flex ${TAP} items-center gap-2 rounded-full px-3 ${mono} text-[11px] tracking-[0.2em] text-muted-foreground uppercase transition hover:text-foreground ${focusRing}`}
    >
      <ArrowLeft
        size={14}
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:-translate-x-0.5"
      />
      {t("pb.back")}
    </Link>
  );
}

function ProblemNotFound() {
  const { t } = useI18n();
  const search = useListSearch();
  return (
    <PageShell narrow lead={<BackLink search={search} />} title={t("pb.notFound")}>
      <Link to="/problem-bank" className={ghostPill}>
        {t("pb.backToBank")}
        <ArrowRight size={14} aria-hidden="true" className={nudge} />
      </Link>
    </PageShell>
  );
}

function ProblemDetail() {
  const { id } = Route.useParams();
  const { problem: data, siblings } = Route.useLoaderData();
  // "en" on the server and on first paint; a saved "ro" applies after mount.
  const { t, lang } = useI18n();
  const title = titleIn(lang, data);
  const statement = (lang === "ro" && data.statementRo) || data.statement;
  const solution = (lang === "ro" && data.solutionRo) || data.solution;
  const [hintsShown, setHintsShown] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const backSearch = useListSearch();

  const lastHintRef = useRef<HTMLDivElement>(null);
  const answerRef = useRef<HTMLDivElement>(null);
  const solutionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHintsShown(0);
    setShowAnswer(false);
    setShowSolution(false);
  }, [id]);

  const { signedIn, markCompleted } = useProblemCompletions();
  const navigate = useNavigate();

  const position = siblings.findIndex((p) => p.id === data.id);
  const prev = position > 0 ? siblings[position - 1] : null;
  const next = position >= 0 && position < siblings.length - 1 ? siblings[position + 1] : null;

  // ← / → move along the paper, unless the student is typing or holds a modifier.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      // A formula strip scrolled sideways keeps its arrow keys.
      if (el?.closest?.(".katex-display")) return;
      const target = e.key === "ArrowLeft" ? prev : next;
      if (!target) return;
      e.preventDefault();
      void navigate({ to: "/problem-bank/$id", params: { id: target.id } });
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, navigate]);

  // A grilă: the a)–d) options become answer rows; the stem stays as written.
  // Only -g- files and `mcq: true` ones: theory problems also label their parts (a)–(d).
  const grila = useMemo(
    () => problemChoices(data.id, data.contest, statement, data.answer, data.mcq),
    [data, statement],
  );

  const backLink = <BackLink search={backSearch} />;

  // The language of the text on show. The page around it stays in the visitor's
  // interface language, so the tag goes on the problem text, not on <html>.
  const paperLang = contestLanguage(data.contest);
  const textLang = (translated?: string) => (lang === "ro" && translated ? "ro" : paperLang);

  const paperName = `${data.contest}${data.year ? ` ${data.year}` : ""}`;
  const level =
    Number.isInteger(data.difficulty) && data.difficulty >= 1 && data.difficulty <= 5
      ? data.difficulty
      : 3;

  const tag = `inline-flex ${TAP} items-center rounded-full border px-2.5 ${mono} text-[10.5px] tracking-wider whitespace-nowrap transition lg:min-h-0 lg:py-0.5 ${focusRing}`;
  // One hairline tick between groups, same height and spacing everywhere.
  const rule = (
    <span aria-hidden="true" className="mx-1 hidden h-3.5 w-px shrink-0 bg-white/[0.12] sm:block" />
  );

  // Top bar: archive link on the left, position and compact prev/next on the right.
  const lead = (
    <div className="flex items-center justify-between gap-4">
      {backLink}
      {position >= 0 && siblings.length > 1 ? (
        <nav aria-label={t("pb.problemNav")} className="flex items-center gap-1">
          <span
            className={`mr-2 ${mono} text-[11px] tracking-[0.18em] text-muted-foreground/70 tabular-nums`}
            aria-label={t("pb.position", {
              n: position + 1,
              total: siblings.length,
              name: paperName,
            })}
          >
            <span className="text-baby-blue">{String(position + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="mx-1 text-muted-foreground/40">
              /
            </span>
            {String(siblings.length).padStart(2, "0")}
          </span>
          <StepLink target={prev} label={t("pb.prev")} side="prev" />
          <StepLink target={next} label={t("pb.next")} side="next" />
        </nav>
      ) : null}
    </div>
  );

  // Instrumentation: code, contest + year, round, chapters, difficulty.
  const meta = (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-white/[0.08] py-3">
      <span
        title={t("pb.code")}
        className={`${mono} text-[11.5px] tracking-[0.14em] text-baby-blue uppercase tabular-nums`}
      >
        {data.id}
      </span>
      {rule}
      <Link
        to="/problem-bank"
        search={{ contest: data.contest, ...(data.year ? { year: data.year } : {}) }}
        title={t("pb.filterBy", { name: paperName })}
        className={`${tag} ${contestStyle(data.contest).badge} hover:brightness-125`}
      >
        {data.contest}
        {data.year ? <span className="ml-1.5 tabular-nums opacity-75">{data.year}</span> : null}
      </Link>
      {data.round ? (
        <Link
          to="/problem-bank"
          search={{ round: data.round }}
          title={t("pb.filterBy", { name: data.round })}
          className={`${tag} border-white/[0.1] text-muted-foreground hover:border-white/25 hover:text-foreground`}
        >
          {data.round}
        </Link>
      ) : null}
      {data.topics.length ? (
        <>
          {rule}
          <span className="inline-flex flex-wrap items-center gap-x-1.5">
            {data.topics.map((topic, i) => (
              <span key={topic} className="inline-flex items-center gap-x-1.5">
                {i > 0 ? (
                  <span aria-hidden="true" className="text-muted-foreground/35">
                    ·
                  </span>
                ) : null}
                <Link
                  to="/problem-bank"
                  search={{ category: topic }}
                  title={t("pb.filterBy", { name: topicLabel(t, topic) })}
                  className={`inline-flex ${TAP} items-center rounded-full text-[13px] text-muted-foreground underline-offset-4 transition hover:text-foreground hover:underline lg:min-h-0 ${focusRing}`}
                >
                  {topicLabel(t, topic)}
                </Link>
              </span>
            ))}
          </span>
        </>
      ) : null}
      <span className="ml-auto inline-flex items-center gap-3 sm:pl-2">
        <span className={`${monoLabel} tracking-[0.18em]`}>{t(`pb.diff.${level}` as TKey)}</span>
        <DifficultyStars value={data.difficulty} />
      </span>
    </div>
  );

  const answerLetter = grila?.correct ?? null;

  return (
    <PageShell
      narrow
      lead={lead}
      title={
        <span lang={textLang(data.titleRo)}>
          <MathInline text={title} />
        </span>
      }
      titleClassName="text-foreground [overflow-wrap:anywhere]"
      titleSuffix={<CompletionToggle problemId={data.id} size="md" />}
      meta={meta}
      account={<SignedInReadout />}
    >
      <div className="space-y-14 md:space-y-16">
        {/* Problem statement: open text on the sky, figures in a hairline frame */}
        <section aria-labelledby="pb-statement">
          <SectionLabel id="pb-statement">{t("pb.statement")}</SectionLabel>
          <div lang={textLang(data.statementRo)}>
            <MathText
              text={grila ? grila.text : statement}
              className="mt-5 text-[16px] leading-[1.8] text-foreground/90 [&_.katex]:text-[1.04em] [&_.katex-display]:my-7 [&_img]:mx-auto [&_img]:my-7 [&_img]:rounded-xl [&_img]:border [&_img]:border-white/[0.08] [&_img]:bg-white/[0.02] [&_img]:p-2 sm:[&_img]:p-3"
            />
          </div>
          {data.images.map((src, i) => (
            <figure
              key={src}
              className="mt-8 rounded-xl border border-white/[0.08] bg-white/[0.02] p-2 sm:p-3"
            >
              <img
                src={src}
                alt={t("pb.figure", { title: plain(title) })}
                loading="lazy"
                className="mx-auto max-w-full rounded-lg"
              />
              <figcaption
                className={`mt-2 px-1 ${mono} text-[10px] tracking-[0.22em] text-muted-foreground/60 uppercase tabular-nums`}
              >
                Fig. {i + 1}
              </figcaption>
            </figure>
          ))}
          {grila ? (
            <div role="group" aria-label={t("pb.choices")} className="mt-8">
              <ChoiceList
                lang={textLang(data.statementRo)}
                key={data.id}
                choices={grila.choices}
                correct={grila.correct}
                revealed={showAnswer}
                onCorrect={() => {
                  if (signedIn) void markCompleted(data.id);
                }}
              />
            </div>
          ) : null}
        </section>

        {/* Study: a log of progressive controls, one hairline row each */}
        {data.hints.length || data.numericCheck || data.partChecks || data.answer ? (
          <section aria-label={t("pb.study")} className="border-t border-white/[0.08]">
            {data.hints.length > 0 ? (
              <LogRow
                id="pb-hints"
                label={t("pb.hints")}
                readout={
                  <span className="tabular-nums">
                    <span className="text-baby-blue">{hintsShown}</span>/{data.hints.length}
                  </span>
                }
              >
                {hintsShown > 0 ? (
                  <ol className="mb-4 space-y-3">
                    {data.hints.slice(0, hintsShown).map((hint, i) => (
                      <li key={i} className={reveal}>
                        <div
                          ref={i === hintsShown - 1 ? lastHintRef : undefined}
                          tabIndex={-1}
                          className="border-l border-baby-blue/40 pl-4 text-[15px] leading-7 text-foreground/80 outline-none"
                        >
                          <span className={`mr-2 ${mono} text-[10.5px] tracking-[0.18em] text-baby-blue/80 uppercase`}>
                            {t("pb.hintN", { n: i + 1 })}
                          </span>
                          <span lang={paperLang}>
                            <MathText text={hint} className="inline [&>p]:inline" />
                          </span>
                        </div>
                      </li>
                    ))}
                  </ol>
                ) : null}
                {hintsShown < data.hints.length ? (
                  <button
                    type="button"
                    onClick={() => {
                      setHintsShown((n) => n + 1);
                      focusSoon(lastHintRef);
                    }}
                    className={ghostPill}
                  >
                    {hintsShown === 0
                      ? t("pb.showHint")
                      : t("pb.showHintN", { n: hintsShown + 1, total: data.hints.length })}
                    <ArrowRight size={14} aria-hidden="true" className={nudge} />
                  </button>
                ) : null}
              </LogRow>
            ) : null}

            {data.numericCheck ? (
              <AnswerCheck key={data.id} problemId={data.id} info={data.numericCheck} />
            ) : null}
            {data.partChecks ? (
              <PartsCheck key={data.id} problemId={data.id} parts={data.partChecks} />
            ) : null}

            {data.answer ? (
              <LogRow id="pb-answer" label={t("pb.answer")} inline>
                {showAnswer ? (
                  // A gold-edged readout right beside its label; the one lit
                  // element of the study sheet.
                  <div
                    ref={answerRef}
                    tabIndex={-1}
                    className={`inline-flex max-w-full items-center gap-3 border border-[#ffc547]/35 bg-[#ffc547]/[0.05] px-4 py-2 outline-none ${
                      data.answer.length > 48 ? "rounded-xl" : "rounded-full"
                    } ${reveal}`}
                  >
                    {answerLetter !== null ? (
                      <span
                        className={`inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-[#ffc547]/45 ${mono} text-[12px] text-[#ffc547]`}
                      >
                        {"ABCDE"[answerLetter]}
                      </span>
                    ) : null}
                    <MathInline
                      lang={paperLang}
                      text={answerLetter !== null && grila ? grila.choices[answerLetter] : data.answer}
                      className={`min-w-0 ${mono} text-[15px] leading-snug text-[#ffc547] tabular-nums [overflow-wrap:anywhere] [text-shadow:0_0_16px_rgba(255,197,71,0.2)]`}
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setShowAnswer(true);
                      focusSoon(answerRef);
                    }}
                    aria-controls="pb-answer"
                    className={ghostPill}
                  >
                    {t("pb.revealAnswer")}
                    <ArrowRight size={14} aria-hidden="true" className={nudge} />
                  </button>
                )}
              </LogRow>
            ) : null}
          </section>
        ) : null}

        {/* Worked solution: hidden until opened, then a long derivation on a gold rule */}
        {solution ? (
          <section aria-labelledby="pb-solution">
            <SectionLabel id="pb-solution" gold>
              {t("pb.solution")}
            </SectionLabel>
            {showSolution ? (
              // A warm gold rule down the derivation, fading out towards the end.
              <div
                ref={solutionRef}
                tabIndex={-1}
                className={`relative mt-6 pl-6 outline-none before:absolute before:top-1 before:bottom-0 before:left-0 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-[#ffc547]/60 before:via-[#ffc547]/25 before:to-[#ffc547]/5 sm:pl-8 ${reveal}`}
              >
                <div lang={textLang(data.solutionRo)}>
                  <MathText
                    text={solution}
                    className="space-y-5 text-[15.5px] leading-[1.85] text-foreground/85 [&_.katex]:text-[1.04em] [&_.katex-display]:my-6 [&_.katex-display]:py-1 [&_img]:mx-auto [&_img]:my-7 [&_img]:rounded-xl [&_img]:border [&_img]:border-white/[0.08] [&_img]:bg-white/[0.02] [&_img]:p-2"
                  />
                </div>
              </div>
            ) : (
              <div className="mt-5 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                  {t("pb.solutionHidden")}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowSolution(true);
                    focusSoon(solutionRef);
                  }}
                  className={`${goldPill} shrink-0`}
                >
                  {t("pb.revealSolution")}
                  <ArrowRight size={14} aria-hidden="true" className={nudge} />
                </button>
              </div>
            )}
          </section>
        ) : null}

        {data.sourceUrl ? (
          <p>
            <a
              href={data.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className={`group inline-flex ${TAP} items-center gap-1.5 rounded-full ${mono} text-[11px] tracking-[0.18em] text-muted-foreground uppercase transition hover:text-foreground ${focusRing}`}
            >
              {t("pb.source")}
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </p>
        ) : null}

        {/* Bottom navigation, reachable after the solution too */}
        {prev || next ? (
          <nav
            aria-label={t("pb.problemNav")}
            className="grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6"
          >
            <PagerCard target={prev} side="prev" />
            <PagerCard target={next} side="next" />
          </nav>
        ) : null}
      </div>
    </PageShell>
  );
}

/** "PROBLEM STATEMENT": mono label with a small orbit mark; gold for the solution. */
function SectionLabel({
  id,
  gold = false,
  children,
}: {
  id: string;
  gold?: boolean;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      className={`flex items-center gap-3 ${mono} text-[10.5px] tracking-[0.22em] uppercase ${
        gold ? "text-[#ffc547]/80" : "text-muted-foreground"
      }`}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 shrink-0">
        <circle
          cx={8}
          cy={8}
          r={6.5}
          fill="none"
          stroke={gold ? "#ffc547" : "white"}
          strokeOpacity={gold ? 0.4 : 0.18}
        />
        <circle cx={8} cy={8} r={1.8} fill="currentColor" className="text-primary/80" />
      </svg>
      {children}
      {gold ? (
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-[#ffc547]/25 to-transparent" />
      ) : null}
    </h2>
  );
}

/**
 * One row of the study log. Stacked: the mono label over its control. Inline:
 * label and value on one line (a readout such as the final answer), so there
 * is no empty column between them.
 */
function LogRow({
  id,
  label,
  readout,
  inline = false,
  children,
}: {
  id: string;
  label: string;
  readout?: ReactNode;
  inline?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className={`border-b border-white/[0.06] py-6 ${
        inline ? "flex flex-wrap items-center gap-x-5 gap-y-3" : ""
      }`}
    >
      <h2 className={`flex shrink-0 items-center gap-3 ${monoLabel}`}>
        <span>{label}</span>
        {readout ? (
          <>
            <span aria-hidden="true" className="h-3 w-px bg-white/[0.12]" />
            <span className="text-muted-foreground/70">{readout}</span>
          </>
        ) : null}
      </h2>
      <div className={`min-w-0 ${inline ? "" : "mt-4"}`}>{children}</div>
    </div>
  );
}

type Sibling = { id: string; title: string; titleRo?: string };

/** Compact round prev/next arrow for the top bar. */
function StepLink({
  target,
  label,
  side,
}: {
  target: Sibling | null;
  label: string;
  side: "prev" | "next";
}) {
  const { lang } = useI18n();
  const Icon = side === "prev" ? ChevronLeft : ChevronRight;
  const cls = "inline-flex size-11 items-center justify-center rounded-full border lg:size-9";
  if (!target) {
    return (
      <span aria-hidden="true" className={`${cls} border-white/[0.05] text-muted-foreground/25`}>
        <Icon size={16} />
      </span>
    );
  }
  return (
    <Link
      to="/problem-bank/$id"
      params={{ id: target.id }}
      aria-label={`${label}: ${plain(titleIn(lang, target))}`}
      title={`${label}: ${plain(titleIn(lang, target))}`}
      className={`${cls} border-white/[0.1] text-muted-foreground transition hover:border-white/25 hover:text-foreground ${focusRing}`}
    >
      <Icon size={16} aria-hidden="true" />
    </Link>
  );
}

/** Bottom pager: direction, then the neighbour's title and code. */
function PagerCard({ target, side }: { target: Sibling | null; side: "prev" | "next" }) {
  const { t, lang } = useI18n();
  const align = side === "next" ? "items-end text-right" : "items-start text-left";
  if (!target) {
    return (
      <p className={`flex flex-col justify-center ${align} py-2 text-xs text-muted-foreground/50`}>
        {side === "prev" ? t("pb.firstOfSet") : t("pb.lastOfSet")}
      </p>
    );
  }
  return (
    <Link
      to="/problem-bank/$id"
      params={{ id: target.id }}
      aria-label={`${side === "prev" ? t("pb.prev") : t("pb.next")}: ${plain(titleIn(lang, target))}`}
      title={t("pb.keys")}
      aria-keyshortcuts={side === "prev" ? "ArrowLeft" : "ArrowRight"}
      className={`group -mx-3 flex min-h-11 min-w-0 flex-col ${align} gap-1.5 rounded-lg px-3 py-3 transition-colors hover:bg-white/[0.025] ${focusRing}`}
    >
      <span
        className={`inline-flex items-center gap-1.5 ${mono} text-[11px] tracking-[0.2em] uppercase transition-colors ${
          side === "next" ? "text-primary/85 group-hover:text-primary" : "text-muted-foreground group-hover:text-foreground"
        }`}
      >
        {side === "prev" ? (
          <ArrowLeft
            size={13}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
          />
        ) : null}
        {side === "prev" ? t("pb.prevShort") : t("pb.nextShort")}
        {side === "next" ? <ArrowRight size={13} aria-hidden="true" className={nudge} /> : null}
        <kbd
          aria-hidden="true"
          className={`hidden rounded border border-white/[0.1] px-1.5 py-px text-[10px] tracking-normal text-muted-foreground/60 lg:inline ${
            side === "prev" ? "order-first mr-1" : "ml-1"
          }`}
        >
          {side === "prev" ? "←" : "→"}
        </kbd>
      </span>
      <MathInline
        text={titleIn(lang, target)}
        className="line-clamp-2 max-w-full font-[family-name:var(--font-display)] text-[15px] leading-snug text-foreground/90 [overflow-wrap:anywhere]"
      />
      <span className={`${mono} text-[10.5px] tracking-[0.14em] text-muted-foreground/55 uppercase tabular-nums`}>
        {target.id}
      </span>
    </Link>
  );
}

type CheckState =
  | { kind: "idle" }
  | { kind: "busy" }
  | { kind: "correct"; saved: boolean }
  | { kind: "incorrect" }
  | { kind: "invalid"; reason: NumericInputProblem }
  | { kind: "error" };

/** What to change in an answer that could not be read. */
const INVALID_HINT: Record<NumericInputProblem, TKey> = {
  empty: "pb.check.invalid",
  invalid_format: "pb.check.invalid",
  unexpected_text: "pb.check.unexpectedText",
  unit_mismatch: "pb.check.unitMismatch",
  ambiguous_separator: "pb.check.ambiguous",
};

/** How a graded answer shows; "correct" also says whether the problem was completed. */
function gradedState(graded: NumericCheck, saved: boolean): CheckState {
  if (graded.result === "correct") return { kind: "correct", saved };
  if (graded.result === "invalid") return { kind: "invalid", reason: graded.reason };
  return { kind: "incorrect" };
}

/** "10%" or "0.1 mag" (may hold `$…$`); null when a range is accepted instead. */
function toleranceText({ tolerance, toleranceAbs, unit }: NumericCheckInfo, lang: Lang) {
  const show = (n: number) => {
    const text = String(Number(n.toPrecision(6)));
    return lang === "ro" ? text.replace(".", ",") : text;
  };
  if (tolerance !== null) return `${show(tolerance * 100)}%`;
  if (toleranceAbs !== null) return unit ? `${show(toleranceAbs)} ${unit}` : show(toleranceAbs);
  return null;
}

/** What counts as correct: "Within 10% counts as correct." */
function CheckRule({ info }: { info: NumericCheckInfo }) {
  const { t, lang } = useI18n();
  const tol = toleranceText(info, lang);
  const rule = tol === null ? t("pb.check.inRange") : t("pb.check.within", { tol });
  return <MathInline text={info.acceptAbs ? `${rule} ${t("pb.check.anySign")}` : rule} />;
}

/** Underline-only field, like a line in an observing log, with its unit. */
function CheckField({
  value,
  onChange,
  state,
  info,
  describedBy,
  readOnly,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  state: CheckState;
  info: NumericCheckInfo;
  describedBy: string;
  readOnly?: boolean;
  label: ReactNode;
}) {
  const { t } = useI18n();
  const line =
    state.kind === "correct"
      ? "border-[#86efac]/60"
      : state.kind === "incorrect"
        ? "border-red-300/60"
        : "border-white/[0.12] hover:border-white/[0.22] focus:border-baby-blue/70";
  return (
    <label className="flex items-baseline gap-3">
      {label}
      <input
        type="text"
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        value={value}
        readOnly={readOnly}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t("pb.check.placeholder")}
        aria-describedby={describedBy}
        aria-invalid={state.kind === "incorrect" || state.kind === "invalid" || undefined}
        className={`${TAP} w-44 border-0 border-b bg-transparent px-0 py-2 ${mono} text-[15px] text-foreground tabular-nums transition-colors duration-200 outline-none placeholder:text-muted-foreground/45 focus:ring-0 ${line}`}
      />
      {info.unit ? (
        <MathText text={info.unit} className="w-auto text-sm text-muted-foreground [&_p]:inline" />
      ) : null}
    </label>
  );
}

function CheckButton({ busy, disabled }: { busy: boolean; disabled: boolean }) {
  const { t } = useI18n();
  return (
    <button type="submit" disabled={busy || disabled} className={goldPill}>
      {busy ? t("pb.check.checking") : t("pb.check.submit")}
      {busy ? null : <ArrowRight size={14} aria-hidden="true" className={nudge} />}
    </button>
  );
}

/**
 * The verdict under a field. Right/wrong sit on a thin rule, like the quiz
 * answer rows. Green matches the completion circle that a right answer fills in.
 */
function CheckFeedback({
  state,
  info,
  completes = true,
}: {
  state: CheckState;
  info: NumericCheckInfo;
  /** False for one box of several: only all of them complete the problem. */
  completes?: boolean;
}) {
  const { t, lang } = useI18n();
  const returnTo = useReturnTo();
  const tol = toleranceText(info, lang);

  if (state.kind === "correct") {
    return (
      <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 border-l-2 border-[#86efac]/70 pl-3 text-sm text-[#86efac] ${reveal}`}>
        <span
          aria-hidden="true"
          className="inline-flex size-[1.125rem] items-center justify-center rounded-full bg-[#a7f3c4] text-[#14532d]"
        >
          <Check strokeWidth={3.25} className="size-[11px]" />
        </span>
        <span className="font-medium">{t("pb.check.correct")}</span>
        {completes ? (
          <span className="text-muted-foreground">
            {state.saved ? (
              t("pb.check.saved")
            ) : (
              <Link
                to="/quiz"
                search={{ returnTo }}
                className="rounded-sm underline underline-offset-4 hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
              >
                {t("pb.check.signIn")}
              </Link>
            )}
          </span>
        ) : null}
      </p>
    );
  }
  if (state.kind === "incorrect") {
    return (
      <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 border-l-2 border-red-300/70 bg-red-400/[0.05] py-1.5 pl-3 text-sm text-red-200 ${reveal}`}>
        <X size={14} strokeWidth={2.5} aria-hidden="true" className="text-red-300" />
        <span className="font-medium">{t("pb.check.tryAgain")}</span>
        <MathInline
          text={tol === null ? t("pb.check.outOfRange") : t("pb.check.tryAgainBody", { tol })}
          className="text-muted-foreground"
        />
      </p>
    );
  }
  if (state.kind !== "invalid" && state.kind !== "error") return null;
  return (
    <p className={`border-l-2 border-white/[0.15] pl-3 text-sm text-muted-foreground ${reveal}`}>
      {state.kind === "error" ? t("pb.check.error") : t(INVALID_HINT[state.reason])}
      {state.kind === "invalid" && state.reason === "unit_mismatch" && info.unit ? (
        <>
          {" "}
          <MathInline text={info.unit} className="text-foreground" />
        </>
      ) : null}
    </p>
  );
}

/**
 * "Check your answer": the typed value is graded on the server, so the target
 * never reaches the page. A right answer marks the problem completed for a
 * signed-in user.
 */
function AnswerCheck({ problemId, info }: { problemId: string; info: NumericCheckInfo }) {
  const { t } = useI18n();
  const check = useServerFn(checkProblemAnswer);
  const { signedIn, markCompleted } = useProblemCompletions();
  const [value, setValue] = useState("");
  const [state, setState] = useState<CheckState>({ kind: "idle" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    const typed = parseNumericInput(value, info.unit);
    if (!typed.ok) {
      setState({ kind: "invalid", reason: typed.reason });
      return;
    }
    setState({ kind: "busy" });
    try {
      const graded = await check({ data: { id: problemId, value } });
      if (graded.result === "correct" && signedIn) void markCompleted(problemId);
      setState(graded.result === "unavailable" ? { kind: "error" } : gradedState(graded, signedIn));
    } catch {
      setState({ kind: "error" });
    }
  }

  return (
    <LogRow id="pb-check" label={t("pb.check.title")}>
      <form onSubmit={submit} noValidate>
        <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
          <CheckField
            label={<span className="sr-only">{t("pb.check.label")}</span>}
            value={value}
            onChange={(next) => {
              setValue(next);
              if (state.kind !== "busy") setState({ kind: "idle" });
            }}
            state={state}
            info={info}
            describedBy="pb-check-hint pb-check-feedback"
          />
          <CheckButton busy={state.kind === "busy"} disabled={!value.trim()} />
        </div>
        <p id="pb-check-hint" className="mt-3 text-xs leading-relaxed text-muted-foreground/70">
          {t("pb.check.hint")} <CheckRule info={info} />
        </p>
        <div id="pb-check-feedback" aria-live="polite" className="mt-3 empty:hidden">
          <CheckFeedback state={state} info={info} />
        </div>
      </form>
    </LogRow>
  );
}

type PartChecks = NonNullable<ProblemView["partChecks"]>;

/**
 * The same for a problem with several results: one labelled box per part, all
 * graded together but each on its own. Empty boxes are left alone. The problem
 * is completed when every part is right.
 */
function PartsCheck({ problemId, parts }: { problemId: string; parts: PartChecks }) {
  const { t, lang } = useI18n();
  const check = useServerFn(checkProblemParts);
  const { signedIn, markCompleted } = useProblemCompletions();
  const [values, setValues] = useState(() => parts.map(() => ""));
  const [states, setStates] = useState<CheckState[]>(() => parts.map(() => ({ kind: "idle" })));
  const busy = states.some((s) => s.kind === "busy");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const typed = parts.map((part, i): CheckState => {
      if (!values[i].trim()) return { kind: "idle" };
      const parsed = parseNumericInput(values[i], part.unit);
      return parsed.ok ? { kind: "busy" } : { kind: "invalid", reason: parsed.reason };
    });
    setStates(typed);
    if (!typed.some((s) => s.kind === "busy")) return;

    let graded: NumericCheck[] | null = null;
    try {
      graded = await check({ data: { id: problemId, values } });
    } catch {
      // Shown as an error below.
    }
    const results = graded;
    if (signedIn && results?.every((r) => r.result === "correct")) void markCompleted(problemId);
    setStates(
      typed.map((s, i) => {
        if (s.kind !== "busy") return s;
        return results?.[i] ? gradedState(results[i], signedIn) : { kind: "error" };
      }),
    );
  }

  const allCorrect = states.every((s) => s.kind === "correct");
  return (
    <LogRow id="pb-check" label={t("pb.check.title")}>
      <form onSubmit={submit} noValidate>
        <ul className="space-y-4">
          {parts.map((part, i) => (
            <li key={part.label.en}>
              <CheckField
                label={
                  <MathInline
                    text={part.label[lang]}
                    className="min-w-8 text-sm text-foreground/85"
                  />
                }
                value={values[i]}
                onChange={(next) => {
                  setValues((all) => all.map((v, j) => (j === i ? next : v)));
                  setStates((all) => all.map((s, j) => (j === i ? { kind: "idle" } : s)));
                }}
                state={states[i]}
                info={part}
                describedBy={`pb-check-rule-${i} pb-check-feedback-${i} pb-check-hint`}
                readOnly={busy}
              />
              <p id={`pb-check-rule-${i}`} className="mt-1.5 text-xs text-muted-foreground/70">
                <CheckRule info={part} />
              </p>
              <div id={`pb-check-feedback-${i}`} aria-live="polite" className="mt-2 empty:hidden">
                <CheckFeedback
                  state={states[i]}
                  info={part}
                  completes={allCorrect && i === parts.length - 1}
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <CheckButton busy={busy} disabled={values.every((v) => !v.trim())} />
        </div>
        <p id="pb-check-hint" className="mt-3 text-xs leading-relaxed text-muted-foreground/70">
          {t("pb.check.hint")}
        </p>
      </form>
    </LogRow>
  );
}
