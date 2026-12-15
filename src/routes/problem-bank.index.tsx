import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { X } from "lucide-react";

import { PageShell } from "@/components/PageShell";
import { CompletionToggle } from "@/components/problems/CompletionToggle";
import { ContestBadge } from "@/components/problems/ContestBadge";
import { DifficultyStars } from "@/components/problems/Stars";
import { contestStyle } from "@/lib/contestStyle";
import { getProblemIndex } from "@/lib/problems.functions";
import {
  CONTESTS,
  PAGE_SIZE,
  TOPICS,
  YEARS,
  parseProblemBankSearch,
  readProblemBankFilters,
  toProblemBankSearch,
  type ProblemBankFilters,
  type ProblemBankSearch,
} from "@/lib/problems";
import { useI18n, type TKey } from "@/lib/i18n";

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
  loader: () => getProblemIndex(),
  head: () => ({
    meta: [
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

// Toolbar pills: 44px tall below lg (TAP), blue focus ring (Two Temperatures).
const selectClass =
  "inline-flex min-h-11 items-center rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-muted-foreground outline-none transition hover:border-primary/40 hover:text-primary focus-visible:ring-2 focus-visible:ring-baby-blue aria-expanded:border-primary/40 aria-expanded:text-primary lg:min-h-0";

const optionClass = (on: boolean) =>
  `flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${
    on
      ? "border-primary/50 bg-primary/10 text-foreground"
      : "border-white/[0.06] bg-white/[0.02] text-muted-foreground hover:border-primary/30 hover:bg-white/[0.04] hover:text-foreground"
  }`;

function ProblemBank() {
  const { t } = useI18n();
  const problemIndex = Route.useLoaderData();
  const navigate = useNavigate({ from: "/problem-bank/" });
  const urlSearch = Route.useSearch();
  const { contests, years, topics, difficulties, round, search } = useMemo(
    () => readProblemBankFilters(urlSearch),
    [urlSearch],
  );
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
    const next = { contests, years, topics, difficulties, round, search, ...patch };
    navigate({ search: toProblemBankSearch(next), replace: true, resetScroll: false });
  }
  const setContests = (contests: string[]) => update({ contests });
  const setYears = (years: number[]) => update({ years });
  const setTopics = (topics: string[]) => update({ topics });
  const setDifficulties = (difficulties: number[]) => update({ difficulties });
  const setSearch = (search: string) => update({ search });
  const [contestsOpen, setContestsOpen] = useState(false);
  const [yearsOpen, setYearsOpen] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);
  // Topics from a link that aren't chapter names still get a chip to turn them off.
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

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const topicSet = new Set(topics.map((x) => x.toLowerCase()));
    return problemIndex.filter((p) => {
      if (contests.length > 0 && !contests.includes(p.contest)) return false;
      if (years.length > 0 && !years.includes(p.year)) return false;
      if (topics.length && !p.topics.some((t) => topicSet.has(t.toLowerCase()))) return false;
      if (difficulties.length && !difficulties.includes(p.difficulty)) return false;
      if (round && (p.round ?? "").toLowerCase() !== round.toLowerCase()) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.id.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [problemIndex, contests, years, topics, difficulties, round, search]);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  // A stale ?page= past the end (e.g. the archive shrank) shows the last page.
  const page = Math.min(requestedPage, pages - 1);
  const rows = filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  function reset<T>(setter: (v: T) => void, value: T) {
    setter(value);
  }

  const hasFilters =
    contests.length > 0 ||
    years.length > 0 ||
    topics.length > 0 ||
    difficulties.length > 0 ||
    round ||
    search;

  return (
    <PageShell title={t("pb.title")} intro={t("pb.intro")}>
      {/* Filters: an open toolbar between hairlines */}
      <div className="border-y border-white/[0.06] py-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-expanded={contestsOpen}
            aria-controls="pb-filter-contests"
            onClick={() => setContestsOpen((v) => !v)}
            className={selectClass}
          >
            {contests.length
              ? `${contests.length} contest${contests.length > 1 ? "s" : ""}`
              : "Contests"}
          </button>

          <button
            type="button"
            aria-expanded={yearsOpen}
            aria-controls="pb-filter-years"
            onClick={() => setYearsOpen((v) => !v)}
            className={selectClass}
          >
            {years.length ? `${years.length} years` : "Years"}
          </button>

          <button
            type="button"
            aria-expanded={topicsOpen}
            aria-controls="pb-filter-topics"
            onClick={() => setTopicsOpen((v) => !v)}
            className={selectClass}
          >
            {topics.length ? `${topics.length} topics` : "Topics"}
          </button>

          {round ? (
            // Set by a round tag on a problem page; click to drop it.
            <button
              type="button"
              onClick={() => update({ round: "" })}
              title={t("pb.clearRound")}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/50 bg-primary/10 px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] tracking-widest text-primary uppercase transition hover:border-primary/70"
            >
              {round}
              <X size={12} aria-hidden="true" />
            </button>
          ) : null}

          {/* Difficulty: each star count is a toggle, named in words for
              screen readers and the tooltip, 44px tall below lg. */}
          <div
            role="group"
            aria-label={t("pb.difficulty")}
            className="flex items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-1.5 font-[family-name:var(--font-mono)] lg:px-2.5 lg:py-1"
          >
            {[1, 2, 3, 4, 5].map((n) => {
              const on = difficulties.includes(n);
              return (
                <button
                  key={n}
                  type="button"
                  title={t(`pb.diff.${n}` as TKey)}
                  aria-label={t(`pb.diff.${n}` as TKey)}
                  aria-pressed={on}
                  onClick={() => {
                    reset(
                      setDifficulties,
                      on ? difficulties.filter((d) => d !== n) : [...difficulties, n],
                    );
                  }}
                  className={`inline-flex min-h-11 min-w-9 items-center justify-center rounded-full px-1.5 text-xs transition focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none lg:min-h-0 lg:min-w-0 ${
                    on ? "text-primary" : "text-muted-foreground/75"
                  } hover:text-primary`}
                >
                  <span aria-hidden="true">{n}★</span>
                </button>
              );
            })}
          </div>

          <input
            value={search}
            onChange={(e) => reset(setSearch, e.target.value)}
            placeholder="Search titles…"
            className="min-w-[12rem] flex-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary/60"
          />

          {hasFilters && (
            <button
              type="button"
              onClick={() => navigate({ search: {}, replace: true, resetScroll: false })}
              className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
            >
              Clear
            </button>
          )}
        </div>

        {(contestsOpen || yearsOpen || topicsOpen) && (
          <div className="mt-4 space-y-5 border-t border-white/[0.06] pt-4">
            {contestsOpen && (
              <div id="pb-filter-contests">
                <p className="eyebrow mb-2 text-muted-foreground">Contests</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {CONTESTS.map((c) => {
                    const on = contests.includes(c);
                    return (
                      <label
                        key={c}
                        className={
                          on
                            ? `flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${contestStyle(c).badge}`
                            : optionClass(false)
                        }
                      >
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() =>
                            reset(
                              setContests,
                              on ? contests.filter((x) => x !== c) : [...contests, c],
                            )
                          }
                          className="h-4 w-4 rounded border-border bg-card text-primary accent-primary"
                        />
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 shrink-0 rounded-full ${contestStyle(c).dot}`}
                        />
                        <span>{c}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {yearsOpen && (
              <div id="pb-filter-years">
                <p className="eyebrow mb-2 text-muted-foreground">Years</p>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
                  {availableYears.map((y) => {
                    const on = years.includes(y);
                    return (
                      <label
                        key={y}
                        className={`${optionClass(on)} font-[family-name:var(--font-mono)]`}
                      >
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() =>
                            reset(setYears, on ? years.filter((x) => x !== y) : [...years, y])
                          }
                          className="h-4 w-4 rounded border-border bg-card text-primary accent-primary"
                        />
                        <span>{y}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {topicsOpen && (
              <div id="pb-filter-topics">
                <p className="eyebrow mb-2 text-muted-foreground">Topics</p>
                <div className="flex flex-wrap gap-1.5">
                  {topicChoices.map((t) => {
                    const on = topics.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() =>
                          reset(setTopics, on ? topics.filter((x) => x !== t) : [...topics, t])
                        }
                        className={`rounded-full border px-3 py-1 text-xs transition ${
                          on
                            ? "border-primary/60 bg-primary/15 text-primary"
                            : "border-white/[0.08] text-muted-foreground hover:border-primary/40 hover:text-primary"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Results: an open editorial list, rows separated by hairlines */}
      <section id="pb-results" aria-label="Problems" className="scroll-mt-24">
        <div className="eyebrow flex items-end justify-between border-b border-white/[0.06] pb-3 tracking-[0.2em] text-muted-foreground">
          <span>
            <span className="text-baby-blue">{total}</span> problems
          </span>
          <span>
            Page {page + 1} / {pages}
          </span>
        </div>

        {problemIndex.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No problems yet. Add a Markdown file in{" "}
            <span className="font-[family-name:var(--font-mono)] text-foreground">
              content/problems/
            </span>{" "}
            and it will appear here.
          </p>
        ) : (
          rows.length === 0 && (
            <p className="py-12 text-center text-sm text-muted-foreground">
              No problems match these filters yet.
            </p>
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
                      <span className="truncate">{p.topics.join(" · ")}</span>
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
          <div className="flex items-center justify-between pt-6">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => setPage(Math.max(0, page - 1))}
              className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] tracking-widest text-muted-foreground uppercase transition enabled:hover:text-primary disabled:opacity-35"
            >
              ← Previous
            </button>
            <button
              type="button"
              disabled={page + 1 >= pages}
              onClick={() => setPage(page + 1)}
              className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] tracking-widest text-muted-foreground uppercase transition enabled:hover:text-primary disabled:opacity-35"
            >
              Next →
            </button>
          </div>
        )}
      </section>
    </PageShell>
  );
}
