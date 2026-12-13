import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, ChevronDown, Minus, Star, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { MathText } from "@/components/problems/MathText";
import { DifficultyStars } from "@/components/problems/Stars";
import {
  btnGhost,
  btnPrimary,
  chip,
  choiceRow,
  linkBtn,
  monoLabel,
  textBtn,
  type ChoiceState,
} from "@/components/quiz/styles";
import { CatalogMark, OrbitMark, Readout, Reticle } from "@/components/quiz/ui";
import { useI18n } from "@/lib/i18n";
import { TOPICS } from "@/lib/problems";
import { getPracticePool, gradePracticeTest, startPracticeTest } from "@/lib/quiz.functions";
import {
  clampCount,
  matchesFilters,
  PRACTICE_CONTESTS,
  PRACTICE_COUNTS,
  PRACTICE_TIMERS,
  isValidMinutes,
  MAX_PRACTICE_COUNT,
  MAX_PRACTICE_MINUTES,
  type PoolEntry,
  type PracticeSettings,
} from "@/lib/quizPractice";
import { topicLabel } from "@/lib/topicLabels";

type Test = Awaited<ReturnType<typeof startPracticeTest>>;
type Graded = Awaited<ReturnType<typeof gradePracticeTest>>;

const LETTERS = ["a", "b", "c", "d", "e", "f"];
const DEFAULTS: PracticeSettings = {
  contest: "all",
  topic: "all",
  difficulty: "mixed",
  count: 10,
  minutes: 0,
};

export function PracticeTest() {
  const { t } = useI18n();
  const [settings, setSettings] = useState<PracticeSettings>(DEFAULTS);
  const [test, setTest] = useState<Test | null>(null);
  const [graded, setGraded] = useState<Graded | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const start = useServerFn(startPracticeTest);

  // Setup passes its settings with the custom count already clamped.
  async function begin(next: PracticeSettings = settings) {
    setSettings(next);
    setBusy(true);
    setError(null);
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
  }

  return (
    <div className="space-y-6">
      {error !== null ? (
        <p className="text-sm text-red-300/90">{error || t("quiz.error")}</p>
      ) : null}
      {!test ? (
        <Setup settings={settings} onChange={setSettings} onStart={begin} busy={busy} />
      ) : !graded ? (
        <Running test={test} onGraded={setGraded} onQuit={reset} />
      ) : (
        <Results
          test={test}
          graded={graded}
          allChapters={settings.topic === "all"}
          onRetry={() => begin()}
          onSettings={reset}
          busy={busy}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------- setup

function Setup({
  settings,
  onChange,
  onStart,
  busy,
}: {
  settings: PracticeSettings;
  onChange: (s: PracticeSettings) => void;
  onStart: (s: PracticeSettings) => void;
  busy: boolean;
}) {
  const { t, lang } = useI18n();
  const fetchPool = useServerFn(getPracticePool);
  const [pool, setPool] = useState<PoolEntry[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    fetchPool()
      .then(setPool)
      .catch(() => setLoadFailed(true));
  }, [fetchPool]);

  const set = <K extends keyof PracticeSettings>(k: K, v: PracticeSettings[K]) =>
    onChange({ ...settings, [k]: v });
  const count = (f: Partial<PracticeSettings>) =>
    pool ? pool.filter((q) => matchesFilters(q, { ...settings, ...f })).length : null;
  const available = count({});
  const size = available === null ? 0 : Math.min(available, settings.count);

  // Custom time limit: kept as text so the field can be empty while typing.
  const isPreset = (PRACTICE_TIMERS as readonly number[]).includes(settings.minutes);
  const [custom, setCustom] = useState(!isPreset);
  const [customText, setCustomText] = useState(isPreset ? "20" : String(settings.minutes));
  const customNumber = Number(customText);
  const customValid = isValidMinutes(customNumber) && customNumber >= 1;

  // Custom question count: free typing, clamped to 1–available on blur and on start.
  const isPresetCount = (PRACTICE_COUNTS as readonly number[]).includes(settings.count);
  const [customCount, setCustomCount] = useState(!isPresetCount);
  const [countText, setCountText] = useState(String(settings.count));
  // Until the pool is counted, only the server's cap applies.
  const maxCount = available === null ? MAX_PRACTICE_COUNT : Math.max(1, available);
  const typedCount = Number(countText);
  const countInRange =
    countText.trim() !== "" &&
    Number.isInteger(typedCount) &&
    typedCount >= 1 &&
    typedCount <= maxCount;
  const clampedCount = () => clampCount(countText, maxCount, settings.count);
  const commitCount = () => {
    const n = clampedCount();
    setCountText(String(n));
    if (n !== settings.count) set("count", n);
    return n;
  };
  function startTest() {
    onStart(customCount ? { ...settings, count: commitCount() } : settings);
  }

  return (
    <section>
      <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{t("pt.lead")}</p>

      <dl className="mt-8 border-t border-white/[0.08]">
        <Field label={t("pt.contest")}>
          {PRACTICE_CONTESTS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={settings.contest === c}
              onClick={() => set("contest", c)}
              className={chip(settings.contest === c)}
            >
              {c === "all" ? t("pt.all") : c}
            </button>
          ))}
        </Field>

        <Field label={t("pt.chapter")}>
          <select
            value={settings.topic}
            onChange={(e) => set("topic", e.target.value as PracticeSettings["topic"])}
            className="min-h-11 w-full max-w-sm border-0 border-b border-white/[0.12] bg-transparent px-0 py-1.5 text-sm lg:min-h-0 text-foreground focus:border-baby-blue/70 focus:ring-0 focus:outline-none [&>option]:bg-background"
          >
            <option value="all">
              {t("pt.allChapters")}
              {pool ? ` (${count({ topic: "all" })})` : ""}
            </option>
            {TOPICS.map((topic) => {
              const n = count({ topic });
              return (
                <option key={topic} value={topic}>
                  {topicLabel(topic, lang)}
                  {n !== null ? ` (${n})` : ""}
                </option>
              );
            })}
          </select>
        </Field>

        <Field label={t("pt.difficulty")}>
          <button
            type="button"
            aria-pressed={settings.difficulty === "mixed"}
            onClick={() => set("difficulty", "mixed")}
            className={chip(settings.difficulty === "mixed")}
          >
            {t("pt.mixed")}
          </button>
          {[1, 2, 3, 4, 5].map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={settings.difficulty === d}
              onClick={() => set("difficulty", d)}
              className={chip(settings.difficulty === d)}
            >
              <span className="inline-flex items-center gap-1 tabular-nums">
                {d}
                <Star size={11} className="fill-current" />
              </span>
            </button>
          ))}
        </Field>

        <Field label={t("pt.questions")}>
          {PRACTICE_COUNTS.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={!customCount && settings.count === n}
              onClick={() => {
                setCustomCount(false);
                set("count", n);
              }}
              className={`${chip(!customCount && settings.count === n)} tabular-nums`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={customCount}
            onClick={() => {
              setCustomCount(true);
              setCountText(String(settings.count));
            }}
            className={chip(customCount)}
          >
            {t("pt.custom")}
          </button>
          {customCount ? (
            <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={maxCount}
                step={1}
                autoFocus
                value={countText}
                onChange={(e) => {
                  // No clamping while typing: only a whole number in range is taken live.
                  setCountText(e.target.value);
                  const n = Number(e.target.value);
                  if (
                    e.target.value.trim() !== "" &&
                    Number.isInteger(n) &&
                    n >= 1 &&
                    n <= maxCount
                  )
                    set("count", n);
                }}
                onBlur={commitCount}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitCount();
                }}
                aria-invalid={!countInRange}
                aria-label={t("pt.customCountLabel")}
                className={`min-h-11 w-16 border-0 border-b bg-transparent px-0 py-1 text-center lg:min-h-0 font-[family-name:var(--font-mono)] text-sm text-foreground focus:ring-0 focus:outline-none ${
                  countInRange
                    ? "border-white/[0.15] focus:border-baby-blue/70"
                    : "border-amber-200/50"
                }`}
              />
              {t("pt.questionUnit")}
              {!countInRange && available !== null && available > 0 ? (
                <span className="text-xs text-muted-foreground">
                  {t("pt.customCountRange", { max: maxCount, n: clampedCount() })}
                </span>
              ) : null}
            </label>
          ) : null}
        </Field>

        <Field label={t("pt.timer")}>
          {PRACTICE_TIMERS.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={!custom && settings.minutes === m}
              onClick={() => {
                setCustom(false);
                set("minutes", m);
              }}
              className={chip(!custom && settings.minutes === m)}
            >
              {m === 0 ? t("pt.untimed") : t("pt.minutes", { n: m })}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={custom}
            onClick={() => {
              setCustom(true);
              if (customValid) set("minutes", Number(customText));
            }}
            className={chip(custom)}
          >
            {t("pt.custom")}
          </button>
          {custom ? (
            <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={MAX_PRACTICE_MINUTES}
                step={1}
                autoFocus
                value={customText}
                onChange={(e) => {
                  setCustomText(e.target.value);
                  const m = Number(e.target.value);
                  if (isValidMinutes(m) && m >= 1) set("minutes", m);
                }}
                aria-invalid={!customValid}
                aria-label={t("pt.customLabel")}
                className={`min-h-11 w-16 border-0 border-b bg-transparent px-0 py-1 text-center lg:min-h-0 font-[family-name:var(--font-mono)] text-sm text-foreground focus:ring-0 focus:outline-none ${
                  customValid
                    ? "border-white/[0.15] focus:border-baby-blue/70"
                    : "border-red-300/70"
                }`}
              />
              {t("pt.minUnit")}
              {!customValid ? (
                <span className="text-xs text-red-300/90">
                  {t("pt.customInvalid", { max: MAX_PRACTICE_MINUTES })}
                </span>
              ) : null}
            </label>
          ) : null}
        </Field>
      </dl>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-6" aria-live="polite">
        {loadFailed ? (
          <p className="text-sm text-red-300/90">{t("pt.loadError")}</p>
        ) : available === null ? (
          <p className="text-sm text-muted-foreground">{t("pt.counting")}</p>
        ) : available === 0 ? (
          <p className="text-sm text-muted-foreground">{t("pt.none")}</p>
        ) : (
          <Readout
            label={t("pt.matching")}
            value={available}
            tone="blue"
            sub={available < settings.count ? t("pt.testSize", { n: available }) : undefined}
          />
        )}
        <button
          onClick={startTest}
          disabled={busy || size === 0 || (custom && !customValid)}
          className={btnPrimary}
        >
          {busy
            ? t("pt.preparing")
            : t("pt.start", { n: customCount && available ? clampedCount() : size })}
          {!busy ? <ArrowRight size={15} /> : null}
        </button>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 border-b border-white/[0.06] py-4 sm:grid-cols-[8.5rem_1fr] sm:items-center">
      <dt className={monoLabel}>{label}</dt>
      <dd className="flex flex-wrap items-center gap-2">{children}</dd>
    </div>
  );
}

// ---------------------------------------------------------------- test

function Running({
  test,
  onGraded,
  onQuit,
}: {
  test: Test;
  onGraded: (g: Graded) => void;
  onQuit: () => void;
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

  const q = test.questions[index];

  function pick(i: number) {
    if (remaining === 0) return; // time's up: answers are locked
    setConfirming(false);
    setChoices((cs) => cs.map((c, k) => (k === index ? (c === i ? null : i) : c)));
  }

  const lowTime = remaining !== null && remaining < 60;

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <p className={monoLabel}>{t("pt.questionOf", { i: index + 1, n })}</p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t("pt.answered", { n: n - unanswered })}
          </p>
        </div>
        <div className="text-right">
          <p className={monoLabel}>{remaining !== null ? t("pt.timeLeft") : t("pt.timeElapsed")}</p>
          <p
            className={`mt-1 font-[family-name:var(--font-mono)] text-2xl tabular-nums ${
              lowTime ? "text-red-300" : "text-baby-blue"
            }`}
          >
            {remaining !== null ? formatTime(remaining, true) : formatTime(elapsed)}
          </p>
        </div>
      </div>

      {/* Question strip: like the ticks of a scale; answered ones carry a gold dot. */}
      <nav aria-label={t("pt.questions")} className="flex flex-wrap gap-1">
        {test.questions.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-current={i === index}
            className={`relative h-11 w-11 border-b font-[family-name:var(--font-mono)] lg:h-9 lg:w-9 text-xs tabular-nums transition duration-300 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none ${
              i === index
                ? "border-baby-blue text-baby-blue"
                : "border-white/[0.1] text-muted-foreground hover:border-white/30 hover:text-foreground"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
            {choices[i] !== null ? (
              <span
                aria-hidden="true"
                className="absolute top-1 right-1 size-1 rounded-full bg-amber-100 shadow-[0_0_6px_oklch(0.95_0.06_88/0.8)]"
              />
            ) : null}
          </button>
        ))}
      </nav>

      <Reticle className="px-1 py-2 sm:px-6 sm:py-5">
        <QuestionMeta q={q} />
        <MathText text={q.text} className="mt-5 text-base text-foreground/95" />
        <div className="mt-6 border-t border-white/[0.06]">
          {q.choices.map((c, i) => {
            const selected = choices[index] === i;
            return (
              <button
                key={i}
                onClick={() => pick(i)}
                aria-pressed={selected}
                className={choiceRow(selected ? "picked" : "idle")}
              >
                <CatalogMark active={selected}>{LETTERS[i]}</CatalogMark>
                <MathText text={c} className="min-w-0 flex-1" />
              </button>
            );
          })}
        </div>
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            className={`${linkBtn} disabled:pointer-events-none disabled:opacity-30`}
          >
            ← {t("pt.prev")}
          </button>
          <button
            onClick={() => setIndex((i) => Math.min(n - 1, i + 1))}
            disabled={index === n - 1}
            className={`${linkBtn} disabled:pointer-events-none disabled:opacity-30`}
          >
            {t("pt.next")} →
          </button>
        </div>
      </Reticle>

      {failed !== null ? (
        <p className="text-sm text-red-300/90">{failed || t("pt.submitError")}</p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
        <button
          onClick={() => {
            if (window.confirm(t("pt.quitConfirm"))) onQuit();
          }}
          className={textBtn}
        >
          {t("pt.quit")}
        </button>
        <button
          onClick={() => (unanswered && !confirming ? setConfirming(true) : submit())}
          className={btnPrimary}
        >
          {confirming ? t("pt.submitConfirm", { n: unanswered }) : t("pt.submit")}
        </button>
      </div>
    </section>
  );
}

function QuestionMeta({ q }: { q: Test["questions"][number] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className={monoLabel}>
        {q.contest} {q.year}
        {q.round ? ` · ${q.round}` : ""}
      </span>
      <DifficultyStars value={q.difficulty} size={11} />
    </div>
  );
}

// ---------------------------------------------------------------- results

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

  return (
    <section className="space-y-12">
      <div>
        <div className="grid grid-cols-2 gap-y-6 border-y border-white/[0.08] py-6 sm:grid-cols-3 sm:divide-x sm:divide-white/[0.08]">
          <div className="sm:pr-6">
            <Readout
              label={t("pt.score")}
              value={`${graded.score} / ${n}`}
              sub={`${pct}%`}
              tone="gold"
            />
          </div>
          <div className="sm:px-6">
            <Readout
              label={t("pt.timeTaken")}
              value={formatTime(graded.seconds)}
              sub={
                test.minutes
                  ? `${t("pt.of", { t: `${test.minutes}:00` })}${graded.timedOut ? ` · ${t("pt.timedOut")}` : ""}`
                  : undefined
              }
            />
          </div>
          <div className="sm:pl-6">
            <Readout label={t("pt.unanswered")} value={String(unanswered)} />
          </div>
        </div>

        {allChapters && byTopic.length ? (
          <div className="mt-8">
            <p className={monoLabel}>{t("pt.byChapter")}</p>
            <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
              {byTopic.map(([topic, { right, total }]) => (
                <li
                  key={topic}
                  className="flex items-baseline gap-3 border-b border-white/[0.06] py-2 text-sm"
                >
                  <span className="text-foreground/85">{topicLabel(topic, lang)}</span>
                  <span
                    aria-hidden="true"
                    className="flex-1 translate-y-[-3px] border-b border-dotted border-white/[0.12]"
                  />
                  <span className="font-[family-name:var(--font-mono)] text-xs text-muted-foreground tabular-nums">
                    <span className={right === total ? "text-amber-100" : "text-foreground"}>
                      {right}
                    </span>
                    /{total}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={onRetry} disabled={busy} className={btnPrimary}>
            {t("pt.retry")}
          </button>
          <button onClick={onSettings} className={btnGhost}>
            {t("pt.change")}
          </button>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <OrbitMark />
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
              {t("pt.breakdown")}
            </h2>
          </div>
          <button
            onClick={() => setOpen(allOpen ? new Set() : new Set(test.questions.map((_, i) => i)))}
            className={linkBtn}
          >
            {allOpen ? t("pt.hideAll") : t("pt.showAll")}
          </button>
        </div>

        <ol className="mt-6 border-t border-white/[0.08]">
          {test.questions.map((q, i) => {
            const r = graded.results[i];
            const status = r.correct ? "correct" : r.choice === null ? "unanswered" : "wrong";
            return (
              <li
                key={q.id}
                className="grid gap-x-5 border-b border-white/[0.08] py-7 sm:grid-cols-[3rem_1fr]"
              >
                <div className="mb-3 flex items-center gap-3 sm:mb-0 sm:block">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-muted-foreground/60 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`inline-flex size-6 items-center justify-center rounded-full border sm:mt-2 ${
                      status === "correct"
                        ? "border-amber-100/40 text-amber-100"
                        : status === "wrong"
                          ? "border-red-300/40 text-red-300"
                          : "border-white/[0.12] text-muted-foreground"
                    }`}
                    aria-label={
                      status === "correct"
                        ? t("pt.correct")
                        : status === "wrong"
                          ? t("pt.wrong")
                          : t("pt.unanswered")
                    }
                  >
                    {status === "correct" ? (
                      <Check size={13} />
                    ) : status === "wrong" ? (
                      <X size={13} />
                    ) : (
                      <Minus size={13} />
                    )}
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-base font-semibold tracking-[-0.01em] text-foreground">
                      {q.title}
                    </h3>
                    <Link
                      to="/problem-bank/$id"
                      params={{ id: q.problemId }}
                      className="font-[family-name:var(--font-mono)] text-[11px] text-baby-blue/80 hover:text-foreground"
                    >
                      {q.problemId}
                    </Link>
                  </div>
                  <div className="mt-2">
                    <QuestionMeta q={q} />
                  </div>
                  <MathText text={q.text} className="mt-4 text-sm text-foreground/90" />
                  <ul className="mt-4 border-t border-white/[0.06]">
                    {q.choices.map((c, k) => {
                      const state: ChoiceState =
                        k === r.answer ? "answer" : k === r.choice && !r.correct ? "wrong" : "idle";
                      return (
                        <li key={k} className={`${choiceRow(state, false)} py-2.5`}>
                          <CatalogMark active={state === "answer"}>{LETTERS[k]}</CatalogMark>
                          <MathText text={c} className="min-w-0 flex-1" />
                          {k === r.choice ? (
                            <span className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                              {t("pt.yourAnswer")}
                            </span>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                  {r.choice === null ? (
                    <p className="mt-3 text-xs text-muted-foreground">
                      {t("pt.notAnswered", { a: r.answer !== null ? LETTERS[r.answer] : "?" })}
                    </p>
                  ) : null}
                  <button
                    onClick={() => toggle(i)}
                    aria-expanded={open.has(i)}
                    className={`${linkBtn} mt-4 inline-flex items-center gap-1`}
                  >
                    <ChevronDown
                      size={14}
                      className={`transition ${open.has(i) ? "rotate-180" : ""}`}
                    />
                    {open.has(i) ? t("pt.hideSolution") : t("pt.showSolution")}
                  </button>
                  {open.has(i) ? (
                    r.solution ? (
                      <MathText
                        text={r.solution}
                        className="mt-4 border-l border-baby-blue/40 pl-4 text-sm"
                      />
                    ) : (
                      <p className="mt-4 text-sm text-muted-foreground">{t("pt.noSolution")}</p>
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
