import { useNavigate } from "@tanstack/react-router";
import { Command as CommandPrimitive } from "cmdk";
import { ArrowRight, ArrowUpRight, Loader2, Search } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import { ContestBadge } from "@/components/problems/ContestBadge";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CONTESTS_INFO } from "@/lib/contests";
import { DAILY_PUZZLES } from "@/lib/dailyPuzzles";
import { useI18n, type TKey } from "@/lib/i18n";
import { SECTIONS, resourceTitle, type ResourceSectionSlug } from "@/lib/resources";
import {
  loadProblemDocs,
  rankProblems,
  scoreFields,
  searchTerms,
  type Field,
  type ProblemSearchHit,
} from "@/lib/siteSearch";

/** A result from the pages bundled with the site (contests, resources, daily puzzles). */
type StaticHit = {
  key: string;
  title: string;
  detail: string;
  score: number;
  go:
    | { kind: "contest"; id: string }
    | { kind: "resources"; section: ResourceSectionSlug }
    | { kind: "external"; href: string }
    | {
        kind: "daily";
        to: "/daily-puzzles" | "/daily-puzzles/constellio" | "/daily-puzzles/messier-of-the-day";
      };
};

const DAILY: {
  id: string;
  fallback: string;
  desc: TKey;
  to: "/daily-puzzles/constellio" | "/daily-puzzles/messier-of-the-day";
}[] = [
  {
    id: "constellio",
    fallback: "Constellio",
    desc: "daily.constellio.desc",
    to: "/daily-puzzles/constellio",
  },
  {
    id: "messier-of-the-day",
    fallback: "Messier of the Day",
    desc: "daily.messier.desc",
    to: "/daily-puzzles/messier-of-the-day",
  },
];

const MAX_STATIC = 5;

/** Header search button plus the Ctrl/Cmd + K palette. */
export function GlobalSearch() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("search.open")}
        aria-keyshortcuts="Control+K Meta+K"
        className="group inline-flex size-11 items-center justify-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.02] text-muted-foreground transition duration-200 ease-in-out hover:border-baby-blue/35 hover:bg-white/[0.04] hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none lg:size-auto lg:h-8 lg:px-2.5 xl:w-48 xl:justify-between xl:pr-1 xl:pl-3"
      >
        <span className="inline-flex items-center gap-2">
          <Search
            size={14}
            aria-hidden="true"
            className="text-baby-blue/70 transition-colors duration-200 group-hover:text-baby-blue"
          />
          <span className="hidden text-[12.5px] text-muted-foreground/80 transition-colors group-hover:text-foreground xl:inline">
            {t("search.open")}
          </span>
        </span>
        <kbd className="hidden h-6 items-center rounded-full border border-white/[0.08] bg-white/[0.03] px-2 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.12em] text-muted-foreground/70 xl:inline-flex">
          {isMac ? "⌘ K" : "Ctrl K"}
        </kbd>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="top-[12vh] max-w-2xl translate-y-0 gap-0 overflow-hidden border-white/[0.08] bg-background/[0.97] p-0 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 sm:rounded-2xl [&>button:last-child]:hidden">
          <DialogTitle className="sr-only">{t("search.open")}</DialogTitle>
          <DialogDescription className="sr-only">{t("search.placeholder")}</DialogDescription>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          />
          {open ? <Palette onDone={() => setOpen(false)} /> : null}
        </DialogContent>
      </Dialog>
    </>
  );
}

function Palette({ onDone }: { onDone: () => void }) {
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [problems, setProblems] = useState<ProblemSearchHit[]>([]);
  const [loading, setLoading] = useState(false);

  const trimmed = query.trim();
  const terms = useMemo(() => searchTerms(trimmed), [trimmed]);

  // Problems are searched in the browser, over a static file fetched on first use.
  useEffect(() => {
    if (trimmed.length < 2) {
      setProblems([]);
      setLoading(false);
      return;
    }
    let live = true;
    setLoading(true);
    const timer = window.setTimeout(() => {
      loadProblemDocs()
        .then((docs) => live && setProblems(rankProblems(trimmed, docs)))
        .catch(() => live && setProblems([]))
        .finally(() => live && setLoading(false));
    }, 140);
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [trimmed]);

  const groups = useMemo(() => {
    const rank = (hits: StaticHit[]) =>
      hits
        .filter((h) => h.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_STATIC);
    const score = (fields: Field[]) => scoreFields(terms, fields);

    const contests = rank(
      CONTESTS_INFO.map((c) => ({
        key: `contest-${c.id}`,
        title: c.name[lang],
        detail: c.short[lang],
        score: score([
          { text: `${c.name.en} ${c.name.ro} ${c.id}`, weight: 10 },
          { text: `${c.short[lang]} ${c.categories[lang].join(" ")}`, weight: 4 },
          { text: c.description[lang], weight: 1 },
        ]),
        go: { kind: "contest" as const, id: c.id },
      })),
    );

    const resources = rank(
      SECTIONS.flatMap((section) => [
        {
          key: `section-${section.slug}`,
          title: t(section.title),
          detail: t(section.intro),
          score: score([
            { text: t(section.title), weight: 10 },
            { text: t(section.intro), weight: 2 },
          ]),
          go: { kind: "resources" as const, section: section.slug },
        },
        ...section.items.map((item) => {
          const [name, author] = resourceTitle(item, t).split(" — ");
          return {
            key: `res-${item.title}`,
            title: name,
            detail: [author, item.note ? t(item.note) : "", t(section.title)]
              .filter(Boolean)
              .join(" · "),
            score: score([
              { text: name, weight: 10 },
              { text: item.title === name ? "" : item.title, weight: 6 },
              { text: author ?? "", weight: 8 },
              { text: item.note ? t(item.note) : "", weight: 3 },
            ]),
            go: item.href
              ? { kind: "external" as const, href: item.href }
              : { kind: "resources" as const, section: section.slug },
          };
        }),
      ]),
    );

    const daily = rank([
      {
        key: "daily-hub",
        title: t("nav.daily"),
        detail: t("daily.intro"),
        score: score([
          { text: `${t("nav.daily")} daily puzzles`, weight: 10 },
          { text: t("daily.intro"), weight: 2 },
        ]),
        go: { kind: "daily" as const, to: "/daily-puzzles" as const },
      },
      ...DAILY.map((d) => {
        const info = DAILY_PUZZLES[d.id];
        const title = info?.title || d.fallback;
        return {
          key: `daily-${d.id}`,
          title,
          detail: t(d.desc),
          score: score([
            { text: `${title} ${d.fallback}`, weight: 10 },
            { text: `${info?.short ?? ""} ${t(d.desc)}`, weight: 3 },
          ]),
          go: { kind: "daily" as const, to: d.to },
        };
      }),
    ]);

    return { contests, resources, daily };
  }, [terms, lang, t]);

  function go(target: StaticHit["go"]) {
    onDone();
    switch (target.kind) {
      case "contest":
        void navigate({ to: "/our-contests", hash: `contest-${target.id}` });
        break;
      case "resources":
        void navigate({ to: "/resources", hash: target.section });
        break;
      case "external":
        window.open(target.href, "_blank", "noopener,noreferrer");
        break;
      case "daily":
        void navigate({ to: target.to });
        break;
    }
  }

  const nothing =
    trimmed.length > 0 &&
    !loading &&
    !problems.length &&
    !groups.contests.length &&
    !groups.resources.length &&
    !groups.daily.length;

  const count =
    problems.length + groups.contests.length + groups.resources.length + groups.daily.length;
  const scopes = [
    t("search.group.problems"),
    t("search.group.contests"),
    t("search.group.resources"),
    t("search.group.daily"),
  ];

  return (
    <CommandPrimitive shouldFilter={false} loop className="flex flex-col">
      <div className="flex items-center gap-3.5 px-5">
        <Search size={17} aria-hidden="true" className="shrink-0 text-baby-blue/70" />
        <CommandPrimitive.Input
          autoFocus
          value={query}
          onValueChange={setQuery}
          placeholder={t("search.placeholder")}
          className="h-16 w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground/55"
        />
        {loading ? (
          <Loader2
            size={15}
            aria-label={t("search.loading")}
            className="shrink-0 animate-spin text-baby-blue/70"
          />
        ) : null}
      </div>
      {/* What the index covers, in the site's mono catalogue voice. */}
      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-y border-white/[0.06] px-5 py-2 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] text-muted-foreground/50 uppercase">
        {scopes.map((scope, i) => (
          <span key={scope} className="inline-flex items-center gap-2.5">
            {i > 0 ? (
              <span aria-hidden="true" className="size-0.5 rounded-full bg-baby-blue/50" />
            ) : null}
            {scope}
          </span>
        ))}
      </p>

      <CommandPrimitive.List className="max-h-[min(58vh,30rem)] overflow-y-auto overscroll-contain px-3 pb-3 [color-scheme:dark] [scrollbar-color:oklch(1_0_0/0.14)_oklch(1_0_0/0.02)] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/[0.14] [&::-webkit-scrollbar-thumb:hover]:bg-white/[0.24] [&::-webkit-scrollbar-track]:bg-white/[0.02]">
        {!trimmed ? <EmptyState text={t("search.hint")} /> : null}
        {nothing ? <EmptyState text={t("search.empty")} /> : null}

        {problems.length ? (
          <CommandPrimitive.Group
            heading={<GroupHeading label={t("search.group.problems")} n={problems.length} />}
          >
            {problems.map((p) => (
              <Item
                key={p.id}
                value={`problem-${p.id}`}
                onSelect={() => {
                  onDone();
                  void navigate({ to: "/problem-bank/$id", params: { id: p.id } });
                }}
                title={p.title}
                meta={
                  <>
                    <ContestBadge contest={p.contest} year={p.year || undefined} />
                    <span className="font-[family-name:var(--font-mono)] text-[10.5px] tracking-wider text-muted-foreground/50">
                      {p.id}
                    </span>
                  </>
                }
                detail={p.snippet}
              />
            ))}
          </CommandPrimitive.Group>
        ) : null}

        <StaticGroup heading={t("search.group.contests")} hits={groups.contests} onGo={go} />
        <StaticGroup heading={t("search.group.resources")} hits={groups.resources} onGo={go} />
        <StaticGroup heading={t("search.group.daily")} hits={groups.daily} onGo={go} />
      </CommandPrimitive.List>

      <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] px-5 py-2.5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-muted-foreground/60 uppercase">
        <span className="hidden items-center gap-4 sm:flex">
          <KeyHint keys={["↑", "↓"]} label={t("search.keys.move")} />
          <KeyHint keys={["↵"]} label={t("search.keys.open")} />
          <KeyHint keys={["Esc"]} label={t("search.keys.close")} />
        </span>
        <span className="tabular-nums sm:ml-auto">
          {trimmed && !loading ? t("search.results", { n: count }) : "Constellio"}
        </span>
      </div>
    </CommandPrimitive>
  );
}

function KeyHint({ keys, label }: { keys: string[]; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {keys.map((k) => (
        <kbd
          key={k}
          className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-white/[0.1] bg-white/[0.03] px-1 text-[10px] tracking-normal text-muted-foreground/80"
        >
          {k}
        </kbd>
      ))}
      <span>{label}</span>
    </span>
  );
}

/** Group label with its count and a hairline running off to the right. */
function GroupHeading({ label, n }: { label: string; n: number }) {
  return (
    <span className="flex items-center gap-3 px-2 pt-4 pb-1.5 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.24em] text-primary/75 uppercase">
      {label}
      <span className="tracking-[0.12em] text-muted-foreground/40 tabular-nums">
        {String(n).padStart(2, "0")}
      </span>
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-gradient-to-r from-white/[0.1] to-transparent"
      />
    </span>
  );
}

/** A small orbit with a body on it: the empty and no-results state. */
function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-9">
        <circle cx={16} cy={16} r={13} fill="none" stroke="white" strokeOpacity={0.12} />
        <circle cx={16} cy={16} r={2} fill="oklch(0.84 0.15 76)" />
        <circle cx={25.2} cy={6.8} r={1.6} fill="oklch(0.86 0.07 227)" />
      </svg>
      <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}

function StaticGroup({
  heading,
  hits,
  onGo,
}: {
  heading: string;
  hits: StaticHit[];
  onGo: (go: StaticHit["go"]) => void;
}) {
  if (!hits.length) return null;
  return (
    <CommandPrimitive.Group heading={<GroupHeading label={heading} n={hits.length} />}>
      {hits.map((h) => (
        <Item
          key={h.key}
          value={h.key}
          onSelect={() => onGo(h.go)}
          title={h.title}
          detail={h.detail}
          external={h.go.kind === "external"}
        />
      ))}
    </CommandPrimitive.Group>
  );
}

/** One result: an editorial row between hairlines; the selected row gets a gold tick. */
function Item({
  value,
  onSelect,
  title,
  meta,
  detail,
  external = false,
}: {
  value: string;
  onSelect: () => void;
  title: string;
  meta?: ReactNode;
  detail?: string;
  external?: boolean;
}) {
  const Arrow = external ? ArrowUpRight : ArrowRight;
  return (
    <CommandPrimitive.Item
      value={value}
      onSelect={onSelect}
      className="group relative flex cursor-pointer items-start gap-3.5 rounded-lg px-3 py-3 outline-none transition-colors duration-200 ease-in-out data-[selected=true]:bg-white/[0.035]"
    >
      <span
        aria-hidden="true"
        className="absolute top-3 bottom-3 left-0 w-px scale-y-0 bg-primary transition-transform duration-200 ease-in-out group-data-[selected=true]:scale-y-100"
      />
      <Arrow
        size={14}
        aria-hidden="true"
        className="mt-[3px] shrink-0 text-muted-foreground/40 transition duration-200 ease-in-out group-data-[selected=true]:translate-x-0.5 group-data-[selected=true]:text-primary"
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-[family-name:var(--font-display)] text-[15px] leading-snug font-medium tracking-[-0.01em] text-foreground transition-colors duration-200 group-data-[selected=true]:text-primary">
          {title}
        </span>
        {meta ? (
          <span className="mt-1.5 flex min-w-0 items-center gap-2.5 text-xs">{meta}</span>
        ) : null}
        {detail ? (
          <span className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground/90">
            {detail}
          </span>
        ) : null}
      </span>
    </CommandPrimitive.Item>
  );
}
