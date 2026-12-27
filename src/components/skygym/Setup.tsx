import { Link } from "@tanstack/react-router";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { ArrowLeft, ArrowRight, ChevronDown, CircleHelp } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { PageShell } from "@/components/PageShell";
import {
  btnPrimary,
  focusRing,
  linkBtn,
  mono,
  monoLabel,
  segment,
  segmentTrack,
  textBtn,
} from "@/components/quiz/styles";
import { MixedPicker } from "@/components/skygym/MixedPicker";
import { useGymText } from "@/components/skygym/text";
import { TIER_COLOR } from "@/components/skygym/TierBadge";
import {
  SKY_GYM_DIFFICULTIES,
  SKY_GYM_TIERS,
  tierAdds,
  tierIds,
  type SkyGymDifficulty,
  type SkyGymMode,
} from "@/data/skyGymTiers";
import { clampCount } from "@/lib/quizPractice";
import { effectiveCount } from "@/lib/skyGym";
import { poolFor } from "@/lib/skyGymCatalog";

export type GymSettings = {
  tier: SkyGymDifficulty;
  /** Kept as chosen; a smaller tier only limits it while selected. */
  count: number | "all";
  timed: boolean;
  /** Length of the countdown when `timed`. */
  minutes: number;
  lines: boolean;
  /** Multiple choice; otherwise answers are typed. */
  choices: boolean;
};

export const DEFAULT_SETTINGS: GymSettings = {
  tier: 1,
  count: 10,
  timed: false,
  minutes: 3,
  lines: true,
  choices: true,
};

const COUNTS = [5, 10, 20] as const;
const MINUTES = [1, 3, 5, 10, 15] as const;

/** The setup screen, laid out like the practice test's: one ruled line per setting. */
export function Setup({
  mode,
  settings,
  onChange,
  mixed,
  onMixedChange,
  onStart,
}: {
  mode: SkyGymMode;
  settings: GymSettings;
  onChange: (s: GymSettings) => void;
  /** The objects checked for Mixed. */
  mixed: string[];
  onMixedChange: (ids: string[]) => void;
  onStart: () => void;
}) {
  const { t, tm, unit } = useGymText(mode);
  const set = (patch: Partial<GymSettings>) => onChange({ ...settings, ...patch });
  const sizeOf = (d: SkyGymDifficulty) => poolFor(mode, d, mixed).length;
  const size = sizeOf(settings.tier);
  const count = effectiveCount(settings.count, size);

  // Custom count: free typing, held to 1–size on blur and when the tier changes.
  const isPreset =
    settings.count === "all" || (COUNTS as readonly number[]).includes(settings.count);
  const [custom, setCustom] = useState(!isPreset);
  const [text, setText] = useState(String(count));
  const typed = Number(text);
  const valid = text.trim() !== "" && Number.isInteger(typed) && typed >= 1 && typed <= size;

  // Another tier, or another checkbox: the field shows the count that now applies.
  useEffect(() => setText(String(effectiveCount(settings.count, size))), [settings.count, size]);
  function commitText() {
    const n = clampCount(text, size, count);
    setText(String(n));
    set({ count: n });
  }

  const difficultyName = (d: SkyGymDifficulty) =>
    d === "mixed" ? t("gym.mixed") : t(`pb.diff.${d}`);
  const difficulties = SKY_GYM_DIFFICULTIES[mode];
  const summary: [string, string][] = [
    [t("pt.difficulty"), difficultyName(settings.tier)],
    [t("pt.timer"), settings.timed ? t("pt.minutes", { n: settings.minutes }) : t("gym.off")],
    [t("gym.lines"), t(settings.lines ? "gym.lines.on" : "gym.lines.off")],
    [t("gym.answer"), t(settings.choices ? "gym.answer.choices" : "gym.answer.text")],
  ];

  return (
    <PageShell
      lead={
        <Link to="/sky-gym" className={textBtn}>
          <ArrowLeft size={13} aria-hidden="true" /> {t("nav.gym")}
        </Link>
      }
      eyebrow={t("gym.eyebrow")}
      title={t(mode === "constellations" ? "nav.gym.constellations" : "nav.gym.messiers")}
      intro={tm("setup")}
      wide
    >
      <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1fr)_15.5rem] lg:items-start lg:gap-x-8">
        <dl className="border-t border-white/[0.08]">
          <SettingRow label={t("pt.difficulty")}>
            <div className="grid grid-cols-6 gap-1.5">
              {difficulties.map((tier) => {
                const on = settings.tier === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    aria-pressed={on}
                    onClick={() => set({ tier })}
                    className={`flex min-h-14 min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl border px-1.5 py-2 text-center text-[13px] leading-tight transition duration-200 col-span-2 sm:col-span-1 ${focusRing} ${
                      on
                        ? "border-baby-blue/40 bg-baby-blue/[0.08] text-baby-blue"
                        : "border-white/[0.08] text-muted-foreground hover:border-white/20 hover:text-foreground"
                    }`}
                  >
                    {difficultyName(tier)}
                    <span className={`${mono} text-[11px] tabular-nums opacity-70`}>
                      {sizeOf(tier)}
                    </span>
                  </button>
                );
              })}
            </div>
            <DifficultyHelp mode={mode} current={settings.tier} />
            {settings.tier === "mixed" ? (
              <MixedPicker mode={mode} picked={mixed} onChange={onMixedChange} />
            ) : null}
          </SettingRow>

          <SettingRow label={t("gym.count")}>
            <div className={`grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.6fr)] ${segmentTrack}`}>
              {COUNTS.map((n) => (
                <button
                  key={n}
                  type="button"
                  disabled={n >= size}
                  aria-pressed={!custom && count === n && n < size}
                  onClick={() => {
                    setCustom(false);
                    set({ count: n });
                  }}
                  className={`${segment(!custom && count === n && n < size)} ${mono} disabled:pointer-events-none disabled:opacity-35`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                disabled={!size}
                aria-pressed={!custom && size > 0 && count === size}
                onClick={() => {
                  setCustom(false);
                  set({ count: "all" });
                }}
                className={`${segment(!custom && size > 0 && count === size)} disabled:pointer-events-none disabled:opacity-35`}
              >
                {t("pt.all")}
              </button>
              <button
                type="button"
                disabled={!size}
                aria-pressed={custom}
                onClick={() => {
                  setCustom(true);
                  setText(String(count));
                }}
                className={`${segment(custom)} disabled:pointer-events-none disabled:opacity-35`}
              >
                {t("pt.custom")}
              </button>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-muted-foreground">
              {custom && size ? (
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={size}
                  step={1}
                  autoFocus
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    const n = Number(e.target.value);
                    if (e.target.value.trim() !== "" && Number.isInteger(n) && n >= 1 && n <= size)
                      set({ count: n });
                  }}
                  onBlur={commitText}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitText();
                  }}
                  aria-invalid={!valid}
                  aria-label={t("gym.countLabel")}
                  className={`h-10 w-16 border-0 border-b bg-transparent px-0 text-center ${mono} text-sm text-foreground tabular-nums focus:ring-0 focus:outline-none lg:h-8 ${
                    valid ? "border-white/[0.15] focus:border-baby-blue/70" : "border-amber-200/50"
                  }`}
                />
              ) : null}
              <span>
                {!size
                  ? tm("mixed.empty")
                  : custom && !valid
                    ? t("gym.countRange", { max: size, n: clampCount(text, size, count) })
                    : `${t("gym.countOf", { n: count, total: size })} ${unit(size)}`}
              </span>
            </div>
          </SettingRow>

          <SettingRow label={t("pt.timer")}>
            <div className="flex flex-wrap items-center gap-2">
              <Switch
                className="w-full sm:w-48"
                value={settings.timed}
                options={[
                  [false, t("gym.off")],
                  [true, t("gym.on")],
                ]}
                onChange={(timed) => set({ timed })}
              />
              {settings.timed ? (
                <div className={`flex-1 grid-cols-5 max-sm:basis-full ${segmentTrack}`}>
                  {MINUTES.map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={settings.minutes === m}
                      onClick={() => set({ minutes: m })}
                      className={segment(settings.minutes === m)}
                    >
                      {t("pt.minutes", { n: m })}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            {settings.timed ? <Note>{t("gym.timerNote")}</Note> : null}
          </SettingRow>

          <SettingRow label={t("gym.lines")}>
            <Switch
              value={settings.lines}
              options={[
                [true, t("gym.lines.on")],
                [false, t("gym.lines.off")],
              ]}
              onChange={(lines) => set({ lines })}
            />
            <Note>{t(settings.lines ? "gym.lines.onNote" : "gym.lines.offNote")}</Note>
          </SettingRow>

          <SettingRow label={t("gym.answer")}>
            <Switch
              value={settings.choices}
              options={[
                [true, t("gym.answer.choices")],
                [false, t("gym.answer.text")],
              ]}
              onChange={(choices) => set({ choices })}
            />
          </SettingRow>
        </dl>

        {/* The session being built: a card beside the options from lg up; below
            that, a bar that stays in reach at the bottom of the screen. */}
        <aside
          aria-label={t("gym.summary")}
          className="surface sticky bottom-3 z-20 flex items-center gap-4 p-3 pl-4 max-lg:border-white/[0.1] max-lg:bg-popover/95 max-lg:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] max-lg:backdrop-blur-xl lg:top-22 lg:flex-col lg:items-stretch lg:p-4"
        >
          <div aria-live="polite" className="min-w-0 flex-1 text-[13px]">
            <h2 className={`${monoLabel} max-lg:sr-only`}>{t("gym.summary")}</h2>
            <p className="flex items-baseline gap-x-2 lg:mt-2.5 lg:flex-wrap">
              <span className={`${mono} text-2xl text-baby-blue tabular-nums lg:text-3xl`}>
                {count}
              </span>
              <span
                className={size ? "text-muted-foreground" : "text-[13px] leading-snug text-amber-200/85"}
              >
                {size ? unit(count) : tm("mixed.empty")}
              </span>
            </p>
          </div>
          <dl className="order-last divide-y divide-white/[0.06] border-t border-white/[0.06] max-lg:hidden">
            {summary.map(([label, value]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 py-1.5 text-[12.5px]"
              >
                <dt className="shrink-0 text-muted-foreground">{label}</dt>
                <dd className="min-w-0 text-right text-foreground/85">{value}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            disabled={!size}
            onClick={onStart}
            className={`${btnPrimary} shrink-0`}
          >
            {t("gym.start")}
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </button>
        </aside>
      </div>
    </PageShell>
  );
}

function SettingRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-2 border-b border-white/[0.06] py-3 sm:grid-cols-[6.5rem_minmax(0,1fr)]">
      <dt className={`${monoLabel} sm:pt-3`}>{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{children}</p>;
}

/** A two-way choice, both options in view. */
function Switch({
  value,
  options,
  onChange,
  className = "",
}: {
  value: boolean;
  options: [boolean, string][];
  onChange: (v: boolean) => void;
  className?: string;
}) {
  return (
    <div className={`grid-cols-2 ${segmentTrack} ${className}`}>
      {options.map(([v, label]) => (
        <button
          key={String(v)}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={segment(value === v)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/**
 * "What do difficulties mean?": every tier in a popover (Escape or a click
 * outside closes it). Each tier also lists the items it adds, so the panel is
 * the full catalogue sorted by home tier.
 */
function DifficultyHelp({ mode, current }: { mode: SkyGymMode; current: SkyGymDifficulty }) {
  const { t, tm, unit } = useGymText(mode);
  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger className={`${linkBtn} mt-1 text-[13px]`}>
        <CircleHelp size={14} aria-hidden="true" />
        {t("gym.help.open")}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={6}
          collisionPadding={16}
          aria-label={t("gym.help.open")}
          className="scroll-dark z-50 max-h-[var(--radix-popover-content-available-height)] w-[min(40rem,calc(100vw-2rem))] overflow-y-auto rounded-xl border border-white/[0.1] bg-popover/95 px-4 py-3 text-foreground shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] backdrop-blur-xl outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-150 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-1 data-[state=open]:duration-200 motion-reduce:animate-none"
        >
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            {t("gym.help.cumulative")} {tm("help.note")}
            {" "}
            {tm("help.lists")}
          </p>
          <dl className="mt-2 divide-y divide-white/[0.06] border-t border-white/[0.06]">
            <div className="py-2 text-[13px] leading-relaxed">
              <dt
                className={`font-semibold ${current === "mixed" ? "text-baby-blue" : "text-foreground"}`}
              >
                {t("gym.mixed")}
              </dt>
              <dd className="mt-0.5 text-muted-foreground">{tm("mixed.help")}</dd>
            </div>
            {SKY_GYM_TIERS.map((tier) => {
              const n = tierIds(mode, tier).length;
              return (
                <div key={tier} className="py-2 text-[13px] leading-relaxed">
                  <dt className="flex items-baseline justify-between gap-4">
                    <span
                      className={`font-semibold ${tier === current ? "text-baby-blue" : "text-foreground"}`}
                    >
                      {t(`pb.diff.${tier}`)}
                    </span>
                    <span className={`${mono} text-[11px] text-muted-foreground tabular-nums`}>
                      {n} {unit(n)}
                    </span>
                  </dt>
                  <dd className="mt-0.5 text-muted-foreground">
                    {tm(`help.${tier}`)}
                    <TierList mode={mode} items={tierAdds(mode, tier)} total={n} />
                  </dd>
                </div>
              );
            })}
          </dl>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

/** The items a tier introduces, as a list that can be folded away. */
function TierList({ mode, items, total }: { mode: SkyGymMode; items: string[]; total: number }) {
  const { t, catalog, shortName } = useGymText(mode);
  return (
    <details open className="group/list mt-1">
      <summary
        className={`inline-flex min-h-9 cursor-pointer list-none items-center gap-1 rounded-sm text-[12.5px] text-baby-blue/85 transition hover:text-foreground lg:min-h-7 [&::-webkit-details-marker]:hidden ${focusRing}`}
      >
        <ChevronDown
          size={13}
          aria-hidden="true"
          className="-rotate-90 transition-transform group-open/list:rotate-0 motion-reduce:transition-none"
        />
        {t("gym.help.adds", { n: items.length, total })}
      </summary>
      <ul className="mb-1 grid grid-cols-2 gap-x-4 gap-y-1 text-[12.5px] leading-snug sm:grid-cols-3">
        {items.map((id) => (
          <li key={id} className="flex min-w-0 gap-2">
            <span className={`w-8 shrink-0 ${mono} text-foreground/90 tabular-nums`}>{id}</span>
            <span className="min-w-0">
              {mode === "messiers" ? shortName(id) : catalog.label(id)}
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}
