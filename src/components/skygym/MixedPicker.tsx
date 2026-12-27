import { Check, Search } from "lucide-react";
import { useId, useMemo, useState } from "react";

import { chip, focusRing, linkBtn, mono, segment, segmentTrack } from "@/components/quiz/styles";
import { useGymText } from "@/components/skygym/text";
import { TIER_COLOR } from "@/components/skygym/TierBadge";
import { SKY_GYM_TIERS, tierAdds, type SkyGymMode } from "@/data/skyGymTiers";
import { searchItems } from "@/lib/skyGymCatalog";

/**
 * The Mixed checklist: every item of the mode, by home tier or in catalogue
 * order (Messier number, or constellation name).
 */
export function MixedPicker({
  mode,
  picked,
  onChange,
}: {
  mode: SkyGymMode;
  picked: string[];
  onChange: (ids: string[]) => void;
}) {
  const { t, tm, lang, catalog, shortName, typeName } = useGymText(mode);
  const messier = mode === "messiers";
  /** Beside the id: what a Messier object is; a constellation's name. */
  const describe = (item: string) => {
    if (messier) return shortName(item);
    const romanian = lang === "ro" ? catalog.romanianName(item) : null;
    return romanian ? `${catalog.label(item)} · ${romanian}` : catalog.label(item);
  };
  const id = useId();
  const [query, setQuery] = useState("");
  const [flat, setFlat] = useState(false);
  const checked = useMemo(() => new Set(picked), [picked]);
  const found = new Set(searchItems(catalog, query, typeName));

  /** Keeps catalogue order, so the same selection is always stored the same way. */
  const save = (next: Set<string>) => onChange(catalog.all.filter((item) => next.has(item)));
  const toggle = (items: string[], on: boolean) => {
    const next = new Set(checked);
    for (const item of items) {
      if (on) next.add(item);
      else next.delete(item);
    }
    save(next);
  };

  const groups = flat
    ? [{ tier: null, items: catalog.all }]
    : SKY_GYM_TIERS.map((tier) => ({ tier, items: tierAdds(mode, tier) }));
  const shown = groups
    .map((g) => ({ ...g, items: g.items.filter((item) => found.has(item)) }))
    .filter((g) => g.items.length);

  return (
    <section aria-label={tm("mixed.list")} className="mt-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <p
          aria-live="polite"
          className={`rounded-full border px-3 py-1 ${mono} text-xs tabular-nums ${
            picked.length
              ? "border-baby-blue/40 bg-baby-blue/[0.08] text-baby-blue"
              : "border-white/[0.1] text-muted-foreground"
          }`}
        >
          {t("gym.mixed.selected", { n: picked.length })}
        </p>
        <button
          type="button"
          disabled={picked.length === catalog.all.length}
          onClick={() => onChange(catalog.all)}
          className={`${linkBtn} text-[13px] disabled:pointer-events-none disabled:opacity-40`}
        >
          {t("gym.mixed.all")}
        </button>
        <button
          type="button"
          disabled={!picked.length}
          onClick={() => onChange([])}
          className={`${linkBtn} text-[13px] disabled:pointer-events-none disabled:opacity-40`}
        >
          {t("gym.mixed.none")}
        </button>
        {picked.length ? null : (
          <p className="text-[13px] text-amber-200/85">{tm("mixed.empty")}</p>
        )}
      </div>

      <div
        role="group"
        aria-label={t("gym.mixed.tiers")}
        className="mt-2 flex flex-wrap gap-1.5"
      >
        {SKY_GYM_TIERS.map((tier) => {
          const items = tierAdds(mode, tier);
          const n = items.filter((item) => checked.has(item)).length;
          const all = n === items.length;
          return (
            <button
              key={tier}
              type="button"
              aria-pressed={all ? true : n ? "mixed" : false}
              onClick={() => toggle(items, !all)}
              className={`${chip(all)} text-[13px]`}
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full"
                style={{ backgroundColor: TIER_COLOR[tier], opacity: n ? 1 : 0.4 }}
              />
              {t(`pb.diff.${tier}`)}
              <span className={`${mono} text-[10.5px] tabular-nums opacity-70`}>
                {n}/{items.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="relative min-w-0 flex-1 basis-60">
          <Search
            size={14}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-0.5 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            aria-label={tm("mixed.search")}
            placeholder={tm("mixed.search")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck={false}
            className="min-h-11 w-full border-0 border-b border-white/[0.14] bg-transparent py-1.5 pr-0 pl-7 text-base text-ellipsis text-foreground transition placeholder:text-muted-foreground/70 focus:border-baby-blue/70 focus:ring-0 focus:outline-none sm:text-sm lg:min-h-9"
          />
        </div>
        <div
          role="group"
          aria-label={t("gym.mixed.order")}
          className={`w-full grid-cols-2 sm:w-52 ${segmentTrack}`}
        >
          {[false, true].map((v) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={flat === v}
              onClick={() => setFlat(v)}
              className={segment(flat === v)}
            >
              {v ? tm("mixed.flat") : t("gym.mixed.byTier")}
            </button>
          ))}
        </div>
      </div>

      <div className="scroll-dark mt-3 max-h-[min(24rem,55svh)] overflow-y-auto rounded-xl border border-white/[0.08] px-2 pb-2">
        {shown.map(({ tier, items }) => (
          <div
            key={tier ?? "all"}
            role="group"
            aria-label={tier ? t(`pb.diff.${tier}`) : tm("mixed.flat")}
          >
            {tier ? (
              <p className="sticky top-0 z-10 -mx-2 flex items-baseline justify-between gap-3 bg-background/95 px-4 pt-3 pb-1.5 text-[13px] font-semibold backdrop-blur-sm">
                <span style={{ color: TIER_COLOR[tier] }}>{t(`pb.diff.${tier}`)}</span>
                <span className={`${mono} text-[11px] font-normal text-muted-foreground`}>
                  {items.length}
                </span>
              </p>
            ) : (
              <div className="pt-2" />
            )}
            <ul className="grid gap-x-2 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => {
                const on = checked.has(item);
                return (
                  <li key={item} className="min-w-0">
                    <label
                      htmlFor={`${id}-${item}`}
                      className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1 text-[13px] transition-colors hover:bg-white/[0.04] lg:min-h-8 ${
                        on ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      <span className="relative inline-flex size-4 shrink-0">
                        <input
                          id={`${id}-${item}`}
                          type="checkbox"
                          checked={on}
                          onChange={(e) => toggle([item], e.target.checked)}
                          className={`size-4 cursor-pointer appearance-none rounded-[5px] border transition-colors ${focusRing} ${
                            on ? "border-baby-blue bg-baby-blue" : "border-white/25 bg-transparent"
                          }`}
                        />
                        {on ? (
                          <Check
                            size={12}
                            strokeWidth={3}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0.5 text-background"
                          />
                        ) : null}
                      </span>
                      <span className={`w-9 shrink-0 ${mono} tabular-nums`}>{item}</span>
                      <span
                        className={`min-w-0 opacity-80 ${messier ? "truncate" : "leading-snug"}`}
                        title={describe(item)}
                      >
                        {describe(item)}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        {shown.length ? null : (
          <p className="px-2 pt-4 pb-2 text-[13px] text-muted-foreground">
            {tm("mixed.noMatch")}
          </p>
        )}
      </div>
    </section>
  );
}
