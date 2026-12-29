import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";

import { ArchiveButton } from "@/components/daily/ArchiveButton";
import { StreakBadge } from "@/components/daily/StreakBadge";
import { PageShell } from "@/components/PageShell";
import { SignedInReadout } from "@/components/SignedInAs";
import { dailySeed } from "@/lib/constellio";
import {
  DIFFICULTIES,
  constellioProgress,
  messierProgress,
  type DailyProgress,
  type Difficulty,
} from "@/lib/dailyGames";
import { DAILY_PUZZLES } from "@/lib/dailyPuzzles";
import type { StreakGame } from "@/lib/dailyStreak";
import { useI18n, type TKey } from "@/lib/i18n";
import { useSkyClock } from "@/lib/skyClock";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/daily-puzzles/")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/daily-puzzles") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/daily-puzzles") },
      { title: "Daily Puzzles · Constellio" },
      {
        name: "description",
        content: "Two daily astronomy games: Constellio and Messier of the Day.",
      },
      { property: "og:title", content: "Daily Puzzles · Constellio" },
      {
        property: "og:description",
        content: "Play Constellio or find the Messier of the Day. New puzzles every UTC day.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DailyPuzzlesHub,
});

/** Deterministic noise in [0, 1), so server and client draw the same specks. */
const rand = (i: number, seed: number) => {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const r1 = (n: number) => Math.round(n * 10) / 10;

type Progress = Record<Difficulty, DailyProgress>;
type HubProgress = { constellio: Progress; messier: Progress };

/**
 * Today's saved games, read from localStorage after mount (the server has no
 * storage), and again when another tab writes, the tab regains focus or the
 * UTC day rolls over. Null until read.
 */
function useTodayProgress(day: string): HubProgress | null {
  const [progress, setProgress] = useState<HubProgress | null>(null);
  useEffect(() => {
    const read = () => {
      const now = new Date();
      const { seed, key } = dailySeed(now);
      setProgress({
        constellio: Object.fromEntries(
          DIFFICULTIES.map((d) => [d, constellioProgress(d, key, seed)]),
        ) as Progress,
        messier: Object.fromEntries(
          DIFFICULTIES.map((d) => [d, messierProgress(d, key)]),
        ) as Progress,
      });
    };
    read();
    const onVisible = () => document.visibilityState === "visible" && read();
    window.addEventListener("storage", read);
    window.addEventListener("focus", read);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("storage", read);
      window.removeEventListener("focus", read);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [day]);
  return progress;
}

function DailyPuzzlesHub() {
  const { t } = useI18n();
  const { date, left, progress } = useSkyClock();
  const today = useTodayProgress(date);

  return (
    <PageShell
      eyebrow={date ? `${t("daily.log")} · ${date} UTC` : t("daily.log")}
      title={t("nav.daily")}
      intro={t("daily.intro")}
      note={
        <span className="block text-sm leading-relaxed">
          {t("daily.gym.before")}
          <Link
            to="/sky-gym"
            className="rounded-sm text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
          >
            Sky Gym
          </Link>
          {t("daily.gym.after")}
        </span>
      }
      wide
    >
      <SkyRuler left={left} progress={progress} />

      {/* Account: a quiet readout just under the countdown's rule. It hangs in
          the gap from a zero-height anchor, so nothing moves when it appears. */}
      <div className="relative mb-0">
        <div className="absolute inset-x-0 top-1 flex h-8 -translate-y-1/2 items-center">
          <SignedInReadout className="w-full" />
        </div>
      </div>

      {/*
        Two instruments side by side. Each plate is an 8-row subgrid of this
        grid (art, eyebrow, title, description, meta, today's log, link,
        calendar), so
        every row is as tall as the taller of the two and each line sits level
        with its neighbour, whatever the language. Stacked below lg, the
        second plate gets its own top margin.
      */}
      <div className="grid gap-x-14 pt-6 lg:grid-cols-2 [&>*+*]:mt-20 lg:[&>*+*]:mt-0">
        <Plate
          id="constellio"
          game="constellio"
          to="/daily-puzzles/constellio"
          fallbackTitle="Constellio"
          kind="daily.constellio.kind"
          desc="daily.constellio.desc"
          meta="daily.constellio.meta"
          cta="daily.constellio.cta"
          accent="gold"
          art={<ConstellioArt />}
          progress={today?.constellio ?? null}
          unit={(p) => (p.state === "solved" ? "daily.detail.hops" : "daily.detail.picks")}
        />
        <Plate
          id="messier-of-the-day"
          game="motd"
          to="/daily-puzzles/messier-of-the-day"
          fallbackTitle="Messier of the Day"
          kind="daily.messier.kind"
          desc="daily.messier.desc"
          meta="daily.messier.meta"
          cta="daily.messier.cta"
          accent="blue"
          art={<MessierArt />}
          progress={today?.messier ?? null}
          unit={() => "daily.detail.guesses"}
        />
      </div>

      <p className="mt-14 max-w-xl font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.14em] text-muted-foreground/60">
        {t("daily.local")}
      </p>
    </PageShell>
  );
}

/**
 * The observatory clock: a right-ascension scale that a gold bar fills as the
 * UTC day runs out, and the countdown to the next sky as a large readout.
 */
function SkyRuler({ left, progress }: { left: string; progress: number }) {
  const { t } = useI18n();
  const pct = Math.round(progress * 1000) / 10;
  const next = t("daily.next", { t: left });
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 border-b border-white/[0.06] pb-4">
      <div className="relative h-6 min-w-[17rem] flex-1">
        <div
          role="progressbar"
          aria-label={t("daily.progress")}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          aria-valuetext={next}
          className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden rounded-full bg-white/[0.06]"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary/40 to-primary transition-[width] duration-1000 ease-linear motion-reduce:transition-none"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 size-1.5 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_8px_var(--gold-glow)] transition-[left] duration-1000 ease-linear motion-reduce:transition-none"
          style={{ left: `${pct}%`, opacity: pct > 0 ? 1 : 0 }}
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex justify-between">
          {Array.from({ length: 25 }, (_, h) => (
            <span
              key={h}
              className={`w-px bg-white/20 ${h % 6 === 0 ? "h-3 bg-white/35" : "h-1.5"}`}
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-1 flex justify-between font-[family-name:var(--font-mono)] text-[10.5px] text-muted-foreground tabular-nums"
        >
          {["0h", "6h", "12h", "18h", "24h"].map((label) => (
            <span key={label} className="w-0 whitespace-nowrap first:w-auto last:w-auto">
              {label}
            </span>
          ))}
        </div>
      </div>
      {/* The readout: label, then the countdown, ticking each second. */}
      <div className="flex items-end gap-4">
        <div className="text-right">
          <p className="eyebrow text-baby-blue/70">{t("daily.nextLabel")}</p>
          <p className="mt-1 font-[family-name:var(--font-mono)] text-[10.5px] tracking-[0.14em] text-muted-foreground/70">
            {t("daily.resetsAt")}
          </p>
        </div>
        <p
          aria-hidden="true"
          className="font-mono text-3xl leading-none font-normal tracking-[0.02em] text-baby-blue tabular-nums md:text-4xl"
          style={{
            fontFamily: "var(--font-mono)",
            fontVariantNumeric: "tabular-nums slashed-zero",
          }}
        >
          {left}
        </p>
      </div>
    </div>
  );
}

type Accent = "gold" | "blue";
const ACCENT: Record<Accent, { text: string; line: string }> = {
  gold: { text: "text-primary", line: "bg-primary" },
  blue: { text: "text-baby-blue", line: "bg-baby-blue" },
};

/**
 * One instrument: line-art on top, typography below; the whole plate links to
 * the game. The pointer position feeds --px/--py, which the art's layers use
 * for a small parallax.
 */
function Plate({
  id,
  game,
  to,
  fallbackTitle,
  kind,
  desc,
  meta,
  cta,
  accent,
  art,
  progress,
  unit,
}: {
  id: string;
  game: StreakGame;
  to: "/daily-puzzles/constellio" | "/daily-puzzles/messier-of-the-day";
  fallbackTitle: string;
  kind: TKey;
  desc: TKey;
  meta: TKey;
  cta: TKey;
  accent: Accent;
  art: ReactNode;
  progress: Progress | null;
  unit: (p: Exclude<DailyProgress, { state: "idle" }>) => TKey;
}) {
  const { t, lang } = useI18n();
  const info = DAILY_PUZZLES[id];
  const title = info?.title || fallbackTitle;
  // English uses the editable `short` line from content/daily-puzzles/*.md.
  const description = lang === "en" && info?.short ? info.short : t(desc);
  const colors = ACCENT[accent];
  // The call to action follows today's progress: resume a game in progress,
  // review a finished day, or start.
  const states = progress ? DIFFICULTIES.map((d) => progress[d].state) : [];
  const ctaKey: TKey = states.includes("playing")
    ? "daily.cta.resume"
    : states.length && !states.includes("idle")
      ? "daily.cta.review"
      : cta;

  const track = (event: MouseEvent<HTMLAnchorElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const el = event.currentTarget;
    el.style.setProperty("--px", (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--py", (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
  };
  const reset = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty("--px", "0");
    event.currentTarget.style.setProperty("--py", "0");
  };

  return (
    <div className="row-span-8 grid grid-rows-subgrid">
      {/*
        The whole plate is one link: name it by its title and CTA only, and
        describe it with the blurb, so the art's label and the eyebrow aren't
        read as one long run-on link name. The calendar button sits below it.
      */}
      <Link
        to={to}
        aria-labelledby={`plate-${id}-title plate-${id}-cta`}
        aria-describedby={`plate-${id}-streak plate-${id}-desc plate-${id}-log`}
        onMouseMove={track}
        onMouseLeave={reset}
        style={{ "--px": 0, "--py": 0 } as CSSProperties}
        className="group row-span-7 grid grid-rows-subgrid rounded-3xl focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-none"
      >
        {/*
          One square frame for both arts: as wide as the column, capped at
          27rem (phones), 30rem (sm) and 33rem (lg). Both columns are equally
          wide, so both frames are the same size. Each SVG's viewBox is a square
          cropped to its sky disc, so the two outer rings come out the same
          diameter and share a centre line.
        */}
        <figure className="relative flex items-center justify-center [&>svg]:aspect-square [&>svg]:h-auto [&>svg]:w-full [&>svg]:max-w-[min(100%,27rem)] sm:[&>svg]:max-w-[min(100%,30rem)] lg:[&>svg]:max-w-[min(100%,33rem)]">
          {art}
        </figure>

        <p className={`eyebrow mt-8 max-w-xl ${colors.text} opacity-80`}>{t(kind)}</p>
        <div className="mt-3 flex max-w-xl items-center gap-3 md:gap-4">
          <h2
            id={`plate-${id}-title`}
            className="min-w-0 text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl"
          >
            {title}
          </h2>
          <StreakBadge id={`plate-${id}-streak`} game={game} />
        </div>
        <p
          id={`plate-${id}-desc`}
          className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground"
        >
          {description}
        </p>
        <p className="mt-4 max-w-xl font-[family-name:var(--font-mono)] text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
          {t(meta)}
        </p>
        <TodayLog id={`plate-${id}-log`} progress={progress} unit={unit} />
        <span
          className={`mt-6 inline-flex items-center gap-2 self-start justify-self-start text-sm font-semibold ${colors.text}`}
        >
          <span id={`plate-${id}-cta`} className="relative">
            {t(ctaKey)}
            <span
              aria-hidden="true"
              className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-[0.35] ${colors.line} opacity-60 transition-transform duration-500 group-hover:scale-x-100`}
            />
          </span>
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
      <ArchiveButton
        puzzle={game === "motd" ? "messier" : "constellio"}
        labelled
        className="mt-5 self-start justify-self-start"
      />
    </div>
  );
}

const STATUS_KEY: Record<DailyProgress["state"], TKey> = {
  idle: "daily.status.idle",
  playing: "daily.status.playing",
  solved: "daily.status.solved",
  forfeited: "daily.status.forfeited",
  failed: "daily.status.failed",
};

/**
 * Today's log under a plate: one hairline row per difficulty with a status
 * dot (gold solved, a breathing Polar Blue dot in progress, a hollow ring
 * when ended or not started) and the count in mono.
 */
function TodayLog({
  id,
  progress,
  unit,
}: {
  id: string;
  progress: Progress | null;
  unit: (p: Exclude<DailyProgress, { state: "idle" }>) => TKey;
}) {
  const { t } = useI18n();
  return (
    <div id={id} className="mt-6 max-w-xl">
      <p className="sr-only">{t("daily.status.label")}</p>
      <dl className="border-t border-white/[0.08] font-[family-name:var(--font-mono)] text-[11px] tracking-[0.14em] uppercase">
        {DIFFICULTIES.map((d) => {
          const p = progress?.[d];
          const tone =
            p?.state === "solved"
              ? "text-primary"
              : p?.state === "playing"
                ? "text-baby-blue"
                : "text-muted-foreground";
          return (
            <div
              key={d}
              className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 border-b border-white/[0.06] py-2.5"
            >
              <dt className="text-muted-foreground/70">
                {t(d === "easy" ? "game.easy" : "game.hard")}
              </dt>
              <dd className={`flex items-center gap-2 ${tone}`}>
                <StatusDot state={p?.state} />
                {p ? (
                  t(STATUS_KEY[p.state])
                ) : (
                  <span className="text-muted-foreground/50">{t("daily.status.loading")}</span>
                )}
              </dd>
              <dd className="text-right text-muted-foreground tabular-nums normal-case tracking-[0.08em]">
                {p && p.state !== "idle" ? (
                  <>
                    <span className="text-foreground/90">{p.count}</span> {t(unit(p))}
                  </>
                ) : (
                  <span aria-hidden="true" className="text-muted-foreground/40">
                    —
                  </span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

function StatusDot({ state }: { state: DailyProgress["state"] | undefined }) {
  const base = "size-1.5 shrink-0 rounded-full";
  if (state === "solved") return <span aria-hidden="true" className={`${base} bg-primary`} />;
  if (state === "playing")
    return (
      <span
        aria-hidden="true"
        className={`${base} bg-baby-blue shadow-[0_0_8px_var(--baby-blue-glow)] motion-safe:animate-pulse`}
      />
    );
  if (state === "forfeited" || state === "failed")
    return <span aria-hidden="true" className={`${base} border border-muted-foreground/70`} />;
  return <span aria-hidden="true" className={`${base} border border-white/20`} />;
}

/** Parallax depth: how far (px) a layer drifts at the plate's edge. */
const depth = (px: number): CSSProperties => ({
  translate: `calc(var(--px) * ${px}px) calc(var(--py) * ${px}px)`,
});
const LAYER = "transition-[translate] duration-500 ease-out motion-reduce:translate-none!";

// ---- Constellio: IAU-style borders and a hop chain ------------------------

const GOLD = "oklch(0.84 0.15 76)";
const ICE = "oklch(0.86 0.07 227)";

/** Stepped borders, like the real RA/Dec constellation boundaries. */
const REGIONS = {
  start: "M120,150 H210 V120 H270 V210 H240 V290 H150 V250 H120 Z",
  middle: "M270,120 H350 V90 H420 V200 H390 V260 H300 V210 H270 Z",
  end: "M390,200 H470 V250 H500 V330 H400 V300 H360 V260 H390 Z",
  north: "M210,120 V75 H330 V90 H350 V120 Z",
  south: "M150,290 H240 V330 H300 V260 H360 V300 H400 V350 H170 V320 H150 Z",
};

const FIGURES: [number, number][][] = [
  [
    [148, 182],
    [184, 168],
    [206, 199],
    [232, 186],
    [202, 252],
  ],
  [
    [298, 142],
    [330, 152],
    [362, 128],
    [396, 150],
    [380, 192],
  ],
  [
    [412, 232],
    [446, 242],
    [472, 292],
    [430, 312],
  ],
];

const SPECKS_C = Array.from({ length: 90 }, (_, i) => {
  const a = rand(i, 1) * Math.PI * 2;
  const d = Math.sqrt(rand(i, 2)) * 200;
  return { x: r1(300 + Math.cos(a) * d), y: r1(220 + Math.sin(a) * d), r: r1(0.5 + rand(i, 3)) };
});

function ConstellioArt() {
  return (
    <svg
      // Square crop around the sky disc (centre 300,220; outer ring r 218).
      viewBox="70 -10 460 460"
      role="img"
      aria-label="Constellation borders with a chain of hops"
      className="w-full overflow-visible"
    >
      <defs>
        <radialGradient id="constellio-glow">
          <stop offset="0%" stopColor={GOLD} stopOpacity={0.12} />
          <stop offset="100%" stopColor={GOLD} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Sky disc */}
      <circle cx={300} cy={220} r={230} fill="url(#constellio-glow)" />
      <circle
        cx={300}
        cy={220}
        r={205}
        fill="none"
        stroke="white"
        strokeOpacity={0.1}
        className="transition-[stroke-opacity] duration-500 group-hover:[stroke-opacity:0.2]"
      />
      <circle
        cx={300}
        cy={220}
        r={218}
        fill="none"
        stroke="white"
        strokeOpacity={0.05}
        strokeDasharray="1 7"
      />

      <g style={depth(4)} className={LAYER}>
        {SPECKS_C.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="white" fillOpacity={0.35} />
        ))}
      </g>

      {/* Borders: neighbours faint, the chain in gold */}
      <g style={depth(9)} className={LAYER} fill="none" strokeLinejoin="round">
        <path d={REGIONS.north} stroke="white" strokeOpacity={0.12} />
        <path d={REGIONS.south} stroke="white" strokeOpacity={0.12} />
        <path
          d={REGIONS.start}
          stroke={ICE}
          strokeOpacity={0.55}
          fill={ICE}
          fillOpacity={0.05}
          className="transition-[fill-opacity] duration-500 group-hover:[fill-opacity:0.1]"
        />
        <path d={REGIONS.middle} stroke={GOLD} strokeOpacity={0.4} />
        <path
          d={REGIONS.end}
          stroke={GOLD}
          strokeOpacity={0.6}
          fill={GOLD}
          fillOpacity={0.05}
          className="transition-[fill-opacity] duration-500 group-hover:[fill-opacity:0.1]"
        />
        {FIGURES.map((pts, i) => (
          <g key={i}>
            <polyline
              points={pts.map((p) => p.join(",")).join(" ")}
              stroke={GOLD}
              strokeOpacity={0.55}
              strokeWidth={1.2}
            />
            {pts.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={2.2} fill="white" fillOpacity={0.9} />
            ))}
          </g>
        ))}
      </g>

      {/* The hop chain across shared borders; it draws itself on hover */}
      <g style={depth(15)} className={LAYER}>
        <path
          d="M190,215 Q262,160 345,172 Q418,190 440,272"
          fill="none"
          stroke={GOLD}
          strokeWidth={1.5}
          strokeDasharray="4 6"
          className="opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        />
        <circle cx={190} cy={215} r={5} fill={ICE} />
        <circle cx={190} cy={215} r={11} fill="none" stroke={ICE} strokeOpacity={0.5} />
        <circle cx={345} cy={172} r={3.5} fill={GOLD} />
        <circle cx={440} cy={272} r={5} fill={GOLD} />
        <circle
          cx={440}
          cy={272}
          r={11}
          fill="none"
          stroke={GOLD}
          strokeOpacity={0.5}
          className="origin-center transition-transform duration-700 [transform-box:fill-box] group-hover:scale-150"
        />
      </g>
    </svg>
  );
}

// ---- Messier of the Day: a degree reticle and a star cluster ----------------

const CLUSTER = { x: 236, y: 166 };
const GUESSES = [
  { x: 112, y: 252 },
  { x: 300, y: 300 },
];

const SPECKS_M = Array.from({ length: 70 }, (_, i) => {
  // A globular cluster: dense core, thinning halo.
  const a = rand(i, 7) * Math.PI * 2;
  const d = Math.pow(rand(i, 8), 2) * 26;
  return {
    x: r1(CLUSTER.x + Math.cos(a) * d),
    y: r1(CLUSTER.y + Math.sin(a) * d),
    r: r1(0.4 + rand(i, 9) * 0.9),
  };
});

function MessierArt() {
  const c = 200;
  return (
    <svg
      // Square crop (centre 200,200) scaled so the tick ring (r 198) matches
      // Constellio's outer ring: 198 / 209 = 218 / 230.
      viewBox="-9 -9 418 418"
      role="img"
      aria-label="A degree reticle closing in on a star cluster"
      className="w-full overflow-visible"
    >
      <defs>
        <clipPath id="messier-field">
          <circle cx={c} cy={c} r={196} />
        </clipPath>
      </defs>

      {/* Reticle: degree rings, crosshair and a slowly turning tick ring */}
      <g style={depth(5)} className={LAYER} fill="none" stroke={ICE}>
        {[45, 90, 135, 180].map((r, i) => (
          <circle key={r} cx={c} cy={c} r={r} strokeOpacity={i === 3 ? 0.3 : 0.12} />
        ))}
        {[45, 90, 135].map((r, i) => (
          <text
            key={r}
            x={c + 4}
            y={c - r - 4}
            fill={ICE}
            fillOpacity={0.5}
            stroke="none"
            fontSize={9}
            fontFamily="var(--font-mono)"
          >
            {(i + 1) * 10}°
          </text>
        ))}
        <path
          d={`M${c},${c - 192} V${c - 12} M${c},${c + 12} V${c + 192} M${c - 192},${c} H${c - 12} M${c + 12},${c} H${c + 192}`}
          strokeOpacity={0.18}
        />
        <g className="origin-center transition-transform duration-[1600ms] ease-out [transform-box:view-box] group-hover:rotate-[30deg]">
          {Array.from({ length: 72 }, (_, i) => {
            const a = (i * 5 * Math.PI) / 180;
            const long = i % 6 === 0;
            const r0 = 186;
            const r2 = long ? 198 : 191;
            return (
              <line
                key={i}
                x1={r1(c + Math.cos(a) * r0)}
                y1={r1(c + Math.sin(a) * r0)}
                x2={r1(c + Math.cos(a) * r2)}
                y2={r1(c + Math.sin(a) * r2)}
                strokeOpacity={long ? 0.45 : 0.2}
              />
            );
          })}
        </g>
      </g>

      {/* Guesses: each draws the circle of its angular distance to the target */}
      <g style={depth(10)} className={LAYER} clipPath="url(#messier-field)">
        {GUESSES.map((g) => {
          const r = Math.hypot(g.x - CLUSTER.x, g.y - CLUSTER.y);
          return (
            <g key={`${g.x}-${g.y}`}>
              <circle
                cx={g.x}
                cy={g.y}
                r={r1(r)}
                fill="none"
                stroke={ICE}
                strokeOpacity={0.22}
                strokeDasharray="3 5"
                className="transition-[stroke-opacity] duration-500 group-hover:[stroke-opacity:0.4]"
              />
              <circle cx={g.x} cy={g.y} r={3} fill={ICE} fillOpacity={0.8} />
              <text
                x={g.x + 7}
                y={g.y + 3}
                fill={ICE}
                fillOpacity={0.6}
                fontSize={9}
                fontFamily="var(--font-mono)"
              >
                {Math.round(r / 4.5)}°
              </text>
            </g>
          );
        })}
      </g>

      {/* The target: a globular cluster in a gold bracket */}
      <g style={depth(16)} className={LAYER}>
        <circle cx={CLUSTER.x} cy={CLUSTER.y} r={30} fill={GOLD} fillOpacity={0.06} />
        {SPECKS_M.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="white" fillOpacity={0.85} />
        ))}
        <g
          fill="none"
          stroke={GOLD}
          strokeOpacity={0.75}
          className="origin-center transition-transform duration-500 [transform-box:fill-box] group-hover:scale-90"
        >
          <path
            d={`M${CLUSTER.x - 38},${CLUSTER.y - 26} v-12 h12 M${CLUSTER.x + 26},${CLUSTER.y - 38} h12 v12 M${CLUSTER.x + 38},${CLUSTER.y + 26} v12 h-12 M${CLUSTER.x - 26},${CLUSTER.y + 38} h-12 v-12`}
          />
        </g>
      </g>
    </svg>
  );
}
