import { ClientOnly } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, LocateFixed, Minus, Plus, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ConstellioGlobe, type SkyMark } from "@/components/constellio/Globe";
import {
  btnPrimary,
  choiceKey,
  choiceRow,
  focusRing,
  mono,
  monoLabel,
  RIGHT,
  textBtn,
  WRONG,
  type ChoiceState,
} from "@/components/quiz/styles";
import { AnswerInput } from "@/components/skygym/AnswerInput";
import type { GymSettings } from "@/components/skygym/Setup";
import { SkyButton } from "@/components/skygym/SkyButton";
import { useGymText } from "@/components/skygym/text";
import type { FinishedRound } from "@/components/skygym/Trainer";
import { Starfield } from "@/components/Starfield";
import type { SkyGymMode } from "@/data/skyGymTiers";
import { countdownSeconds } from "@/lib/launcher";
import { formatClock, outcomeOf, type Question, type Reply } from "@/lib/skyGym";
import { itemSeparation } from "@/lib/skyGymCatalog";
import { CLOSEST, closeUp, WIDE } from "@/lib/skyGymReview";

const noop = () => {};

const GOLD = "#ffc547";
const NEARBY = "#a9d6f0";

/**
 * One round on the globe. Before the answer the sky shows only the marker and
 * either every constellation's lines or none: never the target's alone, and no
 * names. The target's figure lights up once the question is answered.
 */
export function Round({
  mode,
  questions,
  settings,
  onDone,
  onQuit,
}: {
  mode: SkyGymMode;
  questions: Question[];
  settings: GymSettings;
  onDone: (result: FinishedRound) => void;
  onQuit: () => void;
}) {
  const { t, tm, catalog, details, degrees } = useGymText(mode);
  const n = questions.length;
  const [replies, setReplies] = useState<Reply[]>([]);
  const [index, setIndex] = useState(0);
  const question = questions[index];
  const reply: Reply | undefined = replies[index];
  const answered = reply !== undefined;
  const score = replies.filter((r, i) => r.given === questions[i].target).length;

  // The clock counts only while a question is open, so reading an answer is free.
  const [spent, setSpent] = useState(0);
  const [openedAt, setOpenedAt] = useState(() => Date.now());
  const [now, setNow] = useState(openedAt);
  const elapsed = (spent + (answered ? 0 : Math.max(0, now - openedAt))) / 1000;
  const limit = countdownSeconds(settings.minutes);
  const remaining = limit === null ? null : Math.max(0, limit - elapsed);
  const timing = limit !== null && !answered;
  useEffect(() => {
    if (!timing) return;
    const id = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(id);
  }, [timing]);

  const finish = useRef(onDone);
  finish.current = onDone;
  const ended = useRef(false);
  const timeUp = remaining === 0 && !answered;
  useEffect(() => {
    if (!timeUp || ended.current) return;
    ended.current = true;
    finish.current({ replies, seconds: limit ?? 0, timedOut: true });
  }, [timeUp, replies, limit]);

  const answer = useCallback(
    (given: string | null) => {
      if (answered || ended.current) return;
      setSpent((s) => s + (Date.now() - openedAt));
      setReplies((rs) => [...rs, { given }]);
    },
    [answered, openedAt],
  );

  // The close-up on crowded fields. Each question starts from the wide view again.
  const [closeIn, setCloseIn] = useState(false);
  const [zoomTo, setZoomTo] = useState({ distance: WIDE, id: 0 });
  const glideTo = useCallback((close: boolean, distance: number) => {
    setCloseIn(close);
    setZoomTo((z) => ({ distance, id: z.id + 1 }));
  }, []);

  const next = useCallback(() => {
    if (!answered) return;
    if (index === n - 1) {
      if (ended.current) return;
      ended.current = true;
      finish.current({ replies, seconds: elapsed, timedOut: false });
      return;
    }
    const at = Date.now();
    setOpenedAt(at);
    setNow(at);
    setIndex(index + 1);
    if (closeIn) glideTo(false, WIDE);
  }, [answered, index, n, replies, elapsed, closeIn, glideTo]);

  // Keys 1–4 pick a choice; Enter goes on, wherever the focus is.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.repeat || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target instanceof HTMLElement ? e.target : null;
      if (el?.closest("input, textarea, [role='dialog']")) return;
      if (e.key === "Enter") {
        if (!el?.closest("button, a")) next();
        return;
      }
      const choice = question.choices?.[Number(e.key) - 1];
      if (choice) answer(choice);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answer, next, question]);

  const nextRef = useRef<HTMLButtonElement>(null);
  const questionRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (answered) nextRef.current?.focus({ preventScroll: true });
    else if (question.choices) questionRef.current?.focus({ preventScroll: true });
  }, [answered, question]);

  // ---- The sky -------------------------------------------------------------
  const [zoomStep, setZoomStep] = useState({ by: 0, id: 0 });
  const [recentred, setRecentred] = useState(0);
  const zoom = (by: number) => setZoomStep((z) => ({ by, id: z.id + 1 }));
  const position = catalog.position(question.target);
  const figures = useMemo(() => catalog.figures(question.target), [catalog, question]);
  const nearby = useMemo(() => catalog.nearby(question.target), [catalog, question]);
  // Messier objects only: the target's exact point once it matters (close
  // company, or the answer is in) and a plus on each neighbour. No names until
  // the question is answered.
  const marks = useMemo<SkyMark[]>(() => {
    if (mode !== "messiers" || (!answered && !nearby.length)) return [];
    const mark = (id: string, kind: SkyMark["kind"], color: string): SkyMark => ({
      ...catalog.position(id),
      kind,
      color,
      label: answered ? catalog.label(id) : undefined,
    });
    return [
      mark(question.target, "dot", GOLD),
      ...nearby.map((item) => mark(item.id, "plus", NEARBY)),
    ];
  }, [mode, answered, nearby, catalog, question]);

  const outcome = answered ? outcomeOf(question, reply) : null;
  const low = remaining !== null && remaining < 15;
  const progress = (index + (answered ? 1 : 0)) / n;

  return (
    <main className="relative min-h-[calc(100svh-4rem)] overflow-x-clip bg-background px-4 pb-24 md:px-8">
      <Starfield />
      <div className="relative mx-auto w-full max-w-6xl">
        <header className="pt-2 md:pt-3">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                if (replies.length === 0 || window.confirm(t("gym.quitConfirm"))) onQuit();
              }}
              className={textBtn}
            >
              <ArrowLeft size={13} aria-hidden="true" />
              <span className="max-sm:sr-only">{t("gym.quit")}</span>
            </button>
            <dl className={`flex items-baseline gap-4 ${mono} text-sm tabular-nums sm:gap-6`}>
              <div>
                <dt className="sr-only">{t("pt.questionOf", { i: index + 1, n })}</dt>
                <dd aria-hidden="true">
                  {index + 1} <span className="text-muted-foreground">/ {n}</span>
                </dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className={monoLabel}>{t("gym.score")}</dt>
                <dd className={RIGHT}>{score}</dd>
              </div>
              {remaining !== null ? (
                <div className="flex items-baseline gap-2">
                  <dt className={`${monoLabel} max-sm:sr-only`}>
                    {t(answered ? "gym.paused" : "pt.timeLeft")}
                  </dt>
                  <dd
                    role="timer"
                    aria-live="off"
                    className={`min-w-[5ch] text-right text-lg ${
                      answered ? "text-muted-foreground" : low ? WRONG : "text-baby-blue"
                    }`}
                  >
                    {formatClock(remaining, true)}
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
          <div aria-hidden="true" className="mt-2 h-px w-full bg-white/[0.08]">
            <div
              className="h-px bg-baby-blue/70 transition-[width] duration-500 ease-out motion-reduce:transition-none"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </header>

        <div className="mt-3 grid gap-x-8 gap-y-3 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center">
          <div
            role="group"
            aria-label={t("gym.globe")}
            className="relative h-[42svh] min-h-64 overflow-hidden rounded-2xl border border-white/[0.08] lg:h-[calc(100svh-11.5rem)] lg:min-h-[28rem]"
          >
            <ClientOnly
              fallback={
                <p className={`absolute inset-0 grid place-items-center ${monoLabel}`}>
                  {t("game.loading")}
                </p>
              }
            >
              <ConstellioGlobe
                start=""
                target=""
                chain={[]}
                hovered={null}
                onPick={noop}
                onHover={noop}
                distance={WIDE}
                minDistance={CLOSEST}
                zoomTo={zoomTo}
                zoomStep={zoomStep}
                focus={{ ...position, id: `${index}:${recentred}` }}
                showLines={settings.lines}
                reticle={
                  answered ? null : { ...position, size: mode === "constellations" ? 0.42 : 0.3 }
                }
                won={answered}
                greenPath={answered ? figures : undefined}
                marks={marks}
              />
            </ClientOnly>
            <div className="absolute right-2 bottom-2 flex flex-col gap-1.5 lg:right-3 lg:bottom-3">
              <SkyButton label={t("gym.zoomIn")} onClick={() => zoom(-2.5)}>
                <Plus size={15} aria-hidden="true" />
              </SkyButton>
              <SkyButton label={t("gym.zoomOut")} onClick={() => zoom(2.5)}>
                <Minus size={15} aria-hidden="true" />
              </SkyButton>
              <SkyButton label={t("gym.recenter")} onClick={() => setRecentred((r) => r + 1)}>
                <LocateFixed size={15} aria-hidden="true" />
              </SkyButton>
            </div>
          </div>

          <section aria-labelledby="gym-question" className="min-w-0 lg:min-h-[26rem]">
            <h1
              id="gym-question"
              ref={questionRef}
              tabIndex={-1}
              className="text-lg font-semibold tracking-[-0.02em] text-foreground outline-none lg:text-xl"
            >
              {tm("question")}
            </h1>
            {nearby.length ? (
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                <Plus
                  size={13}
                  strokeWidth={2.5}
                  aria-hidden="true"
                  className="mr-1 inline-block align-[-0.15em]"
                  color={NEARBY}
                />
                <span className="sr-only">+ </span>
                {t("gym.near")}{" "}
                <button
                  type="button"
                  onClick={() => {
                    glideTo(!closeIn, closeIn ? WIDE : closeUp(nearby[0].degrees));
                    setRecentred((r) => r + 1);
                  }}
                  className={`rounded-sm py-1 text-baby-blue/85 underline-offset-4 transition hover:text-foreground hover:underline ${focusRing}`}
                >
                  {t(closeIn ? "gym.near.out" : "gym.near.in")}
                </button>
              </p>
            ) : null}

            {question.choices ? (
              <ul className="mt-2 grid grid-cols-2 gap-x-3 lg:mt-4 lg:grid-cols-1">
                {question.choices.map((id, i) => {
                  const state: ChoiceState = !answered
                    ? "idle"
                    : id === question.target
                      ? "answer"
                      : id === reply.given
                        ? "wrong"
                        : "idle";
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        disabled={answered}
                        onClick={() => answer(id)}
                        className={`${choiceRow(state, !answered)} h-full max-lg:gap-2.5 max-lg:py-2 max-lg:pr-1 max-lg:pl-2.5 max-lg:text-sm max-lg:leading-snug disabled:cursor-default`}
                      >
                        <span aria-hidden="true" className={choiceKey(state, !answered)}>
                          {i + 1}
                        </span>
                        <span className="min-w-0 flex-1">{catalog.label(id)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : !answered ? (
              <div className="mt-2 lg:mt-4">
                <AnswerInput key={index} mode={mode} onAnswer={answer} />
              </div>
            ) : null}

            {!answered ? (
              <div className="mt-1 flex items-center justify-between gap-4 lg:mt-3">
                <button type="button" onClick={() => answer(null)} className={textBtn}>
                  {t("gym.skip")}
                </button>
                {question.choices ? (
                  <p
                    aria-hidden="true"
                    className={`hidden ${mono} text-[10.5px] text-muted-foreground/70 lg:block`}
                  >
                    {t("gym.keys.choices")}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div aria-live="polite">
              {outcome ? (
                <div className="mt-3 flex items-end justify-between gap-4 animate-in fade-in-0 duration-300 motion-reduce:animate-none lg:mt-5 lg:flex-col lg:items-start lg:gap-5">
                  <div className="min-w-0">
                    <p
                      className={`flex items-center gap-1.5 text-sm font-semibold ${
                        outcome === "correct"
                          ? RIGHT
                          : outcome === "wrong"
                            ? WRONG
                            : "text-muted-foreground"
                      }`}
                    >
                      {outcome === "correct" ? (
                        <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                      ) : outcome === "wrong" ? (
                        <X size={15} strokeWidth={2.5} aria-hidden="true" />
                      ) : (
                        <Minus size={15} aria-hidden="true" />
                      )}
                      {t(
                        outcome === "correct"
                          ? "pt.correct"
                          : outcome === "wrong"
                            ? "pt.wrong"
                            : "gym.skipped",
                      )}
                    </p>
                    <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-foreground lg:text-3xl">
                      {catalog.label(question.target)}
                    </p>
                    {details(question.target).length ? (
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {details(question.target).join(" · ")}
                      </p>
                    ) : null}
                    {outcome === "wrong" && reply?.given ? (
                      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                        {mode === "messiers"
                          ? t("gym.away", {
                              name: catalog.label(reply.given),
                              d: degrees(itemSeparation(catalog, question.target, reply.given)),
                            })
                          : t("gym.youSaid", { name: catalog.label(reply.given) })}
                      </p>
                    ) : null}
                  </div>
                  <button
                    ref={nextRef}
                    type="button"
                    onClick={next}
                    // A held Enter must not run through the answers.
                    onKeyDown={(e) => {
                      if (e.repeat) e.preventDefault();
                    }}
                    className={`${btnPrimary} shrink-0`}
                  >
                    {t(index === n - 1 ? "gym.finish" : "gym.next")}
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              ) : null}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
