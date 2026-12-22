import { createFileRoute, useNavigate, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { PageShell } from "@/components/PageShell";
import { chip, focusRing, mono, monoLabel, textBtn } from "@/components/quiz/styles";
import { useI18n } from "@/lib/i18n";
import {
  KIND_LABEL,
  LEGACY_SECTION,
  RESOURCE_SECTION_SLUGS,
  SECTIONS,
  type Kind,
  resourceTitle,
  type Resource,
  type ResourceSectionSlug,
} from "@/lib/resources";
import { canonicalUrl } from "@/lib/seo";

/** Only old links carry `section`; it is swapped for the `#<slug>` anchor on arrival. */
type ResourcesSearch = { section?: ResourceSectionSlug };

export const Route = createFileRoute("/resources")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/resources") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/resources") },
      { title: "Resources · Constellio" },
      {
        name: "description",
        content:
          "Hand-picked astronomy olympiad resources, problem books and reading lists for learning observational astronomy.",
      },
      { property: "og:title", content: "Resources · Constellio" },
      {
        property: "og:description",
        content: "Hand-picked astronomy olympiad resources, problem books and reading lists.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  /**
   * Sections are reached by anchor (`/resources#books`). `?section=` is kept so
   * links shared before Dec 2026 (and its old slugs) still land on a section.
   */
  validateSearch: (search: Record<string, unknown>): ResourcesSearch => {
    const raw = typeof search.section === "string" ? search.section : "";
    const section = RESOURCE_SECTION_SLUGS.includes(raw as ResourceSectionSlug)
      ? (raw as ResourceSectionSlug)
      : LEGACY_SECTION[raw];
    return section ? { section } : {};
  },
  component: Resources,
});

/** Catalogue numbers run on across sections and never change when filtering. */
const OFFSETS = SECTIONS.map((_, s) =>
  SECTIONS.slice(0, s).reduce((sum, sec) => sum + sec.items.length, 0),
);
const TOTAL = SECTIONS.reduce((sum, sec) => sum + sec.items.length, 0);

/** Kinds in the order they first appear in the catalogue. */
const KINDS: Kind[] = [...new Set(SECTIONS.flatMap((s) => s.items.map((i) => i.kind)))];
const HAS_RO = SECTIONS.some((s) => s.items.some((i) => i.ro));

const pad = (n: number) => String(n).padStart(2, "0");

/** Lower case, no diacritics: "Culegere de probleme si…" matches "și". */
const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

function host(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
}

function scrollToSection(slug: string) {
  const el = document.getElementById(slug);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function Resources() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { section: legacy } = Route.useSearch();
  const hash = useRouterState({ select: (s) => s.location.hash });

  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<Kind | "all">("all");
  const [roOnly, setRoOnly] = useState(false);
  const [active, setActive] = useState<ResourceSectionSlug>(SECTIONS[0].slug);

  // An old `?section=` link: swap it for the anchor; the router scrolls there.
  useEffect(() => {
    if (!legacy) return;
    void navigate({ to: "/resources", search: {}, hash: legacy, replace: true });
  }, [legacy, navigate]);

  // An old `#anchor` (e.g. #online-materials, merged in Dec 2026): same swap.
  useEffect(() => {
    const target = LEGACY_SECTION[hash.replace(/^#/, "")];
    if (target) void navigate({ to: "/resources", search: {}, hash: target, replace: true });
  }, [hash, navigate]);

  // Light up the rail entry of the section being read.
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.slug)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!("IntersectionObserver" in window) || els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id as ResourceSectionSlug);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const q = fold(query.trim());

  /** Visible items per section, each with its fixed catalogue number. */
  const visible = useMemo(
    () =>
      SECTIONS.map((section, s) =>
        section.items
          .map((item, i) => ({ item, number: OFFSETS[s] + i + 1 }))
          .filter(({ item }) => {
            if (kind !== "all" && item.kind !== kind) return false;
            if (roOnly && !item.ro) return false;
            if (!q) return true;
            const hay = [
              resourceTitle(item, t),
              item.title,
              item.note ? t(item.note) : "",
              t(KIND_LABEL[item.kind]),
              t(section.title),
              item.href ? host(item.href) : "",
            ].join(" ");
            return q.split(/\s+/).every((word) => fold(hay).includes(word));
          }),
      ),
    [q, kind, roOnly, t],
  );

  const shown = visible.reduce((sum, v) => sum + v.length, 0);
  const filtered = q !== "" || kind !== "all" || roOnly;

  const reset = () => {
    setQuery("");
    setKind("all");
    setRoOnly(false);
  };

  /** Rail click: one smooth scroll here; the router only records the anchor. */
  const jump = (slug: ResourceSectionSlug) => {
    setActive(slug);
    scrollToSection(slug);
    void navigate({
      to: "/resources",
      hash: slug,
      replace: true,
      resetScroll: false,
      hashScrollIntoView: false,
    });
  };

  return (
    <PageShell title={t("res.title")} intro={t("res.intro")} wide>
      {/* minmax(0,1fr), not the implicit auto column: on phones the section
          chips scroll sideways, and an auto track grew to their full width,
          making the whole page ~2x the screen. */}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
        {/* ── Index rail: search, sections, type ───────────────────────── */}
        <aside
          aria-label={t("res.rail.label")}
          className="min-w-0 space-y-7 lg:sticky lg:top-24 lg:self-start"
        >
          <SearchField value={query} onChange={setQuery} />

          <nav aria-label={t("res.sections.label")}>
            <p className={monoLabel}>{t("res.sections.label")}</p>
            <ul className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0">
              {SECTIONS.map((section, s) => {
                const on = active === section.slug;
                const empty = visible[s].length === 0;
                return (
                  <li key={section.slug} className="shrink-0">
                    <a
                      href={`/resources#${section.slug}`}
                      aria-current={on ? "location" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        jump(section.slug);
                      }}
                      className={`relative flex min-h-11 items-center gap-3 rounded-full border px-4 text-sm whitespace-nowrap transition duration-300 lg:min-h-0 lg:rounded-none lg:border-0 lg:py-2.5 lg:pr-2 lg:pl-4 lg:whitespace-normal lg:before:absolute lg:before:inset-y-1.5 lg:before:left-0 lg:before:w-px lg:before:transition-colors ${focusRing} ${
                        on
                          ? "border-baby-blue/40 bg-baby-blue/[0.08] text-baby-blue lg:bg-transparent lg:before:bg-baby-blue/80"
                          : "border-white/[0.08] text-muted-foreground hover:border-white/20 hover:text-foreground lg:before:bg-white/[0.08] lg:hover:before:bg-white/25"
                      } ${empty ? "opacity-45" : ""}`}
                    >
                      <span
                        className={`${mono} text-[10.5px] tracking-[0.08em] tabular-nums ${
                          on ? "text-baby-blue/80" : "text-muted-foreground/55"
                        }`}
                      >
                        {section.items.length === 1
                          ? pad(OFFSETS[s] + 1)
                          : `${pad(OFFSETS[s] + 1)}–${pad(OFFSETS[s] + section.items.length)}`}
                      </span>
                      <span className="leading-snug">{t(section.title)}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div role="group" aria-label={t("res.type.label")}>
            <p className={monoLabel}>{t("res.type.label")}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={kind === "all"}
                onClick={() => setKind("all")}
                className={chip(kind === "all")}
              >
                {t("res.type.all")}
              </button>
              {KINDS.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={kind === k}
                  onClick={() => setKind(kind === k ? "all" : k)}
                  className={chip(kind === k)}
                >
                  {t(KIND_LABEL[k])}
                </button>
              ))}
              {HAS_RO ? (
                <button
                  type="button"
                  aria-pressed={roOnly}
                  onClick={() => setRoOnly((v) => !v)}
                  className={chip(roOnly)}
                >
                  <span className={`${mono} text-[10px] tracking-[0.12em]`}>RO</span>
                  {t("res.filter.ro")}
                </button>
              ) : null}
            </div>
          </div>

          <div aria-live="polite" className="min-h-11 lg:min-h-9">
            {filtered ? (
              <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-3">
                <span className={`${mono} text-[11px] tracking-[0.14em] text-baby-blue uppercase tabular-nums`}>
                  {t("res.shown", { n: shown, total: TOTAL })}
                </span>
                <button type="button" onClick={reset} className={textBtn}>
                  {t("res.reset")}
                </button>
              </div>
            ) : null}
          </div>
        </aside>

        {/* ── Catalogue ────────────────────────────────────────────────── */}
        <div className="min-w-0">
          {shown === 0 ? (
            <div className="flex gap-4 border-y border-white/[0.06] py-10">
              <EmptySky />
              <div>
                <p className="text-base font-semibold text-foreground">{t("res.empty.title")}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">{t("res.empty.body")}</p>
                <button type="button" onClick={reset} className={`${textBtn} mt-2`}>
                  {t("res.reset")}
                </button>
              </div>
            </div>
          ) : null}

          <div className={`space-y-16 ${shown === 0 ? "hidden" : ""}`}>
            {SECTIONS.map((section, s) => {
              const rows = visible[s];
              return (
                <section
                  key={section.slug}
                  id={section.slug}
                  aria-labelledby={`res-${s}`}
                  className="scroll-mt-24 lg:scroll-mt-28"
                >
                  <header className={rows.length === 0 ? "opacity-50" : ""}>
                    <div className="flex items-center gap-3">
                      <SectionMarker index={s} />
                      <span className="eyebrow text-primary/80">§ {pad(s + 1)}</span>
                    </div>
                    <h2
                      id={`res-${s}`}
                      className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-foreground md:text-[1.75rem]"
                    >
                      {t(section.title)}
                    </h2>
                    <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                      {t(section.intro)}
                    </p>
                  </header>

                  {rows.length > 0 ? (
                    <ol className="mt-6 border-t border-white/[0.06]">
                      {rows.map(({ item, number }) => (
                        <li key={item.title} className="border-b border-white/[0.06]">
                          <Row item={item} number={number} query={query.trim()} />
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p
                      className={`mt-6 border-y border-white/[0.06] py-4 ${mono} text-[11px] tracking-[0.14em] text-muted-foreground/60 uppercase`}
                    >
                      {t("res.empty.section")}
                    </p>
                  )}
                </section>
              );
            })}
          </div>

          <aside className="mt-16 flex gap-4 border-t border-white/[0.06] pt-8">
            <span
              aria-hidden="true"
              className="mt-2 size-1.5 shrink-0 rounded-full bg-baby-blue/70 shadow-[0_0_8px_var(--baby-blue-glow)]"
            />
            <div className="max-w-2xl">
              <h2 className="text-base font-semibold text-foreground">{t("res.more.title")}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {t("res.more.body")}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}

function SearchField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { t } = useI18n();
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div>
      <label htmlFor="res-search" className={monoLabel}>
        {t("res.search.label")}
      </label>
      <div className="relative mt-1">
        <Search
          size={14}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-muted-foreground/60"
        />
        <input
          ref={ref}
          id="res-search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && value) {
              e.preventDefault();
              onChange("");
            }
          }}
          placeholder={t("res.search.placeholder")}
          autoComplete="off"
          spellCheck={false}
          className={`min-h-11 w-full border-0 border-b border-white/[0.12] bg-transparent py-2.5 pr-10 pl-6 ${mono} text-[13px] text-foreground transition placeholder:text-muted-foreground/55 focus:border-baby-blue/70 focus:ring-0 focus:outline-none lg:min-h-9 [&::-webkit-search-cancel-button]:hidden`}
        />
        {value ? (
          <button
            type="button"
            aria-label={t("res.search.clear")}
            onClick={() => {
              onChange("");
              ref.current?.focus();
            }}
            className={`absolute top-1/2 right-0 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:text-foreground lg:size-8 ${focusRing}`}
          >
            <X size={14} aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>
  );
}

/** Marks the first case-insensitive match of the query in gold. */
function Highlight({ text, query }: { text: string; query: string }): ReactNode {
  if (!query) return text;
  const at = text.toLowerCase().indexOf(query.toLowerCase());
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-[2px] bg-primary/15 text-primary">
        {text.slice(at, at + query.length)}
      </mark>
      {text.slice(at + query.length)}
    </>
  );
}

function Row({ item, number, query }: { item: Resource; number: number; query: string }) {
  const { t } = useI18n();
  const [name, author] = resourceTitle(item, t).split(" — ");
  const linked = Boolean(item.href);

  const body = (
    <>
      {/* Index: catalogue number on a faint track, the star lights up on hover. */}
      <span className="relative flex items-start gap-2 pt-1">
        <span
          className={`${mono} text-xs tabular-nums transition-colors duration-300 ${
            linked
              ? "text-muted-foreground/55 group-hover:text-primary"
              : "text-muted-foreground/45"
          }`}
        >
          {pad(number)}
        </span>
        <span
          aria-hidden="true"
          className={`mt-[5px] size-1 rounded-full transition duration-300 ${
            linked
              ? "bg-white/25 group-hover:bg-primary group-hover:shadow-[0_0_8px_var(--gold-glow)] group-focus-visible:bg-baby-blue"
              : "bg-white/15"
          }`}
        />
      </span>

      <span className="min-w-0">
        <span
          className={`block text-base leading-snug font-semibold tracking-[-0.01em] text-foreground transition-colors duration-300 md:text-lg ${
            linked ? "group-hover:text-primary" : ""
          }`}
        >
          <Highlight text={name} query={query} />
        </span>
        {author ? (
          <span className="mt-1 block text-sm text-baby-blue/75">
            <Highlight text={author} query={query} />
          </span>
        ) : null}
        {item.note ? (
          <span className="mt-1.5 block max-w-2xl text-sm leading-relaxed text-muted-foreground">
            <Highlight text={t(item.note)} query={query} />
          </span>
        ) : null}
        <span className="mt-3 flex flex-wrap items-center gap-2 md:hidden">
          <Tags item={item} />
          {item.href ? <HostLabel href={item.href} /> : null}
        </span>
      </span>

      <span className="hidden flex-col items-end gap-2.5 self-start pt-1 md:flex">
        <span className="flex gap-2">
          <Tags item={item} />
        </span>
        {item.href ? <HostLabel href={item.href} /> : null}
      </span>
    </>
  );

  const rowClass =
    "group relative grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-3 py-5 pr-2 pl-3 transition-colors duration-300 before:absolute before:inset-y-3 before:left-0 before:w-px before:bg-transparent before:transition-colors md:grid-cols-[3.5rem_minmax(0,1fr)_auto] md:gap-x-5";

  return item.href ? (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${rowClass} hover:bg-white/[0.025] hover:before:bg-primary/60 focus-visible:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:ring-inset focus-visible:outline-none`}
    >
      {body}
      <span className="sr-only">({t("res.newTab")})</span>
    </a>
  ) : (
    <div className={rowClass}>{body}</div>
  );
}

function HostLabel({ href }: { href: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 ${mono} text-[11px] text-muted-foreground/70 transition-colors duration-300 group-hover:text-primary`}
    >
      {host(href)}
      <ArrowUpRight
        size={14}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </span>
  );
}

function Tags({ item }: { item: Resource }) {
  const { t } = useI18n();
  const tag = `rounded-full border border-white/[0.08] px-2 py-0.5 ${mono} text-[10px] tracking-[0.12em] uppercase whitespace-nowrap`;
  return (
    <>
      <span className={`${tag} text-muted-foreground`}>{t(KIND_LABEL[item.kind])}</span>
      {item.ro ? (
        <span className={`${tag} border-baby-blue/20 text-baby-blue/80`}>
          RO
        </span>
      ) : null}
    </>
  );
}

/** A small orbit with a body on it; the body sits at a different phase per section. */
function SectionMarker({ index }: { index: number }) {
  const angle = -Math.PI / 4 + index * ((2 * Math.PI) / 3);
  const x = 12 + 9 * Math.cos(angle);
  const y = 12 + 9 * Math.sin(angle);
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0">
      <circle cx={12} cy={12} r={9} fill="none" stroke="white" strokeOpacity={0.14} />
      <circle cx={12} cy={12} r={1.6} fill="oklch(0.84 0.15 76)" />
      <circle cx={x} cy={y} r={1.3} fill="oklch(0.86 0.07 227)" />
    </svg>
  );
}

/** An empty orbit: nothing found. */
function EmptySky() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 size-6 shrink-0">
      <circle
        cx={12}
        cy={12}
        r={9}
        fill="none"
        stroke="white"
        strokeOpacity={0.18}
        strokeDasharray="2 3"
      />
    </svg>
  );
}
