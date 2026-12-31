import { Link } from "@tanstack/react-router";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { ArrowLeft, ChevronDown, CircleHelp, ListChecks } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Briefing, Launcher, type Tag } from "@/components/launcher/Briefing";
import {
  ChoiceCards,
  CustomNumber,
  Pair,
  Panel,
  PanelNote,
  PoolTile,
  Segmented,
  ShareRule,
  useSlide,
} from "@/components/launcher/controls";
import { AnswerGlyph, LinesGlyph } from "@/components/launcher/glyphs";
import { TimerPanel, useTimerField } from "@/components/launcher/Timer";
import { PageShell } from "@/components/PageShell";
import { focusRing, linkBtn, mono, textBtn } from "@/components/quiz/styles";
import { MixedPicker } from "@/components/skygym/MixedPicker";
import { SessionPreview } from "@/components/skygym/SessionPreview";
import { useGymText } from "@/components/skygym/text";
import {
  SKY_GYM_DIFFICULTIES,
  SKY_GYM_TIERS,
  tierAdds,
  tierIds,
  type SkyGymDifficulty,
  type SkyGymMode,
  type SkyGymTier,
} from "@/data/skyGymTiers";
import { formatPace, secondsEach, share } from "@/lib/launcher";
import { clampCount, MAX_PRACTICE_MINUTES } from "@/lib/quizPractice";
import { effectiveCount } from "@/lib/skyGym";
import { poolFor } from "@/lib/skyGymCatalog";

export type GymSettings = {
  tier: SkyGymDifficulty;
  /** Kept as chosen; a smaller tier only limits it while selected. */
  count: number | "all";
  /** Length of the countdown; 0 = untimed. */
  minutes: number;
  lines: boolean;
  /** Multiple choice; otherwise answers are typed. */
  choices: boolean;
};

export const DEFAULT_SETTINGS: GymSettings = {
  tier: 1,
  count: 10,
  minutes: 0,
  lines: true,
  choices: true,
};

const COUNTS = [5, 10, 20] as const;

/** Both trainers' setup screen, on the launcher it shares with the practice test. */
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
  const { t, tm, unit, catalog } = useGymText(mode);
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
  const countNote = useId();
  const total = catalog.all.length;
  const tiers = useRef<HTMLDivElement>(null);
  useSlide(tiers, settings.tier);

  const timer = useTimerField(settings.minutes, (minutes) => set({ minutes }));
  // An unusable custom time says nothing about the pace.
  const each = timer.invalid ? null : secondsEach(settings.minutes, count);
  const pace = each === null ? null : t("launch.pace", { t: formatPace(each) });
  const tags: Tag[] = [
    { term: t("pt.difficulty"), value: difficultyName(settings.tier) },
    {
      term: t("pt.timer"),
      value: settings.minutes === 0 ? t("pt.untimed") : t("pt.minutes", { n: settings.minutes }),
    },
    { term: t("gym.lines"), value: t(settings.lines ? "gym.lines.on" : "gym.lines.off") },
    {
      term: t("gym.answer"),
      value: t(settings.choices ? "gym.answer.choices" : "gym.answer.text"),
    },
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
      <Launcher
        briefing={
          <Briefing
            heading={t("gym.summary")}
            count={count}
            unit={unit(count)}
            pool={size}
            message={size ? null : tm("mixed.empty")}
            tags={tags}
            pace={
              timer.invalid
                ? t("pt.customInvalid", { max: MAX_PRACTICE_MINUTES })
                : (pace ?? t("launch.ownPace"))
            }
            cta={`${t("gym.start")} · ${count}`}
            disabled={!size || timer.invalid}
            onStart={onStart}
          >
            <SessionPreview
              mode={mode}
              tier={settings.tier}
              mixed={mixed}
              lines={settings.lines}
              choices={settings.choices}
            />
          </Briefing>
        }
      >
        <Panel
          title={t("pt.difficulty")}
          order={0}
          aside={<DifficultyHelp mode={mode} current={settings.tier} />}
        >
          <div ref={tiers} className="relative grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {SKY_GYM_DIFFICULTIES[mode].map((tier) => {
              const n = sizeOf(tier);
              const own = tier === "mixed";
              return (
                <PoolTile
                  key={tier}
                  thumb
                  on={settings.tier === tier}
                  onClick={() => set({ tier })}
                  name={
                    own
                      ? `${difficultyName(tier)}: ${t("launch.picked", { n, total })}`
                      : `${difficultyName(tier)}: ${n} ${unit(n)}`
                  }
                  label={difficultyName(tier)}
                  n={n}
                  // Mixed counts what the player has checked, so it starts at none.
                  figure={
                    own ? (
                      n ? (
                        <>
                          {n}
                          <span className="text-xs text-muted-foreground">/{total}</span>
                        </>
                      ) : (
                        <span className="inline-flex h-[17px] items-center gap-1.5 font-sans text-[12.5px] tracking-normal">
                          <ListChecks size={14} aria-hidden="true" />
                          {t("launch.pickOwn")}
                        </span>
                      )
                    ) : undefined
                  }
                  total={total}
                  // The part a tier takes over from the easier ones is dimmed.
                  inner={own || tier === 1 ? 0 : sizeOf((tier - 1) as SkyGymTier)}
                />
              );
            })}
          </div>
          {settings.tier === "mixed" ? (
            <MixedPicker mode={mode} picked={mixed} onChange={onMixedChange} />
          ) : null}
        </Panel>

        {/* Any height to spare goes to the second row, where the cards can fill it. */}
        <Pair className="lg:grid-rows-[auto_1fr]">
          <Panel
            title={t("gym.count")}
            order={1}
            aside={
              !size ? null : custom && !valid ? (
                <PanelNote id={countNote} tone="warn">
                  {t("gym.countRange", { max: size, n: clampCount(text, size, count) })}
                </PanelNote>
              ) : (
                <PanelNote>
                  {t("gym.countOf", { n: count, total: size })} {unit(size)}
                </PanelNote>
              )
            }
          >
            <Segmented<number | "all">
              label={t("gym.count")}
              numeric
              value={custom || !size ? null : count === size ? "all" : count}
              onChange={(n) => {
                setCustom(false);
                set({ count: n });
              }}
              options={[
                ...COUNTS.map((n) => ({ value: n, label: n, disabled: n >= size })),
                { value: "all" as const, label: t("pt.all"), disabled: !size },
              ]}
            />
            <CustomNumber
              on={custom}
              disabled={!size}
              onSelect={() => {
                if (custom) return;
                setCustom(true);
                setText(String(count));
              }}
              hint={size ? `1–${size}` : "–"}
              text={text}
              onText={(next) => {
                setText(next);
                const n = Number(next);
                if (next.trim() !== "" && Number.isInteger(n) && n >= 1 && n <= size)
                  set({ count: n });
              }}
              onStep={(n) => {
                setText(String(n));
                set({ count: n });
              }}
              onCommit={commitText}
              valid={valid}
              max={size}
              fallback={count}
              label={t("gym.countLabel")}
              describedBy={countNote}
            />
          </Panel>

          <TimerPanel field={timer} pace={pace} order={2} />

          <Panel title={t("gym.lines")} order={3} className="pb-3 lg:pb-3">
            <ChoiceCards
              value={settings.lines}
              options={[
                { value: true, label: t("gym.lines.on"), glyph: <LinesGlyph lines /> },
                { value: false, label: t("gym.lines.off"), glyph: <LinesGlyph lines={false} /> },
              ]}
              onChange={(lines) => set({ lines })}
            />
          </Panel>

          <Panel title={t("gym.answer")} order={4} className="pb-3 lg:pb-3">
            <ChoiceCards
              value={settings.choices}
              options={[
                { value: true, label: t("gym.answer.choices"), glyph: <AnswerGlyph choices /> },
                {
                  value: false,
                  label: t("gym.answer.text"),
                  glyph: <AnswerGlyph choices={false} />,
                },
              ]}
              onChange={(choices) => set({ choices })}
            />
          </Panel>
        </Pair>
      </Launcher>
    </PageShell>
  );
}

/** A tier as five pips, filled up to it. */
function TierPips({ tier }: { tier: SkyGymTier }) {
  return (
    <span aria-hidden="true" className="inline-flex gap-[3px]">
      {SKY_GYM_TIERS.map((n) => (
        <span
          key={n}
          className={`size-[5px] rounded-full bg-baby-blue ${n <= tier ? "" : "opacity-25"}`}
        />
      ))}
    </span>
  );
}

/**
 * "What do difficulties mean?": every tier in a popover (Escape or a click
 * outside closes it). Each tier also lists the items it adds, so the panel is
 * the full catalogue sorted by home tier.
 */
function DifficultyHelp({ mode, current }: { mode: SkyGymMode; current: SkyGymDifficulty }) {
  const { t, tm, unit, catalog } = useGymText(mode);
  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger className={`${linkBtn} -my-3 text-[13px] lg:-my-2`}>
        <CircleHelp size={14} aria-hidden="true" />
        {t("gym.help.open")}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="end"
          sideOffset={8}
          collisionPadding={{ top: 76, right: 16, bottom: 16, left: 16 }}
          aria-label={t("gym.help.open")}
          className="scroll-dark z-50 max-h-[var(--radix-popover-content-available-height)] w-[min(40rem,calc(100vw-2rem))] overflow-y-auto rounded-xl border border-white/[0.1] bg-popover/95 px-4 py-4 text-foreground sm:px-5 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] backdrop-blur-xl outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-150 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-1 data-[state=open]:duration-200 motion-reduce:animate-none"
        >
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            {t("gym.help.cumulative")} {tm("help.note")} {tm("help.lists")}
          </p>
          <dl className="mt-3 divide-y divide-white/[0.06] border-t border-white/[0.06]">
            <div className="py-3 text-[13px] leading-relaxed">
              <dt
                className={`text-sm font-semibold ${current === "mixed" ? "text-baby-blue" : "text-foreground"}`}
              >
                {t("gym.mixed")}
              </dt>
              <dd className="mt-0.5 text-muted-foreground">{tm("mixed.help")}</dd>
            </div>
            {SKY_GYM_TIERS.map((tier) => {
              const n = tierIds(mode, tier).length;
              return (
                <div key={tier} className="py-3 text-[13px] leading-relaxed">
                  <dt className="flex items-center gap-3">
                    <TierPips tier={tier} />
                    <span
                      className={`flex-1 text-sm font-semibold ${tier === current ? "text-baby-blue" : "text-foreground"}`}
                    >
                      {t(`pb.diff.${tier}`)}
                    </span>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {n} {unit(n)}
                    </span>
                    <span className="w-16 shrink-0 max-sm:hidden">
                      <ShareRule
                        value={share(n, catalog.all.length)}
                        inner={share(n - tierAdds(mode, tier).length, catalog.all.length)}
                        strong={tier === current}
                      />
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
