import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Check, ChevronDown, RotateCcw, Search, Shuffle, Star, X } from "lucide-react";

import { PageShell } from "@/components/PageShell";
import { SignedInReadout } from "@/components/SignedInAs";
import { CompletionToggle } from "@/components/problems/CompletionToggle";
import { ContestBadge } from "@/components/problems/ContestBadge";
import { DifficultyStars } from "@/components/problems/Stars";
import { countWord, rememberListSearch, topicLabel } from "@/components/problems/bankContext";
import { randomItem } from "@/lib/randomItem";
import { contestStyle } from "@/lib/contestStyle";
import { loadProblemIndex, PROBLEM_STALE_TIME } from "@/lib/problems.functions";
import {
  CONTESTS,
  PAGE_SIZE,
  TOPICS,
  YEARS,
  isMcqProblem,
  parseProblemBankSearch,
  readProblemBankFilters,
  toProblemBankSearch,
  type ProblemBankFilters,
  type ProblemBankSearch,
  type ProblemListItem,
} from "@/lib/problems";
import { useI18n, type TKey } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/problem-bank/")({
  /**
   * Filters live in the URL so links can pre-filter the bank, e.g.
   * `/problem-bank?contest=OJAA&year=2022&category=Cosmology`
   * (`edition` and `topic` are accepted as aliases for `year` and `category`).
   * `page` (1-based) is kept too, so Back from a problem returns to the same
   * page; any filter change drops it (toProblemBankSearch never writes it).
   */
  validateSearch: (search: Record<string, unknown>): ProblemBankSearch & { page?: number } => {
    const page = Number(search.page);
    return {
      ...parseProblemBankSearch(search),
      ...(Number.isInteger(page) && page > 1 ? { page } : {}),
    };
  },
  loader: () => loadProblemIndex(),
  // The index does not depend on the filters: no refetch when they change.
  staleTime: PROBLEM_STALE_TIME,
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/problem-bank") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/problem-bank") },
      { title: "Problem bank · Constellio" },
      {
        name: "description",
        content:
          "Hundreds of astronomy olympiad problems from IOAA, IAO, USAAAO, ONAA and more, filterable by contest, year, topic and difficulty, with final answers and worked solutions.",
      },
      { property: "og:title", content: "Problem bank · Constellio" },
      {
        property: "og:description",
        content: "Astronomy olympiad problems with hints, answers and full solutions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProblemBank,
});

const mono = "font-[family-name:var(--font-mono)]";
/** Polar Blue focus ring (Two Temperatures: focus is cold, never gold). */
const focusRing =
  "focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";
/** 44px tall below lg, compact on desktop. */
const TAP = "min-h-11 lg:min-h-9";

type Facet = "contest" | "year" | "topic" | "difficulty";

function ProblemBank() {
  const { t, lang } = useI18n();
  const problemIndex = Route.useLoaderData();
  const navigate = useNavigate({ from: "/problem-bank/" });
  const urlSearch = Route.useSearch();
  const filters = useMemo(() => readProblemBankFilters(urlSearch), [urlSearch]);
  const { contests, years, topics, difficulties, round, search, nonMcq } = filters;

  // The problem page's "Archive" link returns to exactly this filtered page.
  useEffect(() => {
    rememberListSearch(urlSearch);
  }, [urlSearch]);

  // Page lives in the URL (1-based there, 0-based here). Filter changes go
  // through toProblemBankSearch, which drops it, so they start on page 1.
  const requestedPage = Math.max(0, (urlSearch.page ?? 1) - 1);
  function setPage(next: number) {
    navigate({
      search: (prev) => ({ ...prev, page: next > 0 ? next + 1 : undefined }),
      resetScroll: false,
    });
    // Land on the top of the new page, not at the pagination row.
    document.getElementById("pb-results")?.scrollIntoView({ block: "start" });
  }

  function update(patch: Partial<ProblemBankFilters>) {
    const next = { ...filters, ...patch };
    navigate({ search: toProblemBankSearch(next), replace: true, resetScroll: false });
  }
  const resetAll = () => navigate({ search: {}, replace: true, resetScroll: false });
  // A plain push (not replace), so Back returns to this list with its filters.
  const openRandom = () => {
    const pick = randomItem(filtered);
    if (pick) navigate({ to: "/problem-bank/$id", params: { id: pick.id } });
  };

  const toggle = <V,>(list: V[], value: V) =>
    list.includes(value) ? list.filter((x) => x !== value) : [...list, value];

  // Topics from a link that aren't chapter names still get an option to turn them off.
  const topicChoices = useMemo(
    () => [...TOPICS, ...topics.filter((x) => !(TOPICS as readonly string[]).includes(x))],
    [topics],
  );

  const availableYears = useMemo(() => {
    const set = new Set<number>(YEARS);
    for (const p of problemIndex) {
      if (p.year > 0) set.add(p.year);
    }
    return Array.from(set).sort((a, b) => b - a);
  }, [problemIndex]);

  // One predicate, with the option to skip a facet: the counts beside each
  // option show what picking it would give with every *other* filter kept.
  const { filtered, counts } = useMemo(() => {
    const q = search.trim().toLowerCase();
    const topicSet = new Set(topics.map((x) => x.toLowerCase()));
    const roundLc = round.toLowerCase();
    const pass = (p: ProblemListItem, skip: Facet | null) => {
      if (skip !== "contest" && contests.length > 0 && !contests.includes(p.contest)) return false;
      if (skip !== "year" && years.length > 0 && !years.includes(p.year)) return false;
      if (skip !== "topic" && topics.length && !p.topics.some((x) => topicSet.has(x.toLowerCase())))
        return false;
      if (skip !== "difficulty" && difficulties.length && !difficulties.includes(p.difficulty))
        return false;
      if (round && (p.round ?? "").toLowerCase() !== roundLc) return false;
      if (nonMcq && isMcqProblem(p)) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.id.toLowerCase().includes(q)) return false;
      return true;
    };
    const counts = {
      contest: new Map<string, number>(),
      year: new Map<number, number>(),
      topic: new Map<string, number>(),
      difficulty: new Map<number, number>(),
    };
    const bump = <K,>(m: Map<K, number>, k: K) => m.set(k, (m.get(k) ?? 0) + 1);
    const filtered: ProblemListItem[] = [];
    for (const p of problemIndex) {
      if (pass(p, null)) filtered.push(p);
      if (pass(p, "contest")) bump(counts.contest, p.contest);
      if (pass(p, "year")) bump(counts.year, p.year);
      if (pass(p, "topic")) for (const x of p.topics) bump(counts.topic, x.toLowerCase());
      if (pass(p, "difficulty")) bump(counts.difficulty, p.difficulty);
    }
    return { filtered, counts };
  }, [problemIndex, contests, years, topics, difficulties, round, search, nonMcq]);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  // A stale ?page= past the end (e.g. the archive shrank) shows the last page.
  const page = Math.min(requestedPage, pages - 1);
  const rows = filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  const hasFilters =
    contests.length > 0 ||
    years.length > 0 ||
    topics.length > 0 ||
    difficulties.length > 0 ||
    Boolean(round) ||
    Boolean(search) ||
    nonMcq;

  const contestName = (c: string) => (c === "Other" ? t("pb.f.other") : c);

  // "/" jumps to the search field, as in most archives.
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      e.preventDefault();
      searchRef.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  type ChipSpec = { key: string; label: ReactNode; name: string; onRemove: () => void };
  const chips: ChipSpec[] = [
    ...(search
      ? [
          {
            key: "q",
            label: t("pb.f.searchChip", { q: search }),
            name: search,
            onRemove: () => update({ search: "" }),
          },
        ]
      : []),
    ...contests.map((c) => ({
      key: `c:${c}`,
      label: (
        <>
          <span aria-hidden="true" className={`size-1.5 rounded-full ${contestStyle(c).dot}`} />
          {contestName(c)}
        </>
      ),
      name: contestName(c),
      onRemove: () => update({ contests: contests.filter((x) => x !== c) }),
    })),
    ...[...years]
      .sort((a, b) => b - a)
      .map((y) => ({
        key: `y:${y}`,
        label: <span className={`${mono} tabular-nums`}>{y}</span>,
        name: String(y),
        onRemove: () => update({ years: years.filter((x) => x !== y) }),
      })),
    ...topics.map((x) => ({
      key: `t:${x}`,
      label: topicLabel(t, x),
      name: topicLabel(t, x),
      onRemove: () => update({ topics: topics.filter((v) => v !== x) }),
    })),
    ...[...difficulties]
      .sort()
      .map((d) => ({
        key: `d:${d}`,
        label: (
          <>
            <span className={`${mono} tabular-nums`}>{d}</span>
            <Star size={11} strokeWidth={1.8} aria-hidden="true" className="-ml-0.5" />
            <span>{t(`pb.diff.${d}` as TKey)}</span>
          </>
        ),
        name: t(`pb.diff.${d}` as TKey),
        onRemove: () => update({ difficulties: difficulties.filter((x) => x !== d) }),
      })),
    ...(round
      ? [
          {
            key: "r",
            label: (
              <>
                <span className="text-muted-foreground">{t("pb.f.round")}</span> {round}
              </>
            ),
            name: round,
            onRemove: () => update({ round: "" }),
          },
        ]
      : []),
    ...(nonMcq
      ? [
          {
            key: "nonmcq",
            label: t("pb.f.nonMcq"),
            name: t("pb.f.nonMcq"),
            onRemove: () => update({ nonMcq: false }),
          },
        ]
      : []),
  ];

  return (
    <PageShell
      title={t("pb.title")}
      intro={t("pb.intro")}
      note={t("pb.note")}
      smallIntro
    >
      {/* Account: a quiet readout just above the filter strip. It hangs in the
          gap over a zero-height anchor, so nothing moves when it appears. */}
      <div className="relative mb-0">
        <div className="absolute inset-x-0 bottom-0 flex h-8 items-center">
          <SignedInReadout className="w-full" />
        </div>
      </div>

      {/* Filters: one instrument strip between hairlines. Menus float above
          the page, so opening one never pushes the list down. */}
      <div role="search" aria-label={t("pb.f.searchLabel")} className="border-y border-white/[0.08]">
        <div className="flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:gap-0">
          {/* Search: the one pill field (DESIGN.md, Inputs) */}
          <label className="group relative flex min-w-0 flex-1 items-center lg:max-w-60 xl:max-w-72">
            <span className="sr-only">{t("pb.f.searchLabel")}</span>
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 text-muted-foreground/60 transition-colors group-focus-within:text-baby-blue"
            />
            <input
              ref={searchRef}
              type="search"
              value={search}
              onChange={(e) => update({ search: e.target.value })}
              placeholder={t("pb.f.search")}
              autoComplete="off"
              spellCheck={false}
              className={`${TAP} w-full rounded-full border border-white/[0.08] bg-white/[0.025] py-2 pr-11 pl-10 text-sm lg:pr-9 text-foreground transition-colors outline-none placeholder:text-muted-foreground/55 hover:border-white/[0.14] focus:border-baby-blue/60 focus:bg-white/[0.04] [&::-webkit-search-cancel-button]:hidden`}
            />
            {search ? (
              <button
                type="button"
                onClick={() => update({ search: "" })}
                aria-label={t("pb.f.clearSearch")}
                title={t("pb.f.clearSearch")}
                className={`absolute right-1 inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition hover:text-foreground lg:size-8 ${focusRing}`}
              >
                <X size={14} aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className={`pointer-events-none absolute right-3.5 hidden rounded border border-white/[0.1] px-1.5 py-px ${mono} text-[10px] text-muted-foreground/60 lg:block`}
              >
                /
              </kbd>
            )}
          </label>

          <span aria-hidden="true" className="mx-2 hidden h-6 w-px bg-white/[0.08] lg:block" />

          {/* Selectors and difficulty: a row of instrument controls */}
          <div className="flex flex-wrap items-center gap-2 lg:mr-auto lg:flex-nowrap lg:gap-1">
            <FilterMenu label={t("pb.f.contest")} count={contests.length} onClear={() => update({ contests: [] })}>
              <ul className="p-1.5">
                {CONTESTS.map((c) => {
                  const on = contests.includes(c);
                  return (
                    <li key={c}>
                      <OptionRow
                        on={on}
                        count={counts.contest.get(c) ?? 0}
                        onClick={() => update({ contests: toggle(contests, c) })}
                      >
                        <span
                          aria-hidden="true"
                          className={`size-2 shrink-0 rounded-full ${contestStyle(c).dot}`}
                        />
                        <span className={`${mono} text-[12px] tracking-wider`}>{contestName(c)}</span>
                      </OptionRow>
                    </li>
                  );
                })}
              </ul>
            </FilterMenu>

            <FilterMenu label={t("pb.f.year")} count={years.length} onClear={() => update({ years: [] })}>
              <div className="grid max-h-[min(60vh,22rem)] grid-cols-4 gap-1 overflow-y-auto p-2 scroll-dark">
                {availableYears.map((y) => {
                  const on = years.includes(y);
                  const n = counts.year.get(y) ?? 0;
                  return (
                    <button
                      key={y}
                      type="button"
                      aria-pressed={on}
                      onClick={() => update({ years: toggle(years, y) })}
                      className={`flex min-h-11 flex-col items-center justify-center rounded-lg border ${mono} tabular-nums transition ${focusRing} ${
                        on
                          ? "border-baby-blue/40 bg-baby-blue/[0.08] text-baby-blue"
                          : `border-transparent hover:border-white/[0.08] hover:bg-white/[0.03] ${n ? "text-foreground/85" : "text-muted-foreground/40"}`
                      }`}
                    >
                      <span className="text-[13px] leading-tight">{y}</span>
                      <span className={`text-[9.5px] leading-tight ${on ? "text-baby-blue/70" : "text-muted-foreground/50"}`}>
                        {n}
                      </span>
                    </button>
                  );
                })}
              </div>
            </FilterMenu>

            <FilterMenu label={t("pb.f.chapter")} count={topics.length} onClear={() => update({ topics: [] })} wide>
              <ul className="max-h-[min(60vh,24rem)] overflow-y-auto p-1.5 scroll-dark">
                {topicChoices.map((x) => (
                  <li key={x}>
                    <OptionRow
                      on={topics.includes(x)}
                      count={counts.topic.get(x.toLowerCase()) ?? 0}
                      onClick={() => update({ topics: toggle(topics, x) })}
                    >
                      <span className="text-[13px]">{topicLabel(t, x)}</span>
                    </OptionRow>
                  </li>
                ))}
              </ul>
            </FilterMenu>

            <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-white/[0.08] lg:block" />

            {/* Difficulty: each star count toggles; named in words for screen readers. */}
            <div
              role="group"
              aria-label={t("pb.difficulty")}
              className="flex items-center rounded-full border border-white/[0.08] p-0.5"
            >
              {[1, 2, 3, 4, 5].map((n) => {
                const on = difficulties.includes(n);
                const label = t(`pb.diff.${n}` as TKey);
                return (
                  <button
                    key={n}
                    type="button"
                    title={`${label} · ${counts.difficulty.get(n) ?? 0}`}
                    aria-label={label}
                    aria-pressed={on}
                    onClick={() => update({ difficulties: toggle(difficulties, n) })}
                    className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-0.5 rounded-full ${mono} text-[12px] tabular-nums transition lg:min-h-8 lg:min-w-8 ${focusRing} ${
                      on
                        ? "bg-baby-blue/[0.1] text-baby-blue"
                        : "text-muted-foreground/70 hover:bg-white/[0.04] hover:text-foreground"
                    }`}
                  >
                    <span aria-hidden="true">{n}</span>
                    <Star
                      size={10}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className={on ? "fill-baby-blue/70" : ""}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-pressed={nonMcq}
              title={t("pb.f.nonMcqHint")}
              onClick={() => update({ nonMcq: !nonMcq })}
              className={`inline-flex ${TAP} shrink-0 items-center rounded-full border px-4 ${mono} text-[11px] tracking-[0.18em] whitespace-nowrap uppercase transition lg:ml-1 lg:px-3 lg:tracking-[0.1em] ${focusRing} ${
                nonMcq
                  ? "border-baby-blue/35 bg-baby-blue/[0.06] text-baby-blue"
                  : "border-white/[0.08] text-muted-foreground hover:border-white/[0.16] hover:text-foreground"
              }`}
            >
              {t("pb.f.nonMcq")}
            </button>
          </div>

          {/* Random problem: drawn from exactly the filtered list shown below. */}
          <button
            type="button"
            onClick={openRandom}
            disabled={total === 0}
            title={total === 0 ? t("pb.random.none") : t("pb.random.hint")}
            aria-label={
              total === 0 ? `${t("pb.random")}: ${t("pb.random.none")}` : t("pb.random.hint")
            }
            className={`group inline-flex ${TAP} shrink-0 items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.025] px-4 text-[13px] font-medium whitespace-nowrap text-slate-200/85 transition duration-200 hover:border-[#ffc547]/35 hover:bg-[#ffc547]/[0.05] hover:text-foreground disabled:cursor-not-allowed disabled:border-white/[0.06] disabled:bg-transparent disabled:text-muted-foreground/40 lg:ml-2 lg:self-auto lg:px-3 ${focusRing}`}
          >
            <Shuffle
              size={14}
              aria-hidden="true"
              className="text-[#ffc547]/75 transition-colors group-hover:text-[#ffc547] group-disabled:text-muted-foreground/35"
            />
            {t("pb.random")}
          </button>
        </div>

        {/* Active filters: chips slide open (grid rows 0fr → 1fr), no jump. */}
        <div
          className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
            hasFilters ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
          inert={!hasFilters}
        >
          <div className="overflow-hidden">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-white/[0.06] py-3">
              <span className={`mr-1 ${mono} text-[10.5px] tracking-[0.22em] text-muted-foreground/70 uppercase`}>
                {t("pb.f.active")}
              </span>
              <ul className="contents">
                {chips.map((c) => (
                  <li key={c.key} className="contents">
                    <button
                      type="button"
                      onClick={c.onRemove}
                      aria-label={t("pb.f.remove", { name: c.name })}
                      title={t("pb.f.remove", { name: c.name })}
                      className={`group/chip inline-flex ${TAP} max-w-full items-center gap-1.5 rounded-full border border-baby-blue/25 bg-baby-blue/[0.05] py-1 pr-2 pl-3 text-xs text-baby-blue transition hover:border-baby-blue/45 hover:bg-baby-blue/[0.09] lg:min-h-7 ${focusRing}`}
                    >
                      <span className="inline-flex min-w-0 items-center gap-1.5 truncate">{c.label}</span>
                      <X
                        size={12}
                        aria-hidden="true"
                        className="shrink-0 opacity-60 transition-opacity group-hover/chip:opacity-100"
                      />
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={resetAll}
                aria-label={t("pb.f.resetAll")}
                className={`ml-auto inline-flex ${TAP} items-center gap-1.5 rounded-full px-3 ${mono} text-[11px] tracking-[0.18em] text-muted-foreground uppercase transition hover:text-foreground lg:min-h-7 ${focusRing}`}
              >
                <RotateCcw size={12} aria-hidden="true" />
                {t("pb.f.reset")}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results: an open editorial list, rows separated by hairlines */}
      <section id="pb-results" aria-label={t("pb.results")} className="scroll-mt-24">
        <div
          className={`flex items-end justify-between border-b border-white/[0.06] pb-3 ${mono} text-[11px] tracking-[0.2em] text-muted-foreground uppercase`}
        >
          <span aria-live="polite">
            <span className="text-baby-blue tabular-nums">{total}</span> {countWord(t, lang, total)}
          </span>
          <span className="tabular-nums">{t("pb.page", { n: page + 1, total: pages })}</span>
        </div>

        {problemIndex.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">
            {t("pb.empty.bank", { path: "content/problems/" })}
          </p>
        ) : (
          rows.length === 0 && (
            <div className="flex flex-col items-center gap-4 py-14 text-center">
              <p className="text-sm text-muted-foreground">{t("pb.empty.filters")}</p>
              {hasFilters ? (
                <button
                  type="button"
                  onClick={resetAll}
                  className={`inline-flex ${TAP} items-center gap-1.5 rounded-full border border-white/[0.1] px-4 text-sm text-foreground/85 transition hover:border-white/25 hover:text-foreground ${focusRing}`}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  {t("pb.f.resetAll")}
                </button>
              ) : null}
            </div>
          )
        )}

        <ol>
          {rows.map((p, i) => (
            <li key={p.id} className="border-b border-white/[0.06]">
              {/* The title link stretches over the whole row (after:inset-0), so
                  the completion circle can be its own button beside it. */}
              <div className="group relative -mx-3 grid grid-cols-[2.75rem_1fr] items-baseline gap-x-3 rounded-lg px-3 py-5 transition-colors duration-200 hover:bg-white/[0.025] sm:grid-cols-[3.25rem_1fr_auto] sm:gap-x-5">
                {/* Catalogue number, like an atlas entry */}
                <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-muted-foreground/45 tabular-nums transition-colors group-hover:text-primary/70">
                  {String(page * PAGE_SIZE + i + 1).padStart(3, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-display)] text-[17px] leading-snug font-medium tracking-[-0.01em] text-foreground">
                    <Link
                      to="/problem-bank/$id"
                      params={{ id: p.id }}
                      className="transition-colors outline-none group-hover:text-primary after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-baby-blue"
                    >
                      {p.title}
                    </Link>
                    <CompletionToggle
                      problemId={p.id}
                      className="relative z-10 ml-2.5 -translate-y-px"
                    />
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
                    <ContestBadge contest={p.contest} year={p.year} />
                    {p.topics.length ? (
                      <span className="truncate">
                        {p.topics.map((x) => topicLabel(t, x)).join(" · ")}
                      </span>
                    ) : null}
                    <span className="sm:hidden">
                      <DifficultyStars value={p.difficulty} size={11} />
                    </span>
                  </div>
                </div>
                <span className="hidden self-center sm:block">
                  <DifficultyStars value={p.difficulty} size={12} />
                </span>
              </div>
            </li>
          ))}
        </ol>

        {pages > 1 && (
          <nav aria-label={t("pb.pagination")} className="flex items-center justify-between gap-4 pt-6">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => setPage(Math.max(0, page - 1))}
              aria-label={t("pb.page.prevLabel")}
              className={`inline-flex ${TAP} items-center gap-1.5 rounded-full px-3 ${mono} text-[11px] tracking-[0.18em] text-muted-foreground uppercase transition enabled:hover:text-foreground disabled:opacity-35 ${focusRing}`}
            >
              <span aria-hidden="true">←</span> {t("pb.page.prev")}
            </button>
            <span className={`${mono} text-[11px] tracking-[0.2em] text-muted-foreground/70 tabular-nums`}>
              <span className="text-baby-blue">{String(page + 1).padStart(2, "0")}</span>
              <span className="mx-1.5 text-muted-foreground/40">/</span>
              {String(pages).padStart(2, "0")}
            </span>
            <button
              type="button"
              disabled={page + 1 >= pages}
              onClick={() => setPage(page + 1)}
              aria-label={t("pb.page.nextLabel")}
              className={`inline-flex ${TAP} items-center gap-1.5 rounded-full px-3 ${mono} text-[11px] tracking-[0.18em] text-muted-foreground uppercase transition enabled:hover:text-foreground disabled:opacity-35 ${focusRing}`}
            >
              {t("pb.page.next")} <span aria-hidden="true">→</span>
            </button>
          </nav>
        )}
      </section>
    </PageShell>
  );
}

/**
 * A toolbar selector that opens a floating menu (night popover, hairline,
 * floating-menu shadow, fade plus a 4px rise). Active: Polar Blue with a count.
 */
function FilterMenu({
  label,
  count,
  onClear,
  wide = false,
  children,
}: {
  label: string;
  count: number;
  onClear: () => void;
  wide?: boolean;
  children: ReactNode;
}) {
  const { t } = useI18n();
  const active = count > 0;
  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger
        className={`group inline-flex ${TAP} items-center gap-2 rounded-full border py-1 pr-3 pl-4 ${mono} text-[11px] tracking-[0.18em] uppercase transition lg:gap-1.5 lg:pr-2 lg:pl-3 lg:tracking-[0.1em] data-[state=open]:border-white/[0.2] data-[state=open]:text-foreground ${focusRing} ${
          active
            ? "border-baby-blue/35 bg-baby-blue/[0.06] text-baby-blue"
            : "border-white/[0.08] text-muted-foreground hover:border-white/[0.16] hover:text-foreground lg:border-transparent"
        }`}
      >
        {label}
        {active ? (
          <span className="inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-baby-blue/[0.14] px-1.5 text-[10px] tracking-normal tabular-nums">
            {count}
          </span>
        ) : null}
        <ChevronDown
          size={13}
          aria-hidden="true"
          className="opacity-60 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
        />
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={8}
          collisionPadding={16}
          aria-label={label}
          className={`z-50 ${wide ? "w-[min(20rem,calc(100vw-2rem))]" : "w-[min(17rem,calc(100vw-2rem))]"} origin-(--radix-popover-content-transform-origin) rounded-xl border border-white/[0.1] bg-popover/95 text-foreground shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] backdrop-blur-xl outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-150 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-1 data-[state=open]:duration-200 motion-reduce:animate-none`}
        >
          <div className="flex items-center justify-between border-b border-white/[0.06] py-1 pr-1.5 pl-4">
            <span className={`${mono} text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase`}>
              {label}
            </span>
            <button
              type="button"
              onClick={onClear}
              disabled={!active}
              className={`inline-flex min-h-11 items-center rounded-full px-3 ${mono} text-[10.5px] tracking-[0.18em] text-muted-foreground uppercase transition enabled:hover:text-foreground disabled:opacity-30 lg:min-h-8 ${focusRing}`}
            >
              {active ? t("pb.f.clearGroup") : t("pb.f.any")}
            </button>
          </div>
          {children}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

/** A checkable option inside a filter menu: check box, label, Polar Blue count. */
function OptionRow({
  on,
  count,
  onClick,
  children,
}: {
  on: boolean;
  count: number;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-2.5 text-left transition lg:min-h-9 ${focusRing} ${
        on ? "bg-baby-blue/[0.07] text-foreground" : "text-foreground/80 hover:bg-white/[0.04] hover:text-foreground"
      } ${!on && count === 0 ? "opacity-45" : ""}`}
    >
      <span
        aria-hidden="true"
        className={`inline-flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition ${
          on ? "border-baby-blue/70 bg-baby-blue/[0.15] text-baby-blue" : "border-white/[0.18]"
        }`}
      >
        {on ? <Check size={11} strokeWidth={3} /> : null}
      </span>
      <span className="flex min-w-0 flex-1 items-center gap-2">{children}</span>
      <span
        className={`${mono} text-[11px] tabular-nums ${on ? "text-baby-blue" : "text-muted-foreground/60"}`}
      >
        {count}
      </span>
    </button>
  );
}
