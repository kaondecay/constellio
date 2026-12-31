import { useId, useState } from "react";

import { CustomNumber, Panel, PanelNote, Segmented } from "@/components/launcher/controls";
import { useI18n } from "@/lib/i18n";
import { isValidMinutes, MAX_PRACTICE_MINUTES, PRACTICE_TIMERS } from "@/lib/quizPractice";

/** The timer as chosen on a launcher: a preset, or a typed number of minutes. 0 = untimed. */
export function useTimerField(minutes: number, onMinutes: (minutes: number) => void) {
  const isPreset = (PRACTICE_TIMERS as readonly number[]).includes(minutes);
  const [custom, setCustom] = useState(!isPreset);
  // Kept as text so the field can be empty while typing.
  const [text, setText] = useState(isPreset ? "20" : String(minutes));
  const typed = Number(text);
  const valid = isValidMinutes(typed) && typed >= 1;
  return {
    minutes,
    onMinutes,
    custom,
    setCustom,
    text,
    setText,
    valid,
    /** A typed time that can't be used: nothing should start with it. */
    invalid: custom && !valid,
  };
}

/** The Timer section, the same on the Practice Test and Sky Gym. */
export function TimerPanel({
  field,
  pace,
  order,
}: {
  field: ReturnType<typeof useTimerField>;
  /** What the timer means per question, if anything. */
  pace: string | null;
  order: number;
}) {
  const { t } = useI18n();
  const note = useId();
  const { minutes, onMinutes, custom, setCustom, text, setText, valid, invalid } = field;

  return (
    <Panel
      title={t("pt.timer")}
      order={order}
      aside={
        invalid ? (
          <PanelNote id={note} tone="error">
            {t("pt.customInvalid", { max: MAX_PRACTICE_MINUTES })}
          </PanelNote>
        ) : pace ? (
          <PanelNote tone="data">{pace}</PanelNote>
        ) : null
      }
    >
      <Segmented
        label={t("pt.timer")}
        value={custom ? null : minutes}
        onChange={(m) => {
          setCustom(false);
          onMinutes(m);
        }}
        options={PRACTICE_TIMERS.map((m) => ({
          value: m as number,
          label: m === 0 ? t("pt.untimed") : t("pt.minutes", { n: m }),
        }))}
      />
      <CustomNumber
        on={custom}
        onSelect={() => {
          if (custom) return;
          setCustom(true);
          if (valid) onMinutes(Number(text));
        }}
        hint={`1–${MAX_PRACTICE_MINUTES} ${t("pt.minUnit")}`}
        text={text}
        onText={(next) => {
          setText(next);
          const m = Number(next);
          if (isValidMinutes(m) && m >= 1) onMinutes(m);
        }}
        onStep={(m) => {
          setText(String(m));
          onMinutes(m);
        }}
        valid={valid}
        max={MAX_PRACTICE_MINUTES}
        fallback={Math.max(1, minutes)}
        label={t("pt.customLabel")}
        unit={t("pt.minUnit")}
        describedBy={note}
      />
    </Panel>
  );
}
