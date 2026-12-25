import { useState } from "react";
import { Check, X } from "lucide-react";

import { MathInline } from "@/components/problems/MathText";
import { useI18n } from "@/lib/i18n";

const mono = "font-[family-name:var(--font-mono)]";
const LETTERS = ["A", "B", "C", "D", "E"];

type RowState = "idle" | "picked" | "correct" | "wrong";

/**
 * The a)–d) options of a grilă as answer rows (DESIGN.md, Answer rows): a
 * hairline row with a mono letter key, and a thin rule on the left as the only
 * state signal. With a known answer key, each click says right or wrong at once
 * (wrong picks stay marked, so the student can try again); without one, the
 * pick is only marked. Revealing the final answer lights the right row.
 */
export function ChoiceList({
  choices,
  correct,
  revealed,
  onCorrect,
  lang,
}: {
  choices: string[];
  /** Language of the option texts, when it may differ from the page's. */
  lang?: string;
  /** Index 0–4 (USAAAO has an e) of the right option, or null when the answer isn't one letter. */
  correct: number | null;
  /** The final answer has been revealed: show the right row. */
  revealed: boolean;
  onCorrect?: () => void;
}) {
  const { t } = useI18n();
  const [wrong, setWrong] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const solved = correct !== null && picked === correct;

  function pick(i: number) {
    if (solved) return;
    setPicked(i);
    if (correct === null) return;
    if (i === correct) onCorrect?.();
    else setWrong((w) => (w.includes(i) ? w : [...w, i]));
  }

  const stateOf = (i: number): RowState => {
    if (correct !== null && i === correct && (solved || revealed)) return "correct";
    if (wrong.includes(i)) return "wrong";
    if (picked === i && correct === null) return "picked";
    return "idle";
  };

  const status =
    picked === null
      ? null
      : correct === null
        ? t("pb.choice.noKey")
        : solved
          ? t("pb.check.correct")
          : t("pb.choice.wrong");

  return (
    <div>
      <ol className="border-t border-white/[0.06]">
        {choices.map((choice, i) => {
          const state = stateOf(i);
          const locked = solved && state !== "correct" && state !== "wrong";
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-pressed={picked === i}
                aria-disabled={solved || undefined}
                className={`group/choice relative flex min-h-11 w-full items-center gap-4 border-b border-white/[0.06] py-3 pr-3 pl-5 text-left text-[15px] leading-relaxed transition duration-300 before:absolute before:top-2 before:bottom-2 before:left-0 before:w-px before:transition-colors focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none focus-visible:ring-inset ${
                  state === "correct"
                    ? "bg-[#86efac]/[0.05] text-foreground before:w-0.5 before:bg-[#86efac]/70"
                    : state === "wrong"
                      ? "bg-red-400/[0.05] text-red-100/90 before:w-0.5 before:bg-red-300/70"
                      : state === "picked"
                        ? "bg-amber-100/[0.04] text-amber-50 before:bg-amber-100/70"
                        : `text-foreground/85 before:bg-transparent ${
                            solved ? "cursor-default" : "hover:bg-white/[0.025] hover:before:bg-baby-blue/50"
                          }`
                } ${locked ? "opacity-55" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex size-7 shrink-0 items-center justify-center rounded-md border ${mono} text-[12px] tabular-nums transition-colors ${
                    state === "correct"
                      ? "border-[#86efac]/50 text-[#86efac]"
                      : state === "wrong"
                        ? "border-red-300/45 text-red-300"
                        : state === "picked"
                          ? "border-amber-100/45 text-amber-50"
                          : `border-white/[0.12] text-muted-foreground ${
                              solved ? "" : "group-hover/choice:border-baby-blue/45 group-hover/choice:text-baby-blue"
                            }`
                  }`}
                >
                  {LETTERS[i]}
                </span>
                <span className="sr-only">{t("pb.choice.option", { letter: LETTERS[i] })}: </span>
                <MathInline lang={lang} text={choice} className="min-w-0 flex-1 [overflow-wrap:anywhere]" />
                {state === "correct" ? (
                  <>
                    <Check size={16} strokeWidth={2.5} aria-hidden="true" className="shrink-0 text-[#86efac]" />
                    <span className="sr-only">({t("pb.choice.isCorrect")})</span>
                  </>
                ) : state === "wrong" ? (
                  <>
                    <X size={16} strokeWidth={2.5} aria-hidden="true" className="shrink-0 text-red-300" />
                    <span className="sr-only">({t("pb.choice.isWrong")})</span>
                  </>
                ) : null}
              </button>
            </li>
          );
        })}
      </ol>
      <p
        aria-live="polite"
        className={`mt-3 min-h-5 text-sm ${
          solved ? "text-[#86efac]" : picked !== null && correct !== null ? "text-red-200/90" : "text-muted-foreground/70"
        }`}
      >
        {status ?? (correct !== null ? t("pb.choice.prompt") : "")}
      </p>
    </div>
  );
}
