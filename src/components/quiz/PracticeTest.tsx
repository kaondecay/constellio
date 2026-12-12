import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check, ChevronDown, Star, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { MathText } from "@/components/problems/MathText";
import { DifficultyStars } from "@/components/problems/Stars";
import { TOPICS } from "@/lib/problems";
import { getPracticePool, gradePracticeTest, startPracticeTest } from "@/lib/quiz.functions";
import {
  matchesFilters,
  PRACTICE_CONTESTS,
  PRACTICE_COUNTS,
  PRACTICE_TIMERS,
  isValidMinutes,
  MAX_PRACTICE_MINUTES,
  type PoolEntry,
  type PracticeSettings,
} from "@/lib/quizPractice";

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
  const [settings, setSettings] = useState<PracticeSettings>(DEFAULTS);
  const [test, setTest] = useState<Test | null>(null);
  const [graded, setGraded] = useState<Graded | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const start = useServerFn(startPracticeTest);

  async function begin() {
    setBusy(true);
    setError(null);
    try {
      setTest(await start({ data: settings }));
      setGraded(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setTest(null);
    setGraded(null);
  }

  return (
    <div className="space-y-4">
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {!test ? (
        <Setup settings={settings} onChange={setSettings} onStart={begin} busy={busy} />
      ) : !graded ? (
        <Running test={test} onGraded={setGraded} onQuit={reset} />
      ) : (
        <Results
          test={test}
          graded={graded}
          allChapters={settings.topic === "all"}
          onRetry={begin}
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
  onStart: () => void;
  busy: boolean;
}) {
  const fetchPool = useServerFn(getPracticePool);
  const [pool, setPool] = useState<PoolEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPool()
      .then(setPool)
      .catch((e) => setError(e instanceof Error ? e.message : "Could not load questions."));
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

  return (
    <div className="rounded-2xl border border-baby-blue/40 bg-card/40 p-6">
      <p className="text-sm text-muted-foreground">
        An unrated test of multiple-choice questions from OJAA and ONAA papers. Answer at your own
        pace; you see your score and every solution at the end.
      </p>

      <div className="mt-6 grid gap-5">
        <Field label="Contest">
          {PRACTICE_CONTESTS.map((c) => (
            <Pill key={c} active={settings.contest === c} onClick={() => set("contest", c)}>
              {c === "all" ? "All" : c}
            </Pill>
          ))}
        </Field>

        <Field label="Chapter">
          <select
            value={settings.topic}
            onChange={(e) => set("topic", e.target.value as PracticeSettings["topic"])}
            className="w-full max-w-sm rounded-lg border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="all">All chapters{pool ? ` (${count({ topic: "all" })})` : ""}</option>
            {TOPICS.map((t) => {
              const n = count({ topic: t });
              return (
                <option key={t} value={t}>
                  {t}
                  {n !== null ? ` (${n})` : ""}
                </option>
              );
            })}
          </select>
        </Field>

        <Field label="Difficulty">
          <Pill active={settings.difficulty === "mixed"} onClick={() => set("difficulty", "mixed")}>
            Mixed
          </Pill>
          {[1, 2, 3, 4, 5].map((d) => (
            <Pill key={d} active={settings.difficulty === d} onClick={() => set("difficulty", d)}>
              <span className="inline-flex items-center gap-1">
                {d}
                <Star size={12} className="fill-current" />
              </span>
            </Pill>
          ))}
        </Field>

        <Field label="Questions">
          {PRACTICE_COUNTS.map((n) => (
            <Pill key={n} active={settings.count === n} onClick={() => set("count", n)}>
              {n}
            </Pill>
          ))}
        </Field>

        <Field label="Timer">
          {PRACTICE_TIMERS.map((m) => (
            <Pill
              key={m}
              active={!custom && settings.minutes === m}
              onClick={() => {
                setCustom(false);
                set("minutes", m);
              }}
            >
              {m === 0 ? "Untimed" : `${m} min`}
            </Pill>
          ))}
          <Pill
            active={custom}
            onClick={() => {
              setCustom(true);
              if (customValid) set("minutes", Number(customText));
            }}
          >
            Custom
          </Pill>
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
                aria-label="Custom time limit in minutes"
                className={`w-20 rounded-lg border bg-background px-2 py-1 text-sm text-foreground ${
                  customValid ? "border-border" : "border-destructive"
                }`}
              />
              min
              {!customValid ? (
                <span className="text-xs text-destructive">
                  1–{MAX_PRACTICE_MINUTES} whole minutes
                </span>
              ) : null}
            </label>
          ) : null}
        </Field>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
        <p className="text-sm" aria-live="polite">
          {error ? (
            <span className="text-destructive">{error}</span>
          ) : available === null ? (
            <span className="text-muted-foreground">Counting questions…</span>
          ) : available === 0 ? (
            <span className="text-muted-foreground">No questions match these filters.</span>
          ) : (
            <>
              <span className="font-semibold text-baby-blue">{available}</span> matching question
              {available === 1 ? "" : "s"} available
              {available < settings.count ? (
                <span className="text-muted-foreground">; the test will have {available}.</span>
              ) : null}
            </>
          )}
        </p>
        <button
          onClick={onStart}
          disabled={busy || size === 0 || (custom && !customValid)}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
        >
          {busy ? "Preparing…" : `Start test (${size} question${size === 1 ? "" : "s"})`}
        </button>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:items-center">
      <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-muted-foreground uppercase">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1 text-sm transition ${
        active
          ? "border-baby-blue/70 text-baby-blue"
          : "border-border text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </button>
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
  const grade = useServerFn(gradePracticeTest);
  const n = test.questions.length;
  const [choices, setChoices] = useState<(number | null)[]>(() => Array(n).fill(null));
  const [index, setIndex] = useState(0);
  const [startedAt] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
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
    setError(null);
    try {
      onGraded(await grade({ data: { token: test.token, choices: latest.current } }));
    } catch (e) {
      submitting.current = false;
      setError(e instanceof Error ? e.message : "Could not submit the test.");
    }
  }, [grade, onGraded, test.token]);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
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

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-muted-foreground">
          QUESTION {index + 1} / {n} · {n - unanswered} ANSWERED
        </span>
        <span
          className={`font-[family-name:var(--font-mono)] text-base tabular-nums ${
            remaining !== null && remaining < 60 ? "text-destructive" : "text-baby-blue"
          }`}
          aria-label={remaining !== null ? "Time left" : "Time elapsed"}
        >
          {remaining !== null ? formatTime(remaining, true) : formatTime(elapsed)}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="navigation" aria-label="Questions">
        {test.questions.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-current={i === index}
            className={`h-8 w-8 rounded-md border text-xs tabular-nums transition ${
              i === index
                ? "border-baby-blue text-baby-blue"
                : choices[i] !== null
                  ? "border-primary/60 bg-primary/15"
                  : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-baby-blue/40 bg-card/40 p-6">
        <QuestionMeta q={q} />
        <MathText text={q.text} className="mt-4 text-base" />
        <div className="mt-6 grid gap-2">
          {q.choices.map((c, i) => (
            <button
              key={i}
              onClick={() => pick(i)}
              aria-pressed={choices[index] === i}
              className={`flex gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                choices[index] === i
                  ? "border-baby-blue bg-baby-blue/10"
                  : "border-border hover:border-baby-blue/70"
              }`}
            >
              <span className="font-semibold text-muted-foreground">{LETTERS[i]})</span>
              <MathText text={c} className="min-w-0 flex-1" />
            </button>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-40"
          >
            Previous
          </button>
          <button
            onClick={() => setIndex((i) => Math.min(n - 1, i + 1))}
            disabled={index === n - 1}
            className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            if (window.confirm("Leave this test? Your answers will be lost.")) onQuit();
          }}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          Quit test
        </button>
        <button
          onClick={() => (unanswered && !confirming ? setConfirming(true) : submit())}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          {confirming ? `Submit with ${unanswered} unanswered?` : "Submit test"}
        </button>
      </div>
    </div>
  );
}

function QuestionMeta({ q }: { q: Test["questions"][number] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-[family-name:var(--font-mono)] text-xs tracking-widest text-muted-foreground">
      <span>
        {q.contest} {q.year}
        {q.round ? ` · ${q.round.toUpperCase()}` : ""}
      </span>
      <DifficultyStars value={q.difficulty} size={12} />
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
  /** Per-chapter pills only make sense for an all-chapters test; on a one-chapter
   *  test they would just list secondary tags (e.g. Galaxies on a Cosmology test). */
  allChapters: boolean;
  onRetry: () => void;
  onSettings: () => void;
  busy: boolean;
}) {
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
      for (const t of q.topics.filter((t) => (TOPICS as readonly string[]).includes(t))) {
        const e = m.get(t) ?? { right: 0, total: 0 };
        e.total++;
        if (graded.results[i].correct) e.right++;
        m.set(t, e);
      }
    });
    return [...m.entries()].sort((a, b) => b[1].total - a[1].total);
  }, [test, graded]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-baby-blue/40 bg-card/40 p-6">
        <div className="flex flex-wrap items-end gap-x-10 gap-y-4">
          <Stat label="Score" value={`${graded.score} / ${n}`} sub={`${pct}%`} />
          <Stat
            label="Time taken"
            value={formatTime(graded.seconds)}
            sub={
              test.minutes
                ? `of ${test.minutes}:00${graded.timedOut ? " · time ran out" : ""}`
                : undefined
            }
          />
          <Stat label="Unanswered" value={String(unanswered)} />
        </div>
        {allChapters && byTopic.length ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {byTopic.map(([t, { right, total }]) => (
              <span
                key={t}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
              >
                {t}:{" "}
                <span className="text-foreground">
                  {right}/{total}
                </span>
              </span>
            ))}
          </div>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={onRetry}
            disabled={busy}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            New test, same settings
          </button>
          <button
            onClick={onSettings}
            className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-accent"
          >
            Change settings
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Breakdown</h2>
        <button
          onClick={() => setOpen(allOpen ? new Set() : new Set(test.questions.map((_, i) => i)))}
          className="text-xs text-baby-blue hover:underline"
        >
          {allOpen ? "Hide all solutions" : "Show all solutions"}
        </button>
      </div>

      <ol className="space-y-4">
        {test.questions.map((q, i) => {
          const r = graded.results[i];
          return (
            <li key={q.id} className="rounded-2xl border border-border bg-card/30 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
                      r.correct
                        ? "bg-primary/20 text-primary"
                        : r.choice === null
                          ? "bg-muted text-muted-foreground"
                          : "bg-destructive/20 text-destructive"
                    }`}
                    aria-label={r.correct ? "Correct" : r.choice === null ? "Unanswered" : "Wrong"}
                  >
                    {r.correct ? <Check size={14} /> : <X size={14} />}
                  </span>
                  <span className="text-sm font-semibold">
                    {i + 1}. {q.title}
                  </span>
                </div>
                <Link
                  to="/problem-bank/$id"
                  params={{ id: q.problemId }}
                  className="text-xs text-baby-blue hover:underline"
                >
                  {q.problemId}
                </Link>
              </div>
              <div className="mt-2">
                <QuestionMeta q={q} />
              </div>
              <MathText text={q.text} className="mt-3 text-sm" />
              <ul className="mt-4 grid gap-1.5">
                {q.choices.map((c, k) => {
                  const isAnswer = k === r.answer;
                  const isWrongPick = k === r.choice && !r.correct;
                  return (
                    <li
                      key={k}
                      className={`flex gap-3 rounded-lg border px-3 py-2 text-sm ${
                        isAnswer
                          ? "border-primary bg-primary/15"
                          : isWrongPick
                            ? "border-destructive bg-destructive/15"
                            : "border-border/60"
                      }`}
                    >
                      <span className="font-semibold text-muted-foreground">{LETTERS[k]})</span>
                      <MathText text={c} className="min-w-0 flex-1" />
                      {k === r.choice ? (
                        <span className="text-xs text-muted-foreground">your answer</span>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
              {r.choice === null ? (
                <p className="mt-2 text-xs text-muted-foreground">
                  Not answered. Correct answer: {r.answer !== null ? LETTERS[r.answer] : "?"}.
                </p>
              ) : null}
              <button
                onClick={() => toggle(i)}
                aria-expanded={open.has(i)}
                className="mt-4 inline-flex items-center gap-1 text-sm text-baby-blue hover:underline"
              >
                <ChevronDown
                  size={14}
                  className={`transition ${open.has(i) ? "rotate-180" : ""}`}
                />
                {open.has(i) ? "Hide solution" : "Show solution"}
              </button>
              {open.has(i) ? (
                r.solution ? (
                  <MathText
                    text={r.solution}
                    className="mt-3 border-l-2 border-baby-blue/40 pl-4 text-sm"
                  />
                ) : (
                  <p className="mt-3 text-sm text-muted-foreground">
                    No worked solution for this question yet.
                  </p>
                )
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div>
      <div className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-muted-foreground uppercase">
        {label}
      </div>
      <div className="mt-1 text-3xl font-semibold tabular-nums">{value}</div>
      {sub ? <div className="text-xs text-muted-foreground">{sub}</div> : null}
    </div>
  );
}

function formatTime(s: number, ceil = false) {
  const t = ceil ? Math.ceil(s) : Math.floor(s);
  const m = Math.floor(t / 60);
  return `${m}:${(t % 60).toString().padStart(2, "0")}`;
}
