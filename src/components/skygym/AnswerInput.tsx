import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

import { puzzlePrimary } from "@/components/daily/PuzzleControls";
import { mono, WRONG } from "@/components/quiz/styles";
import { useGymText } from "@/components/skygym/text";
import type { SkyGymMode } from "@/data/skyGymTiers";

/**
 * Typed answer with suggestions: the same combobox as Constellio's. It
 * searches the whole catalogue, so the list says nothing about the target.
 */
export function AnswerInput({
  mode,
  onAnswer,
}: {
  mode: SkyGymMode;
  onAnswer: (id: string) => void;
}) {
  const { t, tm, lang, catalog } = useGymText(mode);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();

  // Ready to type at each question, except on touch, where the keyboard would
  // cover the sky before the player has looked at it.
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, []);

  const options = catalog.suggest(text);
  const shown = open && options.length > 0;
  const activeId = shown && active >= 0 ? options[active] : undefined;

  useEffect(() => {
    if (activeId) {
      listRef.current
        ?.querySelector(`[data-id="${activeId}"]`)
        ?.scrollIntoView({ block: "nearest" });
    }
  }, [activeId]);

  function submit() {
    if (!text.trim()) return;
    const hit = catalog.resolve(text);
    if (hit) onAnswer(hit);
    else setError(true);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!options.length) return;
      e.preventDefault();
      setOpen(true);
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => {
        if (!shown || i < 0) return step === 1 ? 0 : options.length - 1;
        return (i + step + options.length) % options.length;
      });
    } else if (e.key === "Enter" && activeId) {
      e.preventDefault();
      onAnswer(activeId);
    } else if (e.key === "Escape" && shown) {
      e.preventDefault();
      setOpen(false);
      setActive(-1);
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className="relative flex items-end gap-3">
        <div className="relative min-w-0 flex-1">
          <label htmlFor={`${id}-input`} className="sr-only">
            {tm("input")}
          </label>
          <input
            ref={inputRef}
            id={`${id}-input`}
            role="combobox"
            aria-expanded={shown}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={activeId ? `${id}-${activeId}` : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            aria-invalid={error || undefined}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError(false);
              setOpen(true);
              setActive(-1);
            }}
            onKeyDown={onKeyDown}
            onFocus={() => setOpen(true)}
            onBlur={() => {
              setOpen(false);
              setActive(-1);
            }}
            placeholder={tm("placeholder")}
            autoComplete="off"
            spellCheck={false}
            className="min-h-12 w-full border-0 border-b border-white/[0.14] bg-transparent px-0 py-2.5 text-base text-foreground transition placeholder:text-muted-foreground/70 focus:border-baby-blue/70 focus:ring-0 focus:outline-none"
          />
          {/* Opens over the sky when the field sits below it, downwards beside it. */}
          <ul
            ref={listRef}
            id={`${id}-list`}
            role="listbox"
            aria-label={t("gym.suggestions")}
            hidden={!shown}
            className="scroll-dark absolute inset-x-0 z-20 max-h-64 overflow-auto rounded-xl border border-white/[0.1] bg-popover/95 py-1 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] backdrop-blur-xl max-lg:bottom-full max-lg:mb-2 lg:top-full lg:mt-2"
          >
            {options.map((option, i) => (
              <li
                key={option}
                id={`${id}-${option}`}
                data-id={option}
                role="option"
                aria-selected={i === active}
                // Keeps focus in the field, so its blur doesn't close the list first.
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onAnswer(option)}
                onMouseEnter={() => setActive(i)}
                className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 py-2 text-sm transition-colors lg:min-h-0 ${
                  i === active ? "bg-baby-blue/[0.07] text-foreground" : "text-foreground/85"
                }`}
              >
                <span className="shrink-0">{catalog.label(option)}</span>
                <span className="min-w-0 truncate text-xs text-muted-foreground">
                  {catalog.commonName(option, lang)}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <button type="submit" disabled={!text.trim()} className={puzzlePrimary}>
          {t("gym.submit")}
        </button>
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className={`mt-2 text-[13px] ${WRONG}`}>
          {tm("noMatch")}
        </p>
      ) : (
        <p
          aria-hidden="true"
          className={`mt-2 hidden ${mono} text-[10.5px] text-muted-foreground/70 lg:block`}
        >
          {t("gym.keys.text")}
        </p>
      )}
    </form>
  );
}
