import type { ReactNode } from "react";
import { Check, Minus, X } from "lucide-react";

import { contestLanguage } from "@/lib/quizPractice";
import { MathText } from "@/components/problems/MathText";
import { ContestBadge } from "@/components/problems/ContestBadge";
import { DifficultyStars } from "@/components/problems/Stars";
import { useI18n } from "@/lib/i18n";
import { choiceKey, choiceRow, mono, monoLabel, type ChoiceState } from "./styles";

/**
 * Shared look for the quiz screens: open, hairline-divided layouts on the sky,
 * the same answer rows as the problem page, and mono instrument readouts.
 */

const LETTERS = ["a", "b", "c", "d", "e", "f"];

/**
 * One multiple-choice option, as on the problem page: letter key, the option
 * (math rendered), and a green tick or coral cross once graded. A row is a
 * button while it can be picked and a list row in the review.
 */
export function AnswerRow({
  index,
  text,
  state,
  interactive,
  onClick,
  pressed,
  disabled,
  note,
}: {
  index: number;
  text: string;
  state: ChoiceState;
  interactive: boolean;
  onClick?: () => void;
  pressed?: boolean;
  disabled?: boolean;
  /** Small mono tag at the end of the row (e.g. "your answer"). */
  note?: ReactNode;
}) {
  const { t } = useI18n();
  const body = (
    <>
      <span aria-hidden="true" className={choiceKey(state, interactive && !disabled)}>
        {LETTERS[index]}
      </span>
      <MathText text={text} className="min-w-0 flex-1 [&_p]:my-0" />
      {note ? (
        <span
          className={`shrink-0 ${mono} text-[10px] tracking-[0.16em] text-muted-foreground uppercase`}
        >
          {note}
        </span>
      ) : null}
      {state === "answer" ? (
        <Check size={16} strokeWidth={2.5} aria-hidden="true" className="shrink-0 text-[#86efac]" />
      ) : state === "wrong" ? (
        <X size={16} strokeWidth={2.5} aria-hidden="true" className="shrink-0 text-[#fca5a5]" />
      ) : null}
      {/* Fill and rule alone don't reach a screen reader. */}
      {state === "answer" ? (
        <span className="sr-only">({t("rated.sr.correct")})</span>
      ) : state === "wrong" ? (
        <span className="sr-only">({t("rated.sr.yours")})</span>
      ) : null}
    </>
  );
  if (!interactive) {
    return <li className={`${choiceRow(state, false)} py-2.5`}>{body}</li>;
  }
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={pressed}
        disabled={disabled}
        className={`${choiceRow(state, !disabled)} disabled:cursor-default`}
      >
        {body}
      </button>
    </li>
  );
}

/**
 * Review header: the question number and its status circle side by side, one
 * line tall (h-6), so the pair sits on the first line of the question title.
 */
export function QuestionStatus({
  number,
  status,
  label,
}: {
  number: number;
  status: "correct" | "wrong" | "unanswered";
  label: string;
}) {
  return (
    <div className="flex h-6 shrink-0 items-center gap-3">
      <span className={`${mono} text-xs leading-none text-muted-foreground/60 tabular-nums`}>
        {String(number).padStart(2, "0")}
      </span>
      <span
        role="img"
        aria-label={label}
        className={`inline-flex size-6 shrink-0 items-center justify-center rounded-full border leading-none ${
          status === "correct"
            ? "border-[#86efac]/45 bg-[#86efac]/[0.08] text-[#86efac]"
            : status === "wrong"
              ? "border-[#fca5a5]/45 bg-[#f87171]/[0.07] text-[#fca5a5]"
              : "border-white/[0.12] text-muted-foreground"
        }`}
      >
        {status === "correct" ? (
          <Check size={13} strokeWidth={2.5} aria-hidden="true" className="block" />
        ) : status === "wrong" ? (
          <X size={13} strokeWidth={2.5} aria-hidden="true" className="block" />
        ) : (
          <Minus size={13} aria-hidden="true" className="block" />
        )}
      </span>
    </div>
  );
}

/** Small EN / RO tag: which language a question is written in. */
export function LanguageTag({ lang }: { lang: "en" | "ro" }) {
  return (
    <span
      title={lang === "en" ? "Question in English" : "Întrebare în română"}
      className={`${mono} rounded border border-white/[0.14] px-1.5 py-0.5 text-[10px] leading-none tracking-[0.12em] text-muted-foreground uppercase`}
    >
      {lang}
    </span>
  );
}

/** Contest badge, round and difficulty above a question. */
export function QuestionMeta({
  contest,
  year,
  round,
  difficulty,
  lang,
}: {
  contest: string;
  year: number;
  round?: string | null;
  difficulty: number;
  /** Language the question is shown in; defaults to its contest's. */
  lang?: "en" | "ro";
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <ContestBadge contest={contest} year={year || undefined} />
      <LanguageTag lang={lang ?? contestLanguage(contest)} />
      {round ? (
        <>
          <span aria-hidden="true" className="h-3.5 w-px bg-white/[0.12]" />
          <span className={`${mono} text-[10.5px] tracking-[0.14em] text-muted-foreground uppercase`}>
            {round}
          </span>
        </>
      ) : null}
      <span aria-hidden="true" className="h-3.5 w-px bg-white/[0.12]" />
      <DifficultyStars value={difficulty} size={12} />
    </div>
  );
}

/** A label above a large mono readout. */
export function Readout({
  label,
  value,
  sub,
  tone = "default",
  size = "md",
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  tone?: "default" | "blue" | "gold" | "green";
  size?: "md" | "lg";
}) {
  const color =
    tone === "blue"
      ? "text-baby-blue"
      : tone === "gold"
        ? "text-[#ffc547]"
        : tone === "green"
          ? "text-[#86efac]"
          : "text-foreground";
  return (
    <div className="min-w-0">
      <p className={monoLabel}>{label}</p>
      <p
        className={`mt-2 ${mono} font-medium tracking-tight tabular-nums ${color} ${
          size === "lg" ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl"
        }`}
      >
        {value}
      </p>
      {sub ? <p className={`mt-1.5 ${mono} text-[11px] text-muted-foreground tabular-nums`}>{sub}</p> : null}
    </div>
  );
}

/**
 * A thin ring, like a setting circle on a telescope mount: the arc is the
 * share of right answers. Decorative; the numbers beside it say the same.
 */
export function ScoreRing({ value, total }: { value: number; total: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const share = total ? value / total : 0;
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className="size-28 shrink-0 -rotate-90 md:size-32">
      <circle cx={60} cy={60} r={r} fill="none" stroke="white" strokeOpacity={0.08} strokeWidth={2} />
      {/* Tick marks every tenth, like a graduated scale */}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * 2 * Math.PI;
        return (
          <line
            key={i}
            x1={60 + Math.cos(a) * 57}
            y1={60 + Math.sin(a) * 57}
            x2={60 + Math.cos(a) * 60}
            y2={60 + Math.sin(a) * 60}
            stroke="white"
            strokeOpacity={0.18}
            strokeWidth={1}
          />
        );
      })}
      <circle
        cx={60}
        cy={60}
        r={r}
        fill="none"
        stroke="#86efac"
        strokeOpacity={0.8}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray={`${c * share} ${c}`}
        className="transition-[stroke-dasharray] duration-700 ease-out motion-reduce:transition-none"
      />
    </svg>
  );
}

/** A small orbit marker, used before section headings. */
export function OrbitMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-5 shrink-0 ${className}`}>
      <circle cx={12} cy={12} r={9.5} fill="none" stroke="white" strokeOpacity={0.15} />
      <circle cx={12} cy={12} r={1.6} fill="oklch(0.82 0.155 76)" />
      <circle cx={18.7} cy={5.3} r={1.3} fill="oklch(0.86 0.07 227)" />
    </svg>
  );
}

/** Renders text with `.env…` and env-var names as inline code. */
export function WithCode({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\.env(?:\.local)?|QUIZ_SIGNING_SECRET)/).map((part, i) =>
        i % 2 ? (
          <code
            key={i}
            className="rounded bg-white/[0.05] px-1 font-[family-name:var(--font-mono)] text-[0.85em]"
          >
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}
