import { useServerFn } from "@tanstack/react-start";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Check, ChevronDown, Star } from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";

import { Briefing, Launcher, type Tag } from "@/components/launcher/Briefing";
import {
  CustomNumber,
  Panel,
  PanelNote,
  Pair,
  PoolTile,
  Segmented,
} from "@/components/launcher/controls";
import { TimerPanel, useTimerField } from "@/components/launcher/Timer";
import { focusRing, linkBtn, mono, monoLabel } from "@/components/quiz/styles";
import { contestStyle } from "@/lib/contestStyle";
import { useI18n, type TKey } from "@/lib/i18n";
import { formatPace, secondsEach, slices, type Slice } from "@/lib/launcher";
import { TOPICS } from "@/lib/problems";
import { getPracticePool } from "@/lib/quiz.functions";
import {
  clampCount,
  matchesFilters,
  MAX_PRACTICE_COUNT,
  MAX_PRACTICE_MINUTES,
  PRACTICE_CONTEST_LIST,
  PRACTICE_COUNTS,
  PRACTICE_DIFFICULTIES,
  QUIZ_LANGS,
  toggleSelection,
  type PoolEntry,
  type PracticeContest,
  type PracticeSettings,
} from "@/lib/quizPractice";
import { topicLabel } from "@/lib/topicLabels";

/** The practice test's setup screen, on the launcher it shares with Sky Gym. */
export function PracticeSetup({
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

  const timer = useTimerField(settings.minutes, (m) => set("minutes", m));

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

  const countNote = useId();

  const allContests = settings.contests.length === 0;
  const anyDifficulty = settings.difficulties.length === 0;
  // An unusable custom time says nothing about the pace.
  const each = timer.invalid
    ? null
    : secondsEach(settings.minutes, available === 0 ? 0 : testSize);
  const pace = each === null ? null : t("launch.pace", { t: formatPace(each) });

  const matching = (pool ?? []).filter((q) => matchesFilters(q, settings));
  const mix = slices(
    PRACTICE_CONTEST_LIST.map((c) => [c, matching.filter((q) => q.contest === c).length] as const),
  );

  const tags: Tag[] = [
    ...(allContests
      ? [
          {
            term: t("pt.lang"),
            value: String(settings.lang).toUpperCase(),
          },
        ]
      : []),
    {
      term: t("pt.chapter"),
      value: settings.topics.length ? chaptersText(settings.topics, t, lang) : t("pt.all"),
    },
    {
      term: t("pt.difficulty"),
      value: anyDifficulty ? t("pt.all") : settings.difficulties.map((d) => `${d}★`).join(" "),
    },
    {
      term: t("pt.timer"),
      value: settings.minutes === 0 ? t("pt.untimed") : t("pt.minutes", { n: settings.minutes }),
    },
  ];

  const contestTotal = count({ contests: [] });
  const difficultyTotal = count({ difficulties: [] });

  return (
    <section>
      <p className="mb-6 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
        {t("pt.lead")}
      </p>

      <Launcher
        briefing={
          <Briefing
            heading={t("pt.summary")}
            count={testSize}
            unit={t("pt.questionUnit")}
            pool={available}
            failed={loadFailed}
            message={
              loadFailed
                ? t("pt.loadError")
                : available === null
                  ? t("pt.counting")
                  : available === 0
                    ? t("pt.none")
                    : null
            }
            tags={tags}
            pace={
              timer.invalid
                ? t("pt.customInvalid", { max: MAX_PRACTICE_MINUTES })
                : (pace ?? t("launch.ownPace"))
            }
            cta={busy ? t("pt.preparing") : t("pt.start", { n: testSize })}
            disabled={busy || size === 0 || timer.invalid}
            onStart={startTest}
          >
            <ContestMix mix={mix} />
          </Briefing>
        }
      >
        <Panel title={t("pt.contest")} order={0}>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            <PoolTile
              on={allContests}
              label={t("pt.all")}
              n={contestTotal}
              total={contestTotal ?? 0}
              onClick={() => set("contests", [])}
            />
            {PRACTICE_CONTEST_LIST.map((c) => (
              <PoolTile
                key={c}
                on={settings.contests.includes(c)}
                label={
                  <>
                    <span
                      aria-hidden="true"
                      className={`size-1.5 shrink-0 rounded-full ${contestStyle(c).dot}`}
                    />
                    <span className={`${mono} text-xs tracking-wider`}>{c}</span>
                  </>
                }
                n={count({ contests: [c] })}
                total={contestTotal ?? 0}
                color={contestStyle(c).dot}
                onClick={() =>
                  set("contests", toggleSelection(settings.contests, c, PRACTICE_CONTEST_LIST))
                }
              />
            ))}
          </div>

          {/* On the tiles' four columns: Language sits under the last contest. */}
          <div className="mt-4 grid gap-x-1.5 gap-y-3 sm:grid-cols-4">
            <Labelled
              label={t("pt.chapter")}
              className={allContests ? "sm:col-span-3 sm:pr-3.5" : "sm:col-span-4"}
            >
              <ChapterPicker
                value={settings.topics}
                onChange={(topics) => set("topics", topics)}
                countFor={(topics) => count({ topics })}
              />
            </Labelled>
            {allContests ? (
              <Labelled label={t("pt.lang")}>
                <Segmented
                  label={t("pt.lang")}
                  value={settings.lang ?? "en"}
                  onChange={(l) => set("lang", l)}
                  options={QUIZ_LANGS.map((l) => ({ value: l, label: l.toUpperCase() }))}
                />
              </Labelled>
            ) : null}
          </div>
        </Panel>

        <Panel title={t("pt.difficulty")} order={1}>
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            <PoolTile
              on={anyDifficulty}
              label={t("pt.all")}
              n={difficultyTotal}
              total={difficultyTotal ?? 0}
              onClick={() => set("difficulties", [])}
            />
            {PRACTICE_DIFFICULTIES.map((d) => {
              const n = count({ difficulties: [d] });
              const name = t(`pb.diff.${d}` as TKey);
              return (
                <PoolTile
                  key={d}
                  on={settings.difficulties.includes(d)}
                  name={n === null ? name : `${name}, ${n}`}
                  label={
                    <span aria-hidden="true" className="flex gap-px">
                      {Array.from({ length: d }, (_, i) => (
                        <Star key={i} size={11} strokeWidth={0} className="fill-primary/90" />
                      ))}
                    </span>
                  }
                  n={n}
                  total={difficultyTotal ?? 0}
                  onClick={() =>
                    set(
                      "difficulties",
                      toggleSelection(settings.difficulties, d, PRACTICE_DIFFICULTIES),
                    )
                  }
                />
              );
            })}
          </div>
        </Panel>

        <Pair>
          <Panel
            title={t("pt.questions")}
            order={2}
            aside={
              !available ? null : customCount && !countInRange ? (
                <PanelNote id={countNote} tone="warn">
                  {t("pt.customCountRange", { max: maxCount, n: clampedCount() })}
                </PanelNote>
              ) : !customCount && available < settings.count ? (
                <PanelNote tone="warn">{t("pt.testSize", { n: available })}</PanelNote>
              ) : null
            }
          >
            <Segmented
              label={t("pt.questions")}
              numeric
              value={customCount ? null : settings.count}
              onChange={(n) => {
                setCustomCount(false);
                set("count", n);
              }}
              options={PRACTICE_COUNTS.map((n) => ({
                value: n as number,
                label: n,
                // Still allowed: the test then takes every question there is.
                faint: available !== null && n > available,
              }))}
            />
            <CustomNumber
              on={customCount}
              onSelect={() => {
                if (customCount) return;
                setCustomCount(true);
                setCountText(String(settings.count));
              }}
              hint={`1–${maxCount}`}
              text={countText}
              // No clamping while typing: only a whole number in range is taken live.
              onText={(text) => {
                setCountText(text);
                const n = Number(text);
                if (text.trim() !== "" && Number.isInteger(n) && n >= 1 && n <= maxCount)
                  set("count", n);
              }}
              onStep={(n) => {
                setCountText(String(n));
                set("count", n);
              }}
              onCommit={commitCount}
              valid={countInRange}
              max={maxCount}
              fallback={clampedCount()}
              label={t("pt.customCountLabel")}
              describedBy={countNote}
            />
          </Panel>

          <TimerPanel field={timer} pace={pace} order={3} />
        </Pair>
      </Launcher>
    </section>
  );
}

/** A second-level setting inside a panel. */
function Labelled({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <p className={`mb-1.5 ${monoLabel}`}>{label}</p>
      {children}
    </div>
  );
}

/** Where the matching questions come from: one bar cut by contest, with the counts under it. */
function ContestMix({ mix }: { mix: Slice<PracticeContest>[] }) {
  const { t } = useI18n();
  const bySlice = new Map(mix.map((s) => [s.key, s]));
  return (
    <div className="mt-4">
      <h3 className={`mb-2.5 font-normal ${monoLabel}`}>{t("launch.mix")}</h3>
      <div aria-hidden="true" className="relative h-0.5 overflow-hidden bg-white/[0.08]">
        {PRACTICE_CONTEST_LIST.map((c) => {
          const s = bySlice.get(c);
          return (
            <span
              key={c}
              className={`absolute inset-0 origin-left transition-transform duration-500 ease-out ${contestStyle(c).dot}`}
              style={{
                transform: `translateX(${(s?.start ?? 0) * 100}%) scaleX(${s?.share ?? 0})`,
              }}
            />
          );
        })}
      </div>
      <dl className="mt-2.5 grid grid-cols-3 gap-2">
        {PRACTICE_CONTEST_LIST.map((c) => {
          const n = bySlice.get(c)?.n ?? 0;
          return (
            <div key={c} className={`min-w-0 transition-opacity ${n ? "" : "opacity-90"}`}>
              <dt
                className={`flex items-center gap-1.5 ${mono} text-[10.5px] tracking-wider text-muted-foreground`}
              >
                <span
                  aria-hidden="true"
                  className={`size-1.5 shrink-0 rounded-full ${contestStyle(c).dot}`}
                />
                {c}
              </dt>
              <dd className={`mt-0.5 ${mono} text-[13px] text-foreground tabular-nums`}>{n}</dd>
            </div>
          );
        })}
      </dl>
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
 * Chapter choice: a field that opens the whole list at once (two columns from
 * sm up), each chapter with a check box and its question count.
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

  const row = (topic: (typeof TOPICS)[number] | "all") => {
    const on = topic === "all" ? all : value.includes(topic);
    const n = countFor(topic === "all" ? [] : [topic]);
    return (
      <button
        type="button"
        aria-pressed={on}
        onClick={() => {
          if (topic === "all") {
            onChange([]);
            setOpen(false);
          } else onChange(toggleSelection(value, topic, TOPICS));
        }}
        className={`flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 text-left text-[13.5px] transition-colors lg:min-h-8 ${focusRing} focus-visible:ring-offset-0 ${
          on
            ? "bg-baby-blue/[0.08] text-baby-blue"
            : `hover:bg-white/[0.04] hover:text-foreground ${n === 0 ? "text-muted-foreground" : "text-foreground/85"}`
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-flex size-4 shrink-0 items-center justify-center border transition-colors ${
            topic === "all" ? "rounded-full" : "rounded-[5px]"
          } ${on ? "border-baby-blue bg-baby-blue text-background" : "border-white/25"}`}
        >
          {on ? <Check size={11} strokeWidth={3.25} /> : null}
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          {topic === "all" ? t("pt.allChapters") : topicLabel(topic, lang)}
        </span>
        {n !== null ? (
          <span
            className={`${mono} text-xs tabular-nums ${on ? "text-baby-blue" : "text-muted-foreground"}`}
          >
            {n}
          </span>
        ) : null}
      </button>
    );
  };

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        aria-label={`${t("pt.chapter")}: ${chaptersText(value, t, lang)}`}
        className={`group flex min-h-12 w-full items-center gap-2 rounded-t-md border-b px-1 text-[13px] transition-colors lg:min-h-[2.375rem] ${focusRing} ${
          all
            ? "border-white/[0.12] text-foreground/90 hover:border-white/25"
            : "border-baby-blue/50 text-baby-blue"
        }`}
      >
        <span className="min-w-0 flex-1 truncate text-left">{chaptersText(value, t, lang)}</span>
        {current !== null ? (
          <span
            className={`${mono} text-xs font-normal tabular-nums ${all ? "text-muted-foreground" : "text-baby-blue"}`}
          >
            {current}
          </span>
        ) : null}
        <ChevronDown
          size={15}
          aria-hidden="true"
          className="text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
        />
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={8}
          collisionPadding={{ top: 76, right: 16, bottom: 16, left: 16 }}
          aria-label={t("pt.chapter")}
          className="z-50 flex max-h-[min(var(--radix-popover-content-available-height),34rem)] w-[min(33rem,calc(100vw-2rem))] origin-[var(--radix-popover-content-transform-origin)] flex-col rounded-xl border border-white/[0.1] bg-popover/95 text-foreground shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] backdrop-blur-xl outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-150 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.98] data-[state=open]:slide-in-from-top-1 data-[state=open]:duration-200 motion-reduce:animate-none"
        >
          <div className="flex min-h-12 shrink-0 items-center justify-between gap-4 border-b border-white/[0.07] pr-3 pl-4">
            <p className={monoLabel}>{t("pt.chapter")}</p>
            {all ? null : (
              <button
                type="button"
                onClick={() => onChange([])}
                className={`${linkBtn} px-1 text-[13px]`}
              >
                {t("launch.clear")}
              </button>
            )}
          </div>
          <ul className="scroll-dark grid min-h-0 gap-0.5 overflow-y-auto p-2 sm:grid-cols-2">
            <li className="sm:col-span-2">{row("all")}</li>
            {TOPICS.map((topic) => (
              <li key={topic}>{row(topic)}</li>
            ))}
          </ul>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
