import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Minus, Star, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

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
  TAP,
  textBtn,
  WRONG,
  type ChoiceState,
} from "@/components/quiz/styles";
import {
  AnswerRow,
  OrbitMark,
  QuestionMeta,
  QuestionStatus,
  Readout,
  ScoreRing,
} from "@/components/quiz/ui";
import { useQuizTimeLimit } from "@/hooks/use-quiz-time-limit";
import { contestStyle } from "@/lib/contestStyle";
import { useI18n, type TKey } from "@/lib/i18n";
import { TOPICS } from "@/lib/problems";
import { getPracticePool, gradePracticeTest, startPracticeTest } from "@/lib/quiz.functions";
import {
  clampCount,
  matchesFilters,
  PRACTICE_CONTEST_LIST,
  PRACTICE_DIFFICULTIES,
  PRACTICE_COUNTS,
  PRACTICE_TIMERS,
  QUIZ_LANGS,
  quizLang,
  toggleSelection,
  isValidMinutes,
  shownVersion,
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
        <Setup settings={settings} onChange={update} onStart={begin} busy={busy} />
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

// ---------------------------------------------------------------- setup

/** One-line choice: options side by side in a hairline frame. */
const segmentTrack =
  "grid gap-0.5 rounded-[1.4rem] border border-white/[0.08] p-0.5 lg:rounded-full";
const segmentCount = `${mono} text-[10.5px] tabular-nums opacity-60`;

/** An option in a one-line choice (40px on touch, 34px with its frame on desktop). */
function segment(on: boolean) {
  return `inline-flex min-h-10 min-w-0 items-center justify-center gap-1.5 rounded-full border px-2 text-[13px] whitespace-nowrap transition duration-200 lg:min-h-7 ${focusRing} ${
    on
      ? "border-baby-blue/40 bg-baby-blue/[0.08] text-baby-blue"
      : "border-transparent text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
  }`;
}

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

  const testSize = customCount && available ? clampedCount() : size;
  // The chosen test read back, one line per setting.
  const plan: [string, string][] = [
    [
      t("pt.contest"),
      settings.contests.length === 0 ? t("pt.all") : settings.contests.join(" + "),
    ],
    ...(settings.contests.length === 0
      ? [[t("pt.lang"), String(settings.lang).toUpperCase()] as [string, string]]
      : []),
    [
      t("pt.chapter"),
      settings.topics.length === 0 ? t("pt.all") : chaptersText(settings.topics, t, lang),
    ],
    [
      t("pt.difficulty"),
      settings.difficulties.length === 0
        ? t("pt.all")
        : settings.difficulties.map((d) => `${d}★`).join(" "),
    ],
    [
      t("pt.timer"),
      settings.minutes === 0 ? t("pt.untimed") : t("pt.minutes", { n: settings.minutes }),
    ],
  ];

  const fieldInput = (valid: boolean, invalidTone: "amber" | "red") =>
    `h-10 w-16 border-0 border-b bg-transparent px-0 text-center ${mono} text-sm text-foreground tabular-nums focus:ring-0 focus:outline-none lg:h-8 ${
      valid
        ? "border-white/[0.15] focus:border-baby-blue/70"
        : invalidTone === "amber"
          ? "border-amber-200/50"
          : "border-[#fca5a5]/70"
    }`;

  const anyDifficulty = settings.difficulties.length === 0;

  return (
    <section>
      <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{t("pt.lead")}</p>

      {/* A slim form: one ruled line per setting. Stacked, the summary bar
          sticks to the bottom of the screen; from lg up it is the right-hand
          column. */}
      <div className="mt-6 flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1fr)_14.5rem] lg:items-start lg:gap-x-8">
        <dl className="border-t border-white/[0.08]">
          <Field label={t("pt.contest")}>
            <div className={`grid-cols-2 sm:grid-cols-4 ${segmentTrack}`}>
              <ContestCell
                on={settings.contests.length === 0}
                n={count({ contests: [] })}
                onClick={() => set("contests", [])}
              >
                {t("pt.all")}
              </ContestCell>
              {PRACTICE_CONTEST_LIST.map((c) => (
                <ContestCell
                  key={c}
                  on={settings.contests.includes(c)}
                  n={count({ contests: [c] })}
                  dot={contestStyle(c).dot}
                  onClick={() =>
                    set("contests", toggleSelection(settings.contests, c, PRACTICE_CONTEST_LIST))
                  }
                >
                  {c}
                </ContestCell>
              ))}
            </div>
          </Field>

          {settings.contests.length === 0 ? (
            <Field label={t("pt.lang")}>
              <div className={`w-full grid-cols-2 sm:w-48 ${segmentTrack}`}>
                {QUIZ_LANGS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={settings.lang === l}
                    onClick={() => set("lang", l)}
                    className={segment(settings.lang === l)}
                  >
                    {l.toUpperCase()}
                    {pool ? (
                      <span className={segmentCount}>{count({ lang: l })}</span>
                    ) : null}
                  </button>
                ))}
              </div>
            </Field>
          ) : null}

          <Field label={t("pt.chapter")}>
            <ChapterPicker
              value={settings.topics}
              onChange={(topics) => set("topics", topics)}
              countFor={(topics) => count({ topics })}
            />
          </Field>

          <Field label={t("pt.difficulty")}>
            <div className={`grid-cols-[1.3fr_repeat(5,minmax(0,1fr))] ${segmentTrack}`}>
              <button
                type="button"
                aria-pressed={anyDifficulty}
                onClick={() => set("difficulties", [])}
                className={segment(anyDifficulty)}
              >
                {t("pt.all")}
              </button>
              {PRACTICE_DIFFICULTIES.map((d) => {
                const on = settings.difficulties.includes(d);
                const label = t(`pb.diff.${d}` as TKey);
                return (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={on}
                    aria-label={label}
                    title={label}
                    onClick={() =>
                      set(
                        "difficulties",
                        toggleSelection(settings.difficulties, d, PRACTICE_DIFFICULTIES),
                      )
                    }
                    className={`${segment(on)} ${mono}`}
                  >
                    {d}
                    <Star
                      size={11}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className={on ? "fill-current" : ""}
                    />
                  </button>
                );
              })}
            </div>
          </Field>

          <Field label={t("pt.questions")}>
            <div className={`grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.6fr)] ${segmentTrack}`}>
              {PRACTICE_COUNTS.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={!customCount && settings.count === n}
                  onClick={() => {
                    setCustomCount(false);
                    set("count", n);
                  }}
                  className={`${segment(!customCount && settings.count === n)} ${mono}`}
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
                className={segment(customCount)}
              >
                {t("pt.custom")}
              </button>
            </div>
            {customCount ? (
              <label
                className={`mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-muted-foreground ${reveal}`}
              >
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
                  className={fieldInput(countInRange, "amber")}
                />
                {t("pt.questionUnit")}
                {!countInRange && available !== null && available > 0 ? (
                  <span className={`${mono} text-[11px]`}>
                    {t("pt.customCountRange", { max: maxCount, n: clampedCount() })}
                  </span>
                ) : null}
              </label>
            ) : null}
          </Field>

          <Field label={t("pt.timer")}>
            <div className={`grid-cols-3 sm:grid-cols-[1.4fr_1fr_1fr_1fr_1.4fr] ${segmentTrack}`}>
              {PRACTICE_TIMERS.map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={!custom && settings.minutes === m}
                  onClick={() => {
                    setCustom(false);
                    set("minutes", m);
                  }}
                  className={segment(!custom && settings.minutes === m)}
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
                className={`${segment(custom)} max-sm:col-span-2`}
              >
                {t("pt.custom")}
              </button>
            </div>
            {custom ? (
              <label
                className={`mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-muted-foreground ${reveal}`}
              >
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
                  className={fieldInput(customValid, "red")}
                />
                {t("pt.minUnit")}
                {!customValid ? (
                  <span className={`text-xs ${WRONG}`}>
                    {t("pt.customInvalid", { max: MAX_PRACTICE_MINUTES })}
                  </span>
                ) : null}
              </label>
            ) : null}
          </Field>
        </dl>

        <div className="contents lg:sticky lg:top-22 lg:block">
          {/* The test being built: a card beside the options from lg up; below
              that, a bar that stays in reach at the bottom of the screen. */}
          <aside
            aria-label={t("pt.summary")}
            className="surface sticky bottom-3 z-20 flex items-center gap-4 p-3 pl-4 max-lg:border-white/[0.1] max-lg:bg-popover/95 max-lg:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] max-lg:backdrop-blur-xl lg:static lg:flex-col lg:items-stretch lg:p-4"
          >
            <div
              aria-live="polite"
              className="min-w-0 flex-1 text-[13px]"
            >
              {loadFailed ? (
                <p className={WRONG}>{t("pt.loadError")}</p>
              ) : available === null ? (
                <p className="text-muted-foreground">{t("pt.counting")}</p>
              ) : available === 0 ? (
                <p className="text-muted-foreground">{t("pt.none")}</p>
              ) : (
                <>
                  <h2 className={`${monoLabel} max-lg:sr-only`}>{t("pt.summary")}</h2>
                  <p className="flex items-baseline gap-2 lg:mt-2.5">
                    <span className={`${mono} text-2xl text-baby-blue tabular-nums lg:text-3xl`}>
                      {testSize}
                    </span>
                    <span className="text-muted-foreground">{t("pt.questionUnit")}</span>
                  </p>
                  {available < settings.count ? (
                    <p className="mt-0.5 text-xs text-muted-foreground lg:mt-1">
                      {t("pt.testSize", { n: available })}
                    </p>
                  ) : null}
                </>
              )}
            </div>
            {available ? (
              <dl className="order-last divide-y divide-white/[0.06] border-t border-white/[0.06] max-lg:hidden">
                {plan.map(([label, value]) => (
                  <PlanRow key={label} label={label}>
                    {value}
                  </PlanRow>
                ))}
                <PlanRow label={t("pt.matching")}>{available}</PlanRow>
              </dl>
            ) : null}
            <button
              onClick={startTest}
              disabled={busy || size === 0 || (custom && !customValid)}
              className={`${btnPrimary} shrink-0`}
            >
              {busy ? t("pt.preparing") : t("pt.start", { n: testSize })}
              {!busy ? (
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              ) : null}
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}

/** One setting: its name in a narrow column, its control on the same line. */
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-1.5 border-b border-white/[0.06] py-2.5 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:items-center lg:py-2">
      <dt className={monoLabel}>{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

/** A contest and how many questions it brings with the other filters kept. */
function ContestCell({
  on,
  n,
  dot,
  onClick,
  children,
}: {
  on: boolean;
  n: number | null;
  dot?: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={segment(on)}>
      {dot ? (
        <span
          aria-hidden="true"
          className={`size-1.5 rounded-full ${dot}`}
        />
      ) : null}
      <span className={dot ? `${mono} tracking-wider` : ""}>{children}</span>
      {n !== null ? <span className={segmentCount}>{n}</span> : null}
    </button>
  );
}

function PlanRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-5 py-1.5 text-[12.5px]">
      <dt className="shrink-0 text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-right text-foreground/85">{children}</dd>
    </div>
  );
}

/** The chapters as one phrase: "All chapters", one or two names, else a count. */
function chaptersText(
  topics: PracticeSettings["topics"],
  t: ReturnType<typeof useI18n>["t"],
  lang: Parameters<typeof topicLabel>[1],
) {
  if (topics.length === 0) return t("pt.allChapters");
  if (topics.length <= 2) return topics.map((topic) => topicLabel(topic, lang)).join(", ");
  return t("pt.chaptersN", { n: topics.length });
}

/**
 * Chapter choice: a slim pill that opens a floating list (night popover, hairline,
 * floating-menu shadow), each chapter with its Polar Blue question count.
 */
function ChapterPicker({
  value,
  onChange,
  countFor,
}: {
  /** Chosen chapters; empty = "All chapters". */
  value: PracticeSettings["topics"];
  onChange: (topics: PracticeSettings["topics"]) => void;
  countFor: (topics: PracticeSettings["topics"]) => number | null;
}) {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState(false);
  const all = value.length === 0;
  const current = countFor(value);

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        aria-label={`${t("pt.chapter")}: ${chaptersText(value, t, lang)}`}
        className={`group flex min-h-11 w-full items-center gap-1.5 rounded-full border px-4 text-[13px] transition duration-200 data-[state=open]:border-white/25 sm:w-72 lg:min-h-[2.125rem] ${focusRing} ${
          all
            ? "border-white/[0.08] text-foreground/85 hover:border-white/20 hover:text-foreground"
            : "border-baby-blue/40 bg-baby-blue/[0.08] text-baby-blue"
        }`}
      >
        <span className="min-w-0 flex-1 truncate text-left">{chaptersText(value, t, lang)}</span>
        {current !== null ? (
          <span className={segmentCount}>{current}</span>
        ) : null}
        <ChevronDown
          size={14}
          aria-hidden="true"
          className="opacity-60 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
        />
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={8}
          collisionPadding={16}
          className="z-50 w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-white/[0.1] bg-popover/95 text-foreground shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] backdrop-blur-xl outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-150 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-1 data-[state=open]:duration-200 motion-reduce:animate-none"
        >
          <p className={`border-b border-white/[0.06] px-4 py-2.5 ${monoLabel}`}>{t("pt.chapter")}</p>
          <ul className="max-h-[min(60vh,24rem)] overflow-y-auto p-1.5 scroll-dark">
            {(["all", ...TOPICS] as const).map((topic) => {
              const on = topic === "all" ? all : value.includes(topic);
              const picked = topic === "all" ? [] : [topic];
              const n = countFor(picked);
              return (
                <li key={topic}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      if (topic === "all") {
                        onChange([]);
                        setOpen(false);
                      } else onChange(toggleSelection(value, topic, TOPICS));
                    }}
                    className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-2.5 text-left text-[13.5px] transition lg:min-h-9 ${focusRing} ${
                      on
                        ? "bg-baby-blue/[0.08] text-baby-blue"
                        : "text-foreground/80 hover:bg-white/[0.04] hover:text-foreground"
                    } ${!on && n === 0 ? "opacity-45" : ""}`}
                  >
                    <span className="inline-flex w-4 shrink-0 justify-center" aria-hidden="true">
                      {on ? <Check size={13} strokeWidth={2.5} /> : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      {topic === "all" ? t("pt.allChapters") : topicLabel(topic, lang)}
                    </span>
                    {n !== null ? (
                      <span
                        className={`${mono} text-[11px] tabular-nums ${on ? "text-baby-blue" : "text-muted-foreground/60"}`}
                      >
                        {n}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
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
    <section ref={sectionRef} className="space-y-8">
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
