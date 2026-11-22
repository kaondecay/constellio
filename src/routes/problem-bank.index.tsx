import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { PageShell } from "@/components/PageShell";
import { DifficultyStars } from "@/components/problems/Stars";
import { getProblemIndex } from "@/lib/problems.functions";
import { CONTESTS, PAGE_SIZE, TOPICS, YEARS } from "@/lib/problems";

export const Route = createFileRoute("/problem-bank/")({
  loader: () => getProblemIndex(),
  head: () => ({
    meta: [
      { title: "Problem bank · Constellio" },
      {
        name: "description",
        content:
          "Hundreds of astronomy olympiad problems from IOAA, IAO, USAAAO, ONAA and more, filterable by contest, year, topic and difficulty, with hints and full solutions.",
      },
      { property: "og:title", content: "Problem bank · Constellio" },
      {
        property: "og:description",
        content:
          "Astronomy olympiad problems with hints, answers and full solutions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProblemBank,
});

const selectClass =
  "rounded-full border border-border/60 bg-card/60 px-3 py-1.5 text-xs uppercase tracking-widest text-muted-foreground outline-none transition hover:border-primary/50 hover:text-primary focus:border-primary/60";

function ProblemBank() {
  const problemIndex = Route.useLoaderData();
  const [contests, setContests] = useState<string[]>([]);
  const [years, setYears] = useState<number[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const [difficulties, setDifficulties] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [contestsOpen, setContestsOpen] = useState(false);
  const [yearsOpen, setYearsOpen] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);

  const availableYears = useMemo(() => {
    const set = new Set<number>(YEARS);
    for (const p of problemIndex) {
      if (p.year > 0) set.add(p.year);
    }
    return Array.from(set).sort((a, b) => b - a);
  }, [problemIndex]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return problemIndex.filter((p) => {
      if (contests.length > 0 && !contests.includes(p.contest)) return false;
      if (years.length > 0 && !years.includes(p.year)) return false;
      if (topics.length && !p.topics.some((t) => topics.includes(t)))
        return false;
      if (difficulties.length && !difficulties.includes(p.difficulty))
        return false;
      if (q && !p.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [problemIndex, contests, years, topics, difficulties, search]);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const rows = filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  function reset<T>(setter: (v: T) => void, value: T) {
    setter(value);
    setPage(0);
  }

  const hasFilters =
    contests.length > 0 ||
    years.length > 0 ||
    topics.length > 0 ||
    difficulties.length > 0 ||
    search;

  return (
    <PageShell
      title="Problem bank"
      intro="Problems from past astronomy olympiads — IOAA, IAO, USAAAO, ONAA, BAAO and more. Filter by contest, year, topic and difficulty, then open a problem for hints, the final answer and a full solution."
    >
      {/* Filters */}
      <div className="rounded-2xl border border-border/50 bg-card/40 p-4 backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setContestsOpen((v) => !v)}
            className={selectClass}
          >
            {contests.length
              ? `${contests.length} contest${contests.length > 1 ? "s" : ""}`
              : "Contests"}
          </button>

          <button
            type="button"
            onClick={() => setYearsOpen((v) => !v)}
            className={selectClass}
          >
            {years.length ? `${years.length} years` : "Years"}
          </button>

          <button
            type="button"
            onClick={() => setTopicsOpen((v) => !v)}
            className={selectClass}
          >
            {topics.length ? `${topics.length} topics` : "Topics"}
          </button>

          <div className="flex items-center gap-1 rounded-full border border-border/60 bg-card/60 px-3 py-1">
            {[1, 2, 3, 4, 5].map((n) => {
              const on = difficulties.includes(n);
              return (
                <button
                  key={n}
                  type="button"
                  title={`${n} star${n > 1 ? "s" : ""}`}
                  onClick={() => {
                    reset(
                      setDifficulties,
                      on
                        ? difficulties.filter((d) => d !== n)
                        : [...difficulties, n],
                    );
                  }}
                  className={`rounded-full px-1.5 text-xs transition ${
                    on ? "text-primary" : "text-muted-foreground/50"
                  } hover:text-primary`}
                >
                  {n}★
                </button>
              );
            })}
          </div>

          <input
            value={search}
            onChange={(e) => reset(setSearch, e.target.value)}
            placeholder="Search titles…"
            className="min-w-[12rem] flex-1 rounded-full border border-border/60 bg-card/60 px-4 py-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary/60"
          />

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setContests([]);
                setYears([]);
                setTopics([]);
                setDifficulties([]);
                setSearch("");
                setPage(0);
              }}
              className="text-xs uppercase tracking-widest text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
            >
              Clear
            </button>
          )}
        </div>

        {(contestsOpen || yearsOpen || topicsOpen) && (
          <div className="mt-3 space-y-4 border-t border-border/40 pt-3">
            {contestsOpen && (
              <div>
                <p className="mb-2 text-[11px] uppercase tracking-widest text-muted-foreground">
                  Contests
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {CONTESTS.map((c) => {
                    const on = contests.includes(c);
                    return (
                      <label
                        key={c}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${
                          on
                            ? "border-primary/50 bg-primary/10 text-foreground"
                            : "border-border/40 bg-card/30 text-muted-foreground hover:border-primary/40 hover:bg-card/50 hover:text-foreground"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() =>
                            reset(
                              setContests,
                              on
                                ? contests.filter((x) => x !== c)
                                : [...contests, c],
                            )
                          }
                          className="h-4 w-4 rounded border-border bg-card text-primary accent-primary"
                        />
                        <span>{c}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {yearsOpen && (
              <div>
                <p className="mb-2 text-[11px] uppercase tracking-widest text-muted-foreground">
                  Years
                </p>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
                  {availableYears.map((y) => {
                    const on = years.includes(y);
                    return (
                      <label
                        key={y}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${
                          on
                            ? "border-primary/50 bg-primary/10 text-foreground"
                            : "border-border/40 bg-card/30 text-muted-foreground hover:border-primary/40 hover:bg-card/50 hover:text-foreground"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() =>
                            reset(
                              setYears,
                              on ? years.filter((x) => x !== y) : [...years, y],
                            )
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
              <div>
                <p className="mb-2 text-[11px] uppercase tracking-widest text-muted-foreground">
                  Topics
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {TOPICS.map((t) => {
                    const on = topics.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() =>
                          reset(
                            setTopics,
                            on ? topics.filter((x) => x !== t) : [...topics, t],
                          )
                        }
                        className={`rounded-full border px-3 py-1 text-xs transition ${
                          on
                            ? "border-primary/60 bg-primary/15 text-primary"
                            : "border-border/60 text-muted-foreground hover:border-primary/40 hover:text-primary"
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

      {/* Results */}
      <div className="rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-border/40 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>{total} problems</span>
          <span>
            Page {page + 1} / {pages}
          </span>
        </div>

        {problemIndex.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">
            No problems yet. Add a Markdown file in{" "}
            <span className="font-[family-name:var(--font-mono)] text-foreground">
              content/problems/
            </span>{" "}
            and it will appear here.
          </p>
        ) : (
          rows.length === 0 && (
            <p className="px-4 py-10 text-center text-sm text-muted-foreground">
              No problems match these filters yet.
            </p>
          )
        )}

        <ul className="space-y-2 py-2">
          {rows.map((p) => (
            <li key={p.id}>
              <Link
                to="/problem-bank/$id"
                params={{ id: p.id }}
                className="flex flex-col gap-2 rounded-xl border border-baby-blue/40 bg-card/40 px-4 py-3.5 transition hover:border-baby-blue/70 hover:bg-card/60 md:flex-row md:items-center md:gap-4"
              >
                <span className="flex-1 text-sm font-medium text-foreground">
                  {p.title}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {p.contest} · {p.year}
                </span>
                <span className="hidden max-w-[16rem] shrink-0 truncate text-xs text-muted-foreground md:block">
                  {p.topics.join(", ")}
                </span>
                <span className="shrink-0">
                  <DifficultyStars value={p.difficulty} />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {pages > 1 && (
          <div className="flex items-center justify-between border-t border-border/40 px-4 py-3">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="rounded-full border border-border/60 px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground transition enabled:hover:border-primary/60 enabled:hover:text-primary disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page + 1 >= pages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-full border border-border/60 px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground transition enabled:hover:border-primary/60 enabled:hover:text-primary disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </PageShell>
  );
}
