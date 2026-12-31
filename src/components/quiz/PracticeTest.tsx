import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Minus, X } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { MathInline, MathText } from "@/components/problems/MathText";
import {
  btnGhost,
  btnPrimary,
  chip,
  focusRing,
  linkBtn,
  mono,
  monoLabel,
  RIGHT,
  textBtn,
  WRONG,
  type ChoiceState,
} from "@/components/quiz/styles";
import { PracticeSetup } from "@/components/quiz/PracticeSetup";
import {
  AnswerRow,
  OrbitMark,
  QuestionMeta,
  QuestionStatus,
  Readout,
  ScoreRing,
} from "@/components/quiz/ui";
import { useQuizTimeLimit } from "@/hooks/use-quiz-time-limit";
import { useI18n, type TKey } from "@/lib/i18n";
import { TOPICS } from "@/lib/problems";
import { gradePracticeTest, startPracticeTest } from "@/lib/quiz.functions";
import { quizLang, shownVersion, type PracticeSettings } from "@/lib/quizPractice";
import { topicLabel } from "@/lib/topicLabels";

type Test = Awaited<ReturnType<typeof startPracticeTest>>;
type Graded = Awaited<ReturnType<typeof gradePracticeTest>>;

const LETTERS = ["a", "b", "c", "d", "e", "f"];
const DEFAULTS: PracticeSettings = {
  contests: [],
  topics: [],
  difficulties: [],
  count: 10,
  minutes: 0,
};

/** Content that appears on request: fade plus a small rise, off under reduced motion. */
const reveal =
  "animate-in fade-in-0 slide-in-from-top-1 duration-300 ease-out motion-reduce:animate-none";

export function PracticeTest() {
  const { t, lang } = useI18n();
  const [chosen, setSettings] = useState<PracticeSettings>(DEFAULTS);
  // Until the player picks EN or RO, tests follow the interface language.
  const settings: PracticeSettings = { ...chosen, lang: quizLang(chosen.lang, lang) };
  const [test, setTest] = useState<Test | null>(null);
  const [graded, setGraded] = useState<Graded | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  /** Set when the one-hour cap handed the test in; cleared by the next start. */
  const [timeLimitHit, setTimeLimitHit] = useState(false);
  const start = useServerFn(startPracticeTest);

  // Setup passes its settings with the custom count already clamped.
  // Keeps the language unpinned unless the player actually switches it.
  function update(next: PracticeSettings) {
    setSettings({ ...next, lang: next.lang === settings.lang ? chosen.lang : next.lang });
  }

  async function begin(next: PracticeSettings = settings) {
    update(next);
    setBusy(true);
    setError(null);
    setTimeLimitHit(false);
    try {
      setTest(await start({ data: next }));
      setGraded(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "");
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setTest(null);
    setGraded(null);
    setTimeLimitHit(false);
  }

  return (
    <div className="space-y-6">
      {error !== null ? (
        <p role="alert" className={`border-l-2 border-[#fca5a5]/60 pl-3 text-sm ${WRONG}`}>
          {error || t("quiz.error")}
        </p>
      ) : null}
      {timeLimitHit && graded ? (
        <p
          role="status"
          className="border-l-2 border-baby-blue/40 py-1 pl-3 text-sm text-muted-foreground"
        >
          {t("quiz.timeLimit")}
        </p>
      ) : null}
      {!test ? (
        <PracticeSetup settings={settings} onChange={update} onStart={begin} busy={busy} />
      ) : !graded ? (
        <Running
          test={test}
          onGraded={setGraded}
          onQuit={reset}
          onTimeLimit={() => setTimeLimitHit(true)}
        />
      ) : (
        <Results
          test={test}
          graded={graded}
          allChapters={settings.topics.length === 0}
          onRetry={() => begin()}
          onSettings={reset}
          busy={busy}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------- test

function Running({
  test,
  onGraded,
  onQuit,
  onTimeLimit,
}: {
  test: Test;
  onGraded: (g: Graded) => void;
  /** End Quiz: back to the setup screen, answers discarded. */
  onQuit: () => void;
  /** The one-hour cap (not the test's own, shorter timer) handed the test in. */
  onTimeLimit: () => void;
}) {
  const { t } = useI18n();
  const grade = useServerFn(gradePracticeTest);
  const n = test.questions.length;
  const [choices, setChoices] = useState<(number | null)[]>(() => Array(n).fill(null));
  const [index, setIndex] = useState(0);
  const [startedAt] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [confirming, setConfirming] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const submitting = useRef(false);
  const latest = useRef(choices);
  latest.current = choices;

  const limit = test.minutes * 60;
  const elapsed = (now - startedAt) / 1000;
  const remaining = limit ? Math.max(0, limit - elapsed) : null;
  const unanswered = choices.filter((c) => c === null).length;

  const submit = useCallback(async () => {
    if (submitting.current) return;
    submitting.current = true;
    setFailed(null);
    try {
      onGraded(await grade({ data: { token: test.token, choices: latest.current } }));
    } catch (e) {
      submitting.current = false;
      setFailed(e instanceof Error ? e.message : "");
    }
  }, [grade, onGraded, test.token]);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, []);

  // Time's up: hand in whatever is answered (once; on failure the button retries).
  const autoSubmitted = useRef(false);
  useEffect(() => {
    if (remaining === 0 && !autoSubmitted.current) {
      autoSubmitted.current = true;
      submit();
    }
  }, [remaining, submit]);

  // Every test, timed or not, is handed in after an hour. Timers are capped
  // at 60 minutes, so a test's own timer always runs out first or together.
  const [capped, setCapped] = useState(false);
  useQuizTimeLimit(startedAt, () => {
    setCapped(true);
    if (autoSubmitted.current) return;
    autoSubmitted.current = true;
    onTimeLimit();
    submit();
  });
  const locked = remaining === 0 || capped;

  // ← / → move between questions, unless typing or holding a modifier, or
  // while the practice panel is hidden behind the rated tab.
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!sectionRef.current || sectionRef.current.offsetParent === null) return;
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (el?.closest?.(".katex-display, [role='tablist']")) return;
      e.preventDefault();
      setIndex((i) => (e.key === "ArrowLeft" ? Math.max(0, i - 1) : Math.min(n - 1, i + 1)));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n]);

  // Every question (the first one too) opens at the top of the test, right
  // under the nav, not wherever the last one was scrolled to. The section is
  // the anchor: the bar inside it is sticky, so its own position can't tell.
  useLayoutEffect(() => {
    sectionRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [index]);

  const q = test.questions[index];
  const v = shownVersion(q, test.lang);

  function pick(i: number) {
    if (locked) return; // time's up: answers are locked
    setConfirming(false);
    setChoices((cs) => cs.map((c, k) => (k === index ? (c === i ? null : i) : c)));
  }

  const lowTime = remaining !== null && remaining < 60;
  const answered = n - unanswered;
  // The track shows time used on a timed test, answers given otherwise.
  const progress = limit ? Math.min(1, elapsed / limit) : n ? answered / n : 0;

  return (
    // scroll-mt-16: the nav's height, same as the bar's top-16.
    <section ref={sectionRef} className="scroll-mt-16 space-y-8">
      {/* Instrument bar: stays under the nav while the student scrolls a long question. */}
      <div className="sticky top-16 z-20 -mx-4 border-b border-white/[0.08] bg-background/80 px-4 py-4 backdrop-blur-md md:-mx-8 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className={`${mono} text-[11px] tracking-[0.2em] text-muted-foreground uppercase tabular-nums`}>
              {t("pt.questionOf", { i: index + 1, n })}
            </p>
            <p className={`mt-1.5 ${mono} text-[11px] text-muted-foreground/70 tabular-nums`}>
              {t("pt.answeredOf", { n: answered, total: n })}
            </p>
          </div>
          <div className="text-right">
            <p className={monoLabel}>{remaining !== null ? t("pt.timeLeft") : t("pt.timeElapsed")}</p>
            <p
              role="timer"
              aria-live="off"
              className={`mt-1 ${mono} text-2xl tabular-nums transition-colors md:text-[1.75rem] ${
                lowTime ? `${WRONG} motion-safe:animate-pulse` : "text-baby-blue"
              }`}
            >
              {remaining !== null ? formatTime(remaining, true) : formatTime(elapsed)}
            </p>
          </div>
        </div>
        <div aria-hidden="true" className="mt-3 h-px w-full bg-white/[0.08]">
          <div
            className={`h-px transition-[width] duration-500 ease-out motion-reduce:transition-none ${
              lowTime ? "bg-[#fca5a5]/70" : "bg-baby-blue/70"
            }`}
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      {/* Question strip: ticks of a scale; answered ones carry a Polar Blue dot. */}
      <nav aria-label={t("pt.navigator")} className="flex flex-wrap gap-1">
        {test.questions.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-current={i === index ? "step" : undefined}
            aria-label={`${t("pt.goTo", { n: i + 1 })}${choices[i] !== null ? `, ${t("pt.answeredMark")}` : ""}`}
            className={`relative h-11 w-11 rounded-t-sm border-b ${mono} text-xs tabular-nums transition duration-200 lg:h-9 lg:w-9 ${focusRing} ${
              i === index
                ? "border-baby-blue bg-baby-blue/[0.06] text-baby-blue"
                : choices[i] !== null
                  ? "border-baby-blue/35 text-foreground/85 hover:border-baby-blue/70"
                  : "border-white/[0.1] text-muted-foreground hover:border-white/30 hover:text-foreground"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
            {choices[i] !== null ? (
              <span
                aria-hidden="true"
                className="absolute top-1 right-1 size-1 rounded-full bg-baby-blue shadow-[0_0_6px_var(--baby-blue-glow)]"
              />
            ) : null}
          </button>
        ))}
      </nav>

      {/* The question: same typography and answer rows as the problem page */}
      <article key={index} aria-label={t("pt.questionOf", { i: index + 1, n })} className={reveal}>
        <QuestionMeta
          contest={q.contest}
          year={q.year}
          round={q.round}
          difficulty={q.difficulty}
          lang={v.lang}
        />
        <MathText
          text={v.text}
          className="mt-6 text-[16px] leading-[1.8] text-foreground/90 [&_.katex]:text-[1.04em] [&_.katex-display]:my-6 [&_img]:mx-auto [&_img]:my-6 [&_img]:rounded-xl [&_img]:border [&_img]:border-white/[0.08] [&_img]:bg-white/[0.02] [&_img]:p-2"
        />
        <ol className="mt-8 border-t border-white/[0.06]">
          {v.choices.map((c, i) => {
            const selected = choices[index] === i;
            return (
              <AnswerRow
                key={i}
                index={i}
                text={c}
                state={selected ? "picked" : "idle"}
                interactive
                pressed={selected}
                disabled={locked}
                onClick={() => pick(i)}
              />
            );
          })}
        </ol>
        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            className={textBtn}
          >
            <ArrowLeft size={13} aria-hidden="true" /> {t("pt.prev")}
          </button>
          <span
            aria-hidden="true"
            title={t("pt.keys")}
            className={`hidden items-center gap-1 ${mono} text-[10px] text-muted-foreground/50 lg:inline-flex`}
          >
            <kbd className="rounded border border-white/[0.1] px-1.5 py-px">←</kbd>
            <kbd className="rounded border border-white/[0.1] px-1.5 py-px">→</kbd>
          </span>
          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(n - 1, i + 1))}
            disabled={index === n - 1}
            className={textBtn}
          >
            {t("pt.next")} <ArrowRight size={13} aria-hidden="true" />
          </button>
        </div>
      </article>

      {failed !== null ? (
        <p role="alert" className={`border-l-2 border-[#fca5a5]/60 pl-3 text-sm ${WRONG}`}>
          {failed || t("pt.submitError")}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
        <button
          type="button"
          onClick={() => {
            if (window.confirm(t("pt.quitConfirm"))) onQuit();
          }}
          className={textBtn}
        >
          {t("quiz.end")}
        </button>
        <button
          type="button"
          onClick={() => (unanswered && !confirming ? setConfirming(true) : submit())}
          className={btnPrimary}
        >
          {confirming ? t("pt.submitConfirm", { n: unanswered }) : t("pt.submit")}
          <ArrowRight
            size={15}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- results

type ReviewFilter = "all" | "correct" | "wrong" | "unanswered";

function Results({
  test,
  graded,
  allChapters,
  onRetry,
  onSettings,
  busy,
}: {
  test: Test;
  graded: Graded;
  /** Per-chapter results only make sense for an all-chapters test; on a one-chapter
   *  test they would just list secondary tags (e.g. Galaxies on a Cosmology test). */
  allChapters: boolean;
  onRetry: () => void;
  onSettings: () => void;
  busy: boolean;
}) {
  const { t, lang } = useI18n();
  const n = test.questions.length;
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const unanswered = graded.results.filter((r) => r.choice === null).length;
  const pct = Math.round((graded.score / n) * 100);
  const allOpen = open.size === n;

  const toggle = (i: number) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const byTopic = useMemo(() => {
    const m = new Map<string, { right: number; total: number }>();
    test.questions.forEach((q, i) => {
      for (const topic of q.topics.filter((x) => (TOPICS as readonly string[]).includes(x))) {
        const e = m.get(topic) ?? { right: 0, total: 0 };
        e.total++;
        if (graded.results[i].correct) e.right++;
        m.set(topic, e);
      }
    });
    return [...m.entries()].sort((a, b) => b[1].total - a[1].total);
  }, [test, graded]);

  const statusOf = (i: number): Exclude<ReviewFilter, "all"> => {
    const r = graded.results[i];
    return r.correct ? "correct" : r.choice === null ? "unanswered" : "wrong";
  };
  const tally = {
    all: n,
    correct: graded.score,
    wrong: n - graded.score - unanswered,
    unanswered,
  };
  const FILTERS: { id: ReviewFilter; label: TKey }[] = [
    { id: "all", label: "pt.review.all" },
    { id: "correct", label: "pt.review.right" },
    { id: "wrong", label: "pt.review.wrong" },
    { id: "unanswered", label: "pt.review.unanswered" },
  ];
  const shown = test.questions
    .map((q, i) => ({ q, i }))
    .filter(({ i }) => filter === "all" || statusOf(i) === filter);

  return (
    <section className="space-y-14">
      <div className={reveal}>
        {/* Score: a graduated ring and the readouts beside it */}
        <div className="flex flex-col gap-8 border-y border-white/[0.08] py-8 sm:flex-row sm:items-center sm:gap-10">
          <div className="relative grid place-items-center self-start sm:self-auto">
            <ScoreRing value={graded.score} total={n} />
            <span className={`absolute ${mono} text-[13px] text-[#86efac] tabular-nums`}>{pct}%</span>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-3">
            <Readout
              label={t("pt.score")}
              value={
                <>
                  <span className="text-foreground">{graded.score}</span>
                  <span className="text-muted-foreground/50"> / {n}</span>
                </>
              }
              size="lg"
            />
            <Readout
              label={t("pt.timeTaken")}
              value={formatTime(graded.seconds)}
              tone="blue"
              sub={
                test.minutes
                  ? `${t("pt.of", { t: `${test.minutes}:00` })}${graded.timedOut ? ` · ${t("pt.timedOut")}` : ""}`
                  : undefined
              }
            />
            <Readout label={t("pt.unanswered")} value={String(unanswered)} />
          </div>
        </div>

        {allChapters && byTopic.length ? (
          <div className="mt-10">
            <p className={monoLabel}>{t("pt.byChapter")}</p>
            <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
              {byTopic.map(([topic, { right, total }]) => (
                <li key={topic} className="border-b border-white/[0.06] py-2.5">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="text-foreground/85">{topicLabel(topic, lang)}</span>
                    <span className={`${mono} text-xs text-muted-foreground tabular-nums`}>
                      <span className={right === total ? RIGHT : "text-foreground"}>{right}</span>/
                      {total}
                    </span>
                  </div>
                  <div aria-hidden="true" className="mt-2 h-px w-full bg-white/[0.08]">
                    <div className="h-px bg-[#86efac]/60" style={{ width: `${(right / total) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={onRetry} disabled={busy} className={btnPrimary}>
            {t("pt.retry")}
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </button>
          <button type="button" onClick={onSettings} className={btnGhost}>
            {t("pt.change")}
          </button>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <OrbitMark />
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
              {t("pt.breakdown")}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(allOpen ? new Set() : new Set(test.questions.map((_, i) => i)))}
            className={linkBtn}
          >
            {allOpen ? t("pt.hideAll") : t("pt.showAll")}
          </button>
        </div>

        <div role="group" aria-label={t("pt.review.filter")} className="mt-5 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={chip(filter === f.id)}
            >
              {f.id === "correct" ? (
                <Check size={12} strokeWidth={2.5} aria-hidden="true" className={RIGHT} />
              ) : f.id === "wrong" ? (
                <X size={12} strokeWidth={2.5} aria-hidden="true" className={WRONG} />
              ) : f.id === "unanswered" ? (
                <Minus size={12} aria-hidden="true" />
              ) : null}
              {t(f.label)}
              <span className={`${mono} text-[10.5px] tabular-nums opacity-60`}>{tally[f.id]}</span>
            </button>
          ))}
        </div>

        <ol className="mt-6 border-t border-white/[0.08]">
          {shown.length === 0 ? (
            <li className="py-10 text-center text-sm text-muted-foreground">{t("pt.review.empty")}</li>
          ) : null}
          {shown.map(({ q, i }) => {
            const r = graded.results[i];
            const status = statusOf(i);
            const v = shownVersion(q, test.lang);
            const solution = v.lang === q.lang ? r.solution : (r.solutionAlt ?? r.solution);
            return (
              <li
                key={q.id}
                className="grid gap-x-6 border-b border-white/[0.08] py-8 sm:grid-cols-[4.5rem_1fr]"
              >
                <div className="mb-3 sm:mb-0">
                  <QuestionStatus
                    number={i + 1}
                    status={status}
                    label={
                      status === "correct"
                        ? t("pt.correct")
                        : status === "wrong"
                          ? t("pt.wrong")
                          : t("pt.unanswered")
                    }
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-[family-name:var(--font-display)] text-[17px] leading-6 font-medium tracking-[-0.01em] text-foreground [overflow-wrap:anywhere]">
                      <MathInline text={q.title} />
                    </h3>
                    <Link
                      to="/problem-bank/$id"
                      params={{ id: q.problemId }}
                      className={`rounded-sm ${mono} text-[11px] tracking-[0.12em] text-baby-blue/80 uppercase transition hover:text-foreground ${focusRing}`}
                    >
                      {q.problemId}
                    </Link>
                  </div>
                  <div className="mt-3">
                    <QuestionMeta
                      contest={q.contest}
                      year={q.year}
                      round={q.round}
                      difficulty={q.difficulty}
                      lang={v.lang}
                    />
                  </div>
                  <MathText
                    text={v.text}
                    className="mt-5 text-[15px] leading-[1.75] text-foreground/85 [&_.katex-display]:my-5 [&_img]:mx-auto [&_img]:my-5 [&_img]:rounded-xl [&_img]:border [&_img]:border-white/[0.08] [&_img]:bg-white/[0.02] [&_img]:p-2"
                  />
                  <ul className="mt-5 border-t border-white/[0.06]">
                    {v.choices.map((c, k) => {
                      const state: ChoiceState =
                        k === r.answer ? "answer" : k === r.choice && !r.correct ? "wrong" : "idle";
                      return (
                        <AnswerRow
                          key={k}
                          index={k}
                          text={c}
                          state={state}
                          interactive={false}
                          note={k === r.choice ? t("pt.yourAnswer") : undefined}
                        />
                      );
                    })}
                  </ul>
                  {r.choice === null ? (
                    <p className="mt-3 text-xs text-muted-foreground">
                      {t("pt.notAnswered", { a: r.answer !== null ? LETTERS[r.answer] : "?" })}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    aria-expanded={open.has(i)}
                    className={`${textBtn} mt-4 text-[#ffc547]/80 hover:text-[#ffc547]`}
                  >
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${open.has(i) ? "rotate-180" : ""}`}
                    />
                    {open.has(i) ? t("pt.hideSolution") : t("pt.showSolution")}
                  </button>
                  {open.has(i) ? (
                    solution ? (
                      // Same warm rule as the worked solution on the problem page.
                      <div
                        className={`relative mt-4 pl-6 before:absolute before:top-1 before:bottom-0 before:left-0 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-[#ffc547]/55 before:via-[#ffc547]/25 before:to-[#ffc547]/5 ${reveal}`}
                      >
                        <MathText
                          text={solution}
                          className="space-y-4 text-[14.5px] leading-[1.8] text-foreground/80 [&_.katex-display]:my-5"
                        />
                      </div>
                    ) : (
                      <p className={`mt-4 text-sm text-muted-foreground ${reveal}`}>
                        {t("pt.noSolution")}
                      </p>
                    )
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function formatTime(s: number, ceil = false) {
  const total = ceil ? Math.ceil(s) : Math.floor(s);
  const m = Math.floor(total / 60);
  return `${m}:${(total % 60).toString().padStart(2, "0")}`;
}
