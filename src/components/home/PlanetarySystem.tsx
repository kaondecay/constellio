import { Link } from "@tanstack/react-router";
import {
  memo,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { Wordmark } from "@/components/Wordmark";
import { useI18n, type TKey } from "@/lib/i18n";

/**
 * Angular speed (radians per second) of the outermost orbit. Inner planets go
 * faster, Kepler-style, but softened (ω ∝ r^-0.5 rather than r^-1.5) so they
 * overtake one another only every few minutes.
 */
const BASE_SPEED = 0.05;
const OUTER_R = 46.5;
const speedOf = (r: number) => BASE_SPEED * Math.sqrt(OUTER_R / r);

const deg = (d: number) => (d * Math.PI) / 180;

/** Smallest angle between neighbouring planets at load, so labels never collide. */
const MIN_GAP = deg(38);

/**
 * Phones and tablets (< lg): planets scale with the stage, the system turns as
 * one rigid body (so the spacing chosen at load never changes), and the start
 * angles are tested over a full turn so no label ever touches another label,
 * a planet or the sun.
 */
const COMPACT_QUERY = "(max-width: 1023.98px)";
/** Stage width (px) the planet sizes above were drawn for. */
const DESKTOP_STAGE = 550;
const COMPACT_MIN_GAP = deg(48);
const COMPACT_SPEED = BASE_SPEED * 1.4;
/** Angular speed (rad/s) of planet i: Kepler-softened on desktop, one rigid turn in compact. */
const angularSpeed = (i: number, compact: boolean) =>
  compact ? COMPACT_SPEED : speedOf(PLANETS[i].orbit.r);
/** Sun disc incl. its ring, as a share of the stage width (radius). */
const SUN_R = 0.1 * 1.16;
/** Horizontal room beside the stage: the nav's 7% padding, as a share of the stage. */
const SIDE_ROOM = 0.07 / 0.86;

/**
 * Compact orbits are pushed 20% of the way out towards the outermost one, so
 * the innermost planet's label clears the sun when it passes over the top.
 */
function orbitOf(p: Planet, compact: boolean): Orbit {
  return compact ? { ...p.orbit, r: p.orbit.r + (OUTER_R - p.orbit.r) * 0.2 } : p.orbit;
}

/**
 * Compact: the two innermost planets carry their label above them while in
 * the upper half, so a label never hangs towards the sun (it glides across
 * when the planet passes level with the sun).
 */
const FLIP_BELOW_R = 33;
const labelAbove = (p: Planet, y: number) => orbitOf(p, true).r < FLIP_BELOW_R && y < 0;

/**
 * Irregular starting angles: every gap is MIN_GAP plus a random share of the
 * rest of the circle; the set is rotated at random and dealt to the planets in
 * shuffled order. Near-even spacings (which read as a polygon) are redrawn.
 */
function randomPhases(n: number, minGap = MIN_GAP): number[] {
  const slack = 2 * Math.PI - n * minGap;
  for (let attempt = 0; ; attempt++) {
    const weights = Array.from({ length: n }, () => -Math.log(1 - Math.random()));
    const total = weights.reduce((a, b) => a + b, 0);
    const gaps = weights.map((w) => minGap + (slack * w) / total);
    if (Math.max(...gaps) - Math.min(...gaps) < Math.min(deg(28), slack / 2) && attempt < 20)
      continue;
    let angle = Math.random() * 2 * Math.PI;
    const slots = gaps.map((g) => {
      const a = angle;
      angle += g;
      return a;
    });
    for (let i = slots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }
    return slots;
  }
}

/** An orbit: radius and centre offset, all in % of the (square) stage width. */
type Orbit = { r: number; cx: number; cy: number };

type Planet = {
  to: string;
  label: TKey;
  desc: TKey;
  /** Every planet has its own orbit; a few are slightly off-centre. */
  orbit: Orbit;
  size: number; // px
  sphere: CSSProperties;
  ringed?: boolean;
  moon?: boolean;
};

// Each destination gets its own world: a banded gold giant, a ringed ice
// planet, a violet world with a moon, a rust planet, a teal ocean world and a
// small cratered moon.
const PLANETS: Planet[] = [
  {
    to: "/problem-bank",
    label: "home.orbit.problems",
    desc: "home.orbit.desc.problems",
    orbit: { r: 46.5, cx: 0.8, cy: -0.6 },
    size: 56,
    sphere: {
      background:
        "radial-gradient(circle at 30% 28%, oklch(1 0 0 / 0.4), transparent 38%), repeating-linear-gradient(14deg, oklch(0.45 0.09 55 / 0.28) 0 3px, transparent 3px 8px), radial-gradient(circle at 36% 34%, oklch(0.92 0.12 85), oklch(0.78 0.15 70) 52%, oklch(0.45 0.11 55))",
      boxShadow: "inset -8px -10px 16px oklch(0 0 0 / 0.45), 0 0 28px oklch(0.82 0.15 76 / 0.35)",
    },
  },
  {
    to: "/quiz",
    label: "home.orbit.news",
    desc: "home.orbit.desc.quiz",
    orbit: { r: 31.5, cx: 0, cy: 0 },
    size: 40,
    ringed: true,
    sphere: {
      background:
        "radial-gradient(circle at 32% 30%, oklch(1 0 0 / 0.5), transparent 40%), radial-gradient(circle at 38% 36%, oklch(0.93 0.06 215), oklch(0.75 0.1 220) 55%, oklch(0.4 0.08 240))",
      boxShadow: "inset -6px -8px 12px oklch(0 0 0 / 0.45), 0 0 22px oklch(0.86 0.07 227 / 0.35)",
    },
  },
  {
    to: "/daily-puzzles",
    label: "home.orbit.daily",
    desc: "home.orbit.desc.daily",
    orbit: { r: 21.5, cx: 0, cy: 0 },
    size: 30,
    moon: true,
    sphere: {
      background:
        "radial-gradient(circle at 32% 30%, oklch(1 0 0 / 0.4), transparent 42%), radial-gradient(circle at 38% 36%, oklch(0.8 0.1 305), oklch(0.58 0.15 300) 55%, oklch(0.3 0.09 290))",
      boxShadow: "inset -5px -7px 10px oklch(0 0 0 / 0.45), 0 0 20px oklch(0.6 0.15 300 / 0.35)",
    },
  },
  {
    to: "/our-contests",
    label: "home.orbit.contest",
    desc: "home.orbit.desc.contest",
    orbit: { r: 41, cx: -1, cy: 0.7 },
    size: 42,
    sphere: {
      background:
        "radial-gradient(circle at 32% 30%, oklch(1 0 0 / 0.35), transparent 40%), radial-gradient(circle at 70% 65%, oklch(0.4 0.1 35 / 0.6), transparent 30%), radial-gradient(circle at 38% 36%, oklch(0.78 0.13 50), oklch(0.6 0.16 38) 55%, oklch(0.33 0.1 30))",
      boxShadow: "inset -6px -8px 12px oklch(0 0 0 / 0.45), 0 0 20px oklch(0.62 0.16 40 / 0.3)",
    },
  },
  {
    to: "/resources",
    label: "home.orbit.resources",
    desc: "home.orbit.desc.resources",
    orbit: { r: 36, cx: 0.6, cy: 0.9 },
    size: 34,
    sphere: {
      background:
        "radial-gradient(circle at 32% 30%, oklch(1 0 0 / 0.4), transparent 40%), radial-gradient(ellipse at 60% 40%, oklch(0.75 0.12 150 / 0.55), transparent 35%), radial-gradient(circle at 38% 36%, oklch(0.78 0.09 190), oklch(0.55 0.1 200) 55%, oklch(0.28 0.06 220))",
      boxShadow: "inset -6px -8px 12px oklch(0 0 0 / 0.45), 0 0 20px oklch(0.7 0.1 190 / 0.3)",
    },
  },
  {
    to: "/contact",
    label: "home.orbit.contact",
    desc: "home.orbit.desc.contact",
    orbit: { r: 27, cx: -0.4, cy: -0.3 },
    size: 22,
    sphere: {
      background:
        "radial-gradient(circle at 62% 58%, oklch(0.55 0.01 260 / 0.7) 0 9%, transparent 11%), radial-gradient(circle at 34% 64%, oklch(0.55 0.01 260 / 0.6) 0 6%, transparent 8%), radial-gradient(circle at 38% 36%, oklch(0.93 0.01 260), oklch(0.72 0.015 260) 55%, oklch(0.38 0.02 265))",
      boxShadow: "inset -4px -5px 8px oklch(0 0 0 / 0.45), 0 0 14px oklch(1 0 0 / 0.15)",
    },
  },
];

/**
 * The planet's offset from the stage centre as a GPU transform. `cqw` is 1% of
 * the stage width (the stage is a size container), so no layout runs per
 * frame: animating left/top caused sub-pixel snapping, i.e. the jitter.
 */
function transform(p: Planet, phase: number, t: number) {
  const a = phase + t * speedOf(p.orbit.r);
  const x = p.orbit.cx + p.orbit.r * Math.cos(a);
  const y = p.orbit.cy + p.orbit.r * Math.sin(a);
  return `translate3d(${x.toFixed(3)}cqw, ${y.toFixed(3)}cqw, 0)`;
}

type Box = { l: number; t: number; r: number; b: number };
const hit = (a: Box, b: Box) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;

/** Does a box touch a circle of radius r around the stage centre (the sun)? */
function hitsCircle(b: Box, r: number) {
  const x = Math.max(b.l, Math.min(0, b.r));
  const y = Math.max(b.t, Math.min(0, b.b));
  return x * x + y * y < r * r;
}

/** Label top relative to the planet centre (px): below it, or above it when flipped. */
const labelTop = (size: number, h: number, above: boolean) =>
  above ? -(size / 2 + 6 + h) : size / 2 + 6;

/** Where a label sits (px, stage-centred), nudged sideways to stay inside the stage. */
function labelBox(
  x: number,
  y: number,
  size: number,
  w: number,
  h: number,
  bound: number,
  above = false,
) {
  const left = Math.max(-bound, Math.min(bound - w, x - w / 2));
  const top = y + labelTop(size, h, above);
  return {
    box: { l: left - 4, t: top - 2, r: left + w + 4, b: top + h + 2 },
    dx: left - (x - w / 2),
  };
}

/**
 * Compact layout: how many steps of one full rigid turn have a collision for
 * these start angles (0 = labels stay clear all the way round).
 */
function collisions(
  phases: number[],
  W: number,
  sizes: number[],
  labels: { w: number; h: number }[],
) {
  const bound = W / 2 + W * SIDE_ROOM - 2;
  const sun = SUN_R * W + 2;
  let bad = 0;
  for (let step = 0; step < 90; step++) {
    const turn = (step / 90) * 2 * Math.PI;
    const pos = PLANETS.map((p, i) => {
      const o = orbitOf(p, true);
      return {
        x: ((o.cx + o.r * Math.cos(phases[i] + turn)) * W) / 100,
        y: ((o.cy + o.r * Math.sin(phases[i] + turn)) * W) / 100,
      };
    });
    const spheres = pos.map(({ x, y }, i) => {
      const r = sizes[i] / 2 + 3;
      return { l: x - r, t: y - r, r: x + r, b: y + r };
    });
    const boxes = pos.map(
      ({ x, y }, i) =>
        labelBox(x, y, sizes[i], labels[i].w, labels[i].h, bound, labelAbove(PLANETS[i], y)).box,
    );
    let clash = false;
    for (let i = 0; i < PLANETS.length && !clash; i++) {
      if (hitsCircle(boxes[i], sun)) clash = true;
      for (let j = 0; j < PLANETS.length && !clash; j++) {
        if (i === j) continue;
        if (
          hit(boxes[i], spheres[j]) ||
          (j > i && (hit(boxes[i], boxes[j]) || hit(spheres[i], spheres[j])))
        )
          clash = true;
      }
    }
    if (clash) bad++;
  }
  return bad;
}

/** Start angles whose labels never collide during a rigid turn (or the best found). */
function compactPhases(W: number, sizes: number[], labels: { w: number; h: number }[]) {
  let best = randomPhases(PLANETS.length, COMPACT_MIN_GAP);
  let bestBad = collisions(best, W, sizes, labels);
  for (let attempt = 0; attempt < 400 && bestBad > 0; attempt++) {
    const phases = randomPhases(PLANETS.length, COMPACT_MIN_GAP);
    const bad = collisions(phases, W, sizes, labels);
    if (bad < bestBad) [best, bestBad] = [phases, bad];
  }
  return best;
}

type Layout = { compact: boolean; width: number; scale: number };

/** Pointer travel (px) before a press on a planet becomes a drag, not a click. */
const DRAG_THRESHOLD = 5;

type Drag = {
  i: number;
  pointerId: number;
  x0: number;
  y0: number;
  /** Past the threshold: the planet follows the pointer, the click is dropped. */
  moved: boolean;
  /** Pointer angle around the planet's orbit centre (rad, screen y down). */
  theta: number | null;
};

/** Placeholder angles for the server render; planets stay hidden until placed. */
const SSR_PHASES = PLANETS.map((_, i) => (i * 2 * Math.PI) / PLANETS.length);

/*
 * Entrance: one clock, t = 0 → 1 over INTRO_MS, driven by the orbit's own
 * requestAnimationFrame loop (no separate timer that StrictMode's dev
 * unmount could cancel). The sun starts large in the bottom-left corner,
 * sweeps up through a loop near the centre-top and eases into its place;
 * each planet spirals in from a wide outer loop onto its live orbit
 * position, so at t = 1 it is exactly where the orbit puts it and simply
 * carries on.
 */
const INTRO_MS = 3100;
/**
 * The entrance waits for the window `load` event (or readyState "complete")
 * and `document.fonts.ready`, then SETTLE_MS more, so hydration, fonts and the
 * stage size are final before the first transform is written. READY_CAP_MS
 * after mount it starts anyway, so a slow image can never stall it.
 */
const SETTLE_MS = 250;
const READY_CAP_MS = 3000;
/**
 * Backup clock (ms): if no animation frame has run for this long while the
 * entrance plays, a timer steps it instead. Browsers may hold frames back
 * (a busy dev-server load, a background or embedded tab) until the next
 * input, which used to freeze the page on t = 0 until a click.
 */
const STALL_MS = 120;
/**
 * Stacked layouts (< lg, COMPACT_QUERY: the system sits below the hero)
 * are scroll-gated: once the page has loaded, the system stays parked at
 * t = 0 (hidden) until the first scroll past this many px, then plays at
 * once. A page that loads already scrolled past it (restored scroll) plays
 * after the usual settle. No READY_CAP_MS auto-start there.
 */
const SCROLL_START_PX = 4;
/** t at which the hero copy starts fading in (the large sun has swept clear of it). */
export const HERO_AT = 0.58;
/** The hero's fade, from HERO_AT to the end of the entrance (ms). */
export const HERO_FADE_MS = Math.round((1 - HERO_AT) * INTRO_MS);

/*
 * Planets: polar capture. Each one is already circling far outside the
 * viewport and spirals in onto its own ring: its radius shrinks from
 * `ring + extra` to the ring, and an extra sweep (rad) unwinds to 0, both
 * with zero slope at p = 1, so it joins its live orbit without a snap.
 */
/** Planet start times (t), staggered within 0–0.25; each one still lands at t = 1. */
const STAGGER = [0.1, 0, 0.18, 0.05, 0.14, 0.22];
/**
 * A planet's orbit ring stays invisible while it spirals in and fades in
 * over the last stretch of its capture, p = RING_FROM → 1, reaching its
 * resting opacity exactly as the planet locks onto it.
 */
const RING_FROM = 0.78;
/** Extra angular sweep (rad), 1.2π–2.4π, alternating direction. */
const SWEEP = [1.6, -2.1, 1.3, -2.4, 1.9, -1.5].map((k) => k * Math.PI);
/** Extra start radius (cqw) beyond the ring; raised further if that is still on-screen. */
const EXTRA_R = [72, 86, 64, 90, 60, 78];
/**
 * Two non-harmonic wobbles (3.3π and 5.7π per flight) on the radius (cqw)
 * and the angle (rad), with per-planet phases, so every path is eccentric
 * and a little chaotic, and no two planets move in step.
 */
const WOBBLE_R = [12, 15, 10, 16, 11, 14];
const WOBBLE_A = [0.32, 0.38, 0.28, 0.42, 0.3, 0.36];
const WOBBLE_PHI = [0, 1.3, 2.1, 0.7, 2.8, 1.8];
const WOBBLE_PSI = [2.4, 0.4, 1.6, 2.9, 0.9, 2.2];
/** Wobble envelope: strictly 0 at p = 0 and p = 1, largest early in the flight. */
const wobbleEnvelope = (p: number) => (1 - p) * (1 - p) * Math.sin(Math.PI * p);
const wobble = (i: number, p: number, mix: number) =>
  Math.sin(3.3 * Math.PI * p + WOBBLE_PHI[i]) + mix * Math.cos(5.7 * Math.PI * p + WOBBLE_PSI[i]);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
/** Smoothstep: 0 → 1 with zero slope at both ends. */
const smooth = (p: number) => p * p * (3 - 2 * p);

/*
 * Sun: from the lower-left of the viewport, mostly left to right and rising
 * gently, along a shallow cubic Bezier straight towards its place, with one
 * wide, unhurried loop on the way. All offsets are px from the sun's resting
 * centre; the path ends exactly at (0, 0) with scale 1.
 */
/** Sun start scale (× resting size), clamped to this range. */
const SUN_SCALE_MIN = 2.4;
const SUN_SCALE_MAX = 3;
/**
 * Visible reach of the sun's aura, in sun radii: the entrance aura spans
 * -160% insets (4.2 r) and its gradient ends at 68%, so ≈ 2.86 r. The sun
 * starts with its centre this far left of the viewport, disc and aura
 * entirely off-screen.
 */
const SUN_AURA = 2.9;
/** Entrance time (t) spent in the loop: the middle of the journey. */
const LOOP_FROM = 0.2;
const LOOP_TO = 0.65;
/**
 * Gentle ease-in-out for the sun's travel and scale: a sine in-out on
 * t^0.7, so it starts and lands at rest but is past the hero column by
 * HERO_AT (e ≈ 0.77 there).
 */
const sunEase = (t: number) => (1 - Math.cos(Math.PI * Math.pow(t, 0.7))) / 2;

type Point = { x: number; y: number };

type IntroGeometry = {
  /** Sun path (px from its resting centre): start, two Bezier controls, start scale. */
  start: Point;
  c1: Point;
  c2: Point;
  /** Loop radius (px), and the unit travel direction and its upward normal. */
  loop: number;
  dir: Point;
  up: Point;
  scale: number;
  /** Distance (cqw) from the stage centre that is beyond every viewport corner. */
  reach: number;
};

/** Cubic Bezier from p0 to the resting centre (0, 0). */
function bezierToRest(p0: Point, c1: Point, c2: Point, e: number): Point {
  const u = 1 - e;
  const a = u * u * u;
  const b = 3 * u * u * e;
  const c = 3 * u * e * e;
  return { x: a * p0.x + b * c1.x + c * c2.x, y: a * p0.y + b * c1.y + c * c2.y };
}

/** How the page should reveal the hero: fade it in, or show it as is. */
export type IntroLanding = "settle" | "static";

/**
 * Memoised: it takes no props, so parent re-renders (hover elsewhere on the
 * home page) skip it. A language switch still re-renders it through the i18n
 * context, which only swaps label text; orbit state lives in refs.
 */
export const PlanetarySystem = memo(function PlanetarySystem({
  onLanded,
}: {
  /** Called once: as the sun settles (t = HERO_AT ≈ 0.58), or at once when there is no entrance. */
  onLanded?: (how: IntroLanding) => void;
}) {
  const { t, lang } = useI18n();
  const onLandedRef = useRef(onLanded);
  onLandedRef.current = onLanded;
  const sunRef = useRef<HTMLDivElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);
  // Entrance state that must outlive an effect re-run (StrictMode, a
  // resize or a language switch mid-entrance): progress so far (t), whether
  // it has finished, the measured start geometry, and whether the hero was told.
  const introProgress = useRef(0);
  const introDone = useRef(false);
  const introGeo = useRef<IntroGeometry | null>(null);
  const heroTold = useRef(false);
  // Sun and orbit rings are held hidden until the entrance starts, so the
  // resting sun never flashes first: `intro-hold` in the server HTML (with a
  // CSS failsafe, see styles.css), `intro-wait` once mounted (JS-owned).
  const [introStarted, setIntroStarted] = useState(false);
  // True once the page has loaded and settled (see SETTLE_MS): the entrance
  // starts only then.
  const [ready, setReady] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const anchors = useRef<(HTMLAnchorElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  // Orbit rings, by planet index: the entrance writes their opacity.
  const ringRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const hoveredRef = useRef<number | null>(null);
  hoveredRef.current = hovered;
  // Random angles are drawn on mount, not during render, so server and client
  // HTML match; the planets fade in once they have their places.
  const [placed, setPlaced] = useState(false);
  // Measured on the client: compact (< lg) or not, and the stage width.
  const [layout, setLayout] = useState<Layout | null>(null);
  const scale = layout?.scale ?? 1;
  const compact = layout?.compact ?? false;
  // Dragging: each planet's angle offset (rad) on top of its orbital motion,
  // kept after release so it carries on orbiting from where it was dropped.
  const offsets = useRef<number[]>(PLANETS.map(() => 0));
  const dragRef = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const [dragging, setDragging] = useState<number | null>(null);
  /** Re-places the planets at the current orbit time (set by the layout effect). */
  const placeNow = useRef<(() => void) | null>(null);
  // Orbit state that outlives the layout effect: start angles (dealt once),
  // the layout they were dealt for, orbit time (s) and the hover-eased speed.
  const phasesRef = useRef<number[] | null>(null);
  const phasesMode = useRef(false);
  const timeRef = useRef(0);
  const speedRef = useRef(1);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const query = window.matchMedia(COMPACT_QUERY);
    const measure = () => {
      const width = Math.round(stage.clientWidth);
      const isCompact = query.matches;
      const next = isCompact ? Math.min(1, Math.max(0.55, width / DESKTOP_STAGE)) : 1;
      setLayout((prev) =>
        prev && prev.width === width && prev.compact === isCompact
          ? prev
          : { compact: isCompact, width, scale: next },
      );
    };
    measure();
    // Width only: a phone's URL bar changing the height must not re-deal planets.
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    query.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", measure);
    };
  }, []);

  // Page readiness: load (or already complete) → fonts → visible tab →
  // SETTLE_MS; the load wait is capped at READY_CAP_MS after mount. Stacked
  // layouts then also wait for the first scroll (see SCROLL_START_PX).
  useEffect(() => {
    let cancelled = false;
    let settleTimer = 0;
    let loaded = false;
    const stacked = window.matchMedia(COMPACT_QUERY);
    const scrollGated = stacked.matches;
    if (scrollGated && !heroTold.current) {
      // The hero is on top and never waits for the system below it: show
      // it as is (its CSS hold only applies from lg up, see styles.css).
      heroTold.current = true;
      onLandedRef.current?.("static");
    }
    const start = () => {
      if (!cancelled) setReady(true);
    };
    const settle = () => {
      if (cancelled || settleTimer) return;
      if (document.visibilityState === "hidden") {
        // A tab opened in the background plays its entrance when it is shown.
        document.addEventListener("visibilitychange", settle, { once: true });
        return;
      }
      settleTimer = window.setTimeout(start, SETTLE_MS);
    };
    const stopWaiting = () => {
      window.removeEventListener("scroll", onScroll);
      stacked.removeEventListener("change", onLayoutChange);
    };
    // The smallest scroll starts it at once (the page has long settled).
    function onScroll() {
      if (window.scrollY <= SCROLL_START_PX) return;
      stopWaiting();
      start();
    }
    // Turned or widened into the side-by-side layout while parked: play now.
    function onLayoutChange() {
      if (stacked.matches) return;
      stopWaiting();
      settle();
    }
    /** Page loaded and fonts ready (or the cap): start, or wait for a scroll. */
    const loadedNow = () => {
      if (cancelled || loaded) return;
      loaded = true;
      if (!scrollGated || window.scrollY > SCROLL_START_PX) {
        settle();
        return;
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      stacked.addEventListener("change", onLayoutChange);
    };
    const afterLoad = () => {
      window.removeEventListener("load", afterLoad);
      const fonts = document.fonts?.ready ?? Promise.resolve();
      void fonts.then(loadedNow, loadedNow);
    };
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad);
    const cap = window.setTimeout(loadedNow, READY_CAP_MS);
    return () => {
      cancelled = true;
      stopWaiting();
      window.removeEventListener("load", afterLoad);
      document.removeEventListener("visibilitychange", settle);
      window.clearTimeout(settleTimer);
      window.clearTimeout(cap);
    };
  }, []);

  // Move planets by writing styles directly (no React re-render per frame).
  // Speed eases to 0 on hover and back to 1, so the orbit pauses smoothly.
  useEffect(() => {
    if (!layout) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Hold everything (sun, rings, planets, hero) until the page has settled
    // and the stage has a real width; reduced motion shows the resting state
    // at once. Nothing is written before then, so hydration can't undo it.
    if (!introDone.current && !reduced && (!ready || layout.width <= 0)) return;
    const sizes = PLANETS.map((p) => p.size * layout.scale);
    const labels = labelRefs.current.map((el) => ({
      w: el?.offsetWidth ?? 80,
      h: el?.offsetHeight ?? 16,
    }));
    const bound = layout.width / 2 + layout.width * SIDE_ROOM - 2;
    // Start angles are dealt once per mount. A resize, a language switch or a
    // re-run of this effect keeps every planet where it is: positions are in
    // cqw, so a new width only rescales them.
    if (!phasesRef.current) {
      phasesRef.current = layout.compact
        ? compactPhases(layout.width, sizes, labels)
        : randomPhases(PLANETS.length);
      phasesMode.current = layout.compact;
    } else if (phasesMode.current !== layout.compact) {
      // Compact and desktop turn at different speeds: rebase the start angles
      // (and fold in drag offsets) so each planet keeps its current angle.
      const t0 = timeRef.current;
      const was = phasesMode.current;
      phasesRef.current = phasesRef.current.map(
        (ph, i) =>
          ph +
          t0 * angularSpeed(i, was) +
          offsets.current[i] -
          t0 * angularSpeed(i, layout.compact),
      );
      offsets.current = PLANETS.map(() => 0);
      phasesMode.current = layout.compact;
    }
    const phases = phasesRef.current;
    let now = timeRef.current;
    /** Entrance progress for this run: 0 → 1 while it plays, null otherwise. */
    let introT: number | null = null;
    /** Orbit angle without the drag offset: start angle plus motion so far. */
    const baseAngle = (i: number, time: number) =>
      phases[i] + time * angularSpeed(i, layout.compact);
    // Leaving compact mode (e.g. rotating a tablet): drop the label nudges.
    if (!layout.compact)
      labelRefs.current.forEach((el) => el?.parentElement?.style.removeProperty("transform"));
    // A new layout re-renders `top`; forget the last written value.
    labelRefs.current.forEach((el) => {
      if (el?.parentElement) delete el.parentElement.dataset.top;
    });
    const place = (time: number) => {
      now = time;
      const drag = dragRef.current;
      // A dragged planet sits exactly at the pointer's angle: solve for the
      // offset that puts it there at this moment of its orbit.
      if (drag?.moved && drag.theta !== null)
        offsets.current[drag.i] = drag.theta - baseAngle(drag.i, time);
      const geo = introGeo.current;
      PLANETS.forEach((p, i) => {
        const el = anchors.current[i];
        if (!el) return;
        // Desktop: Kepler-softened speeds; compact: one rigid turn. Either
        // way, start angle + motion so far + drag offset, on the planet's orbit.
        const a = baseAngle(i, time) + offsets.current[i];
        const o = orbitOf(p, layout.compact);
        const x = o.cx + o.r * Math.cos(a);
        const y = o.cy + o.r * Math.sin(a);
        let fx = x;
        let fy = y;
        if (introT !== null && geo) {
          // Spiral capture around the planet's orbit centre: a wide, wobbling
          // outer loop that unwinds onto the live orbit angle `a` and shrinks
          // onto the ring. Every extra term is 0 (with zero slope for the
          // sweep and the radius) at p = 1, so the hand-off has no snap.
          const pr = clamp01((introT - STAGGER[i]) / (1 - STAGGER[i]));
          const f = easeOut(pr);
          const env = wobbleEnvelope(pr);
          const extra = Math.max(EXTRA_R[i], geo.reach - o.r);
          const radius = o.r + extra * (1 - f) + WOBBLE_R[i] * env * wobble(i, pr, 0.6);
          const angle = a + SWEEP[i] * (1 - f) + WOBBLE_A[i] * env * wobble(i, pr + 0.21, -0.8);
          fx = o.cx + radius * Math.cos(angle);
          fy = o.cy + radius * Math.sin(angle);
          const label = labelRefs.current[i];
          if (label) label.style.opacity = clamp01((f - 0.7) / 0.3).toFixed(3);
          // Its ring: 0 until p = RING_FROM, then eased in to exactly 1 (the
          // resting value) at p = 1, so removing it at the end changes nothing.
          const ring = ringRefs.current[i];
          if (ring)
            ring.style.opacity = smooth(clamp01((pr - RING_FROM) / (1 - RING_FROM))).toFixed(3);
        }
        el.style.transform = `translate3d(${fx.toFixed(3)}cqw, ${fy.toFixed(3)}cqw, 0)`;
        if (!layout.compact) return;
        // Compact labels follow the live orbit spot, not the gliding planet.
        const label = labelRefs.current[i]?.parentElement;
        if (label) {
          const px = (x * layout.width) / 100;
          const { dx } = labelBox(px, 0, sizes[i], labels[i].w, labels[i].h, bound);
          label.style.transform = `translateX(${dx.toFixed(1)}px)`;
          // React keeps rendering the same `top`, so it never overwrites this.
          // A flip fades the label out, moves it, and fades it back in.
          const top = `${labelTop(sizes[i], labels[i].h, labelAbove(p, y)).toFixed(1)}px`;
          if (label.dataset.top !== top && !label.dataset.flipping) {
            // Compare with what was last written: the browser normalises
            // "19.0px" to "19px", so reading style.top back would never match.
            if (time === 0 || label.dataset.top === undefined) {
              label.style.top = top;
              label.dataset.top = top;
            } else {
              label.dataset.top = top;
              label.dataset.flipping = "1";
              label.style.opacity = "0";
              window.setTimeout(() => {
                label.style.top = top;
                label.style.removeProperty("opacity");
                delete label.dataset.flipping;
              }, 220);
            }
          }
        }
      });
    };
    /**
     * The sun at entrance time t: large, bright and haloed in Starlight Gold
     * at the viewport centre, easing into its place. At t = 1 every inline
     * style is removed, so the resting sun is exactly as before.
     */
    const paintSun = (t: number) => {
      const sun = sunRef.current;
      const flash = flashRef.current;
      const geo = introGeo.current;
      if (!sun) return;
      if (t >= 1 || !geo) {
        sun.style.removeProperty("transform");
        sun.style.removeProperty("filter");
        flash?.style.removeProperty("opacity");
        return;
      }
      // Path progress: eases out of the corner and into its place.
      const e = sunEase(t);
      const base = bezierToRest(geo.start, geo.c1, geo.c2, e);
      // One loop in the path's own frame (forward, up and back over the
      // top, down, on), spread over t = 0.20–0.65. Smoothstep timing: its
      // speed rises and falls smoothly, with no spike at either end.
      const u = smooth(clamp01((t - LOOP_FROM) / (LOOP_TO - LOOP_FROM)));
      const along = geo.loop * Math.sin(2 * Math.PI * u);
      const lift = geo.loop * (1 - Math.cos(2 * Math.PI * u));
      const lx = along * geo.dir.x + lift * geo.up.x;
      const ly = along * geo.dir.y + lift * geo.up.y;
      // Scales down on the same gentle curve as it travels.
      const k = 1 - e;
      const s = 1 + (geo.scale - 1) * k;
      sun.style.transform = `translate3d(${(base.x + lx).toFixed(1)}px, ${(base.y + ly).toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
      // No brightness filter: a warm aura instead, so the gold surface and
      // the wordmark stay readable.
      if (flash) flash.style.opacity = (0.8 * k).toFixed(3);
    };
    const finishIntro = (how: IntroLanding) => {
      introDone.current = true;
      introT = null;
      paintSun(1);
      labelRefs.current.forEach((el) => el?.style.removeProperty("opacity"));
      // Rings back to their resting style (no inline opacity at rest).
      ringRefs.current.forEach((el) => el?.style.removeProperty("opacity"));
      if (!heroTold.current) {
        heroTold.current = true;
        onLandedRef.current?.(how);
      }
    };

    if (!introDone.current) {
      const stage = stageRef.current;
      // Plays on every fresh load, once the page has settled: the clock
      // starts on the loop's first step, below. Only reduced motion (or a
      // stage that never got a width) jumps straight to rest (t = 1).
      const skip = reduced || !stage || stage.getBoundingClientRect().width <= 0;
      if (skip) {
        // Write the resting state explicitly: sun styles cleared, labels
        // shown, planets on their live orbit spots (place() below), hero shown.
        finishIntro("static");
      } else {
        if (!introGeo.current) {
          // Measured once, at the resting layout.
          const rect = stage.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const far = Math.max(
            Math.hypot(cx, cy),
            Math.hypot(vw - cx, cy),
            Math.hypot(cx, vh - cy),
            Math.hypot(vw - cx, vh - cy),
          );
          const scale = Math.min(
            SUN_SCALE_MAX,
            Math.max(SUN_SCALE_MIN, (0.42 * Math.min(vw, vh)) / (rect.width * 0.2)),
          );
          // Start-size sun radius (px). It starts low on the left, disc and
          // aura wholly beyond the left edge, and never above its resting
          // height (stacked phone layouts put that near the bottom).
          const r = rect.width * 0.1 * scale;
          const start = {
            x: -SUN_AURA * r - cx,
            y: Math.max(vh * 0.84, cy + 0.1 * vh) - cy,
          };
          // Travel direction (towards the resting spot) and its upward
          // normal, the frame the loop is drawn in.
          const len = Math.hypot(start.x, start.y) || 1;
          const dir = { x: -start.x / len, y: -start.y / len };
          const up = dir.x >= 0 ? { x: dir.y, y: -dir.x } : { x: -dir.y, y: dir.x };
          introGeo.current = {
            start,
            // Shallow controls, a little low so it rises gently. Most of the
            // horizontal travel comes early, so the loop (t 0.20–0.65) lands
            // well inside the frame even on a 375 px phone, where the start
            // is far to the left compared with the trip to the resting spot.
            c1: { x: start.x * 0.25, y: start.y * 0.75 },
            c2: { x: start.x * 0.05, y: start.y * 0.25 },
            // Wide but bounded: at most a fifth of the viewport width, so a
            // portrait screen keeps the whole loop in frame.
            loop: Math.min(Math.max(0.16 * Math.min(vw, vh), 0.7 * r), 0.2 * vw),
            dir,
            up,
            scale,
            // Farthest viewport corner plus a margin: every start is off-screen.
            reach: ((far + 120) / rect.width) * 100,
          };
        }
        introT = introProgress.current;
        paintSun(introT);
      }
    }
    setIntroStarted(true);

    placeNow.current = () => place(now);
    place(timeRef.current);
    setPlaced(true);
    if (reduced) return;

    // `active` stops a loop whose effect was cleaned up (StrictMode mounts
    // effects twice in dev; a layout change restarts it), so two loops can
    // never advance the planets at once.
    let active = true;
    let raf = 0;
    // Set on the first frame (dt = 0), not before mount: a slow first paint
    // or dev-server compile must not count as orbit time.
    let lastTime: number | null = null;
    // Entrance clock: set on this loop's first step, cleared in cleanup. A
    // re-run resumes from the progress already made instead of restarting.
    let introStartTime: number | null = null;
    /** Longest step per frame (s): a hidden tab, HMR or a stall never jumps the orbit. */
    const MAX_DT = 0.05;
    /**
     * One step at wall-clock time (performance.now), called by the frame
     * loop and, while the entrance plays, by the backup timer below. Both
     * share one clock, so a step never runs twice for the same moment.
     */
    const step = () => {
      if (!active) return;
      const timestamp = performance.now();
      const dt =
        lastTime === null ? 0 : Math.min(Math.max(0, (timestamp - lastTime) / 1000), MAX_DT);
      lastTime = timestamp;
      const target = hoveredRef.current === null ? 1 : 0;
      speedRef.current += (target - speedRef.current) * Math.min(1, dt * 5);
      timeRef.current += dt * speedRef.current;
      if (introT !== null) {
        if (introStartTime === null) introStartTime = timestamp - introProgress.current * INTRO_MS;
        introT = clamp01((timestamp - introStartTime) / INTRO_MS);
        introProgress.current = introT;
        if (introT >= HERO_AT && !heroTold.current) {
          heroTold.current = true;
          onLandedRef.current?.("settle");
        }
        if (introT >= 1) finishIntro("settle");
        else paintSun(introT);
      }
      place(timeRef.current);
    };
    const frame = () => {
      step();
      if (active) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    // Backup clock while the entrance plays: if frames are held back, step
    // from a timer so the entrance still lands instead of waiting for input.
    const backup =
      introT === null
        ? 0
        : window.setInterval(() => {
            if (introT === null) {
              window.clearInterval(backup);
              return;
            }
            if (lastTime === null || performance.now() - lastTime > STALL_MS) step();
          }, STALL_MS);
    return () => {
      active = false;
      cancelAnimationFrame(raf);
      window.clearInterval(backup);
      introStartTime = null;
    };
    // `lang`: labels change width, so re-measure them; positions are kept.
  }, [layout, lang, ready]);

  /** Pointer angle around planet i's orbit centre, in the stage's cqw space. */
  function pointerAngle(i: number, clientX: number, clientY: number) {
    const stage = stageRef.current;
    if (!stage) return null;
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return null;
    // The stage is square; both axes are in % of its width, like the orbits.
    const x = ((clientX - rect.left) / rect.width) * 100 - 50;
    const y = ((clientY - rect.top) / rect.width) * 100 - 50;
    const o = orbitOf(PLANETS[i], compact);
    return Math.atan2(y - o.cy, x - o.cx);
  }

  function onPointerDown(i: number, e: ReactPointerEvent<HTMLAnchorElement>) {
    if (!e.isPrimary || e.button !== 0 || !layout) return;
    suppressClick.current = false;
    dragRef.current = {
      i,
      pointerId: e.pointerId,
      x0: e.clientX,
      y0: e.clientY,
      moved: false,
      theta: null,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLAnchorElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    if (!drag.moved) {
      if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < DRAG_THRESHOLD) return;
      drag.moved = true;
      setDragging(drag.i);
    }
    drag.theta = pointerAngle(drag.i, e.clientX, e.clientY);
    // Follow the pointer at once, also when reduced motion stops the loop.
    placeNow.current?.();
  }

  function endDrag(e: ReactPointerEvent<HTMLAnchorElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId))
      e.currentTarget.releasePointerCapture(e.pointerId);
    // A drag never navigates: swallow the click that follows the release.
    if (drag.moved) suppressClick.current = true;
    dragRef.current = null;
    setDragging(null);
  }

  function onClick(e: ReactMouseEvent<HTMLAnchorElement>) {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    e.preventDefault();
  }

  return (
    <nav
      aria-label={t("home.system.label")}
      // Smaller below lg so the system sits under the headline, not over it.
      className="relative mx-auto w-full max-w-[440px] px-[7%] sm:max-w-[520px] lg:max-w-[640px]"
    >
      {/* A size container, so planet transforms can use cqw (stage %) units. */}
      <div ref={stageRef} className="@container relative aspect-square w-full">
        {/* Orbits: one per planet, uneven spacing, a few slightly off-centre */}
        {/* No CSS opacity transition: the entrance sets each ring's opacity
            every frame from its planet's capture progress, and clears it at
            the end (resting opacity is the class's own). */}
        {PLANETS.map((p, i) => {
          const orbit = orbitOf(p, compact);
          return (
            <div
              key={p.to}
              ref={(el) => {
                ringRefs.current[i] = el;
              }}
              aria-hidden="true"
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07] ${
                introStarted ? "" : layout ? "intro-wait" : "intro-hold"
              }`}
              style={{
                left: `${50 + orbit.cx}%`,
                top: `${50 + orbit.cy}%`,
                width: `${orbit.r * 2}%`,
                height: `${orbit.r * 2}%`,
              }}
            />
          );
        })}

        {/* Sun with the Constellio signature */}
        {/* The entrance writes transform here; at rest it carries no
            inline style. */}
        <div
          ref={sunRef}
          aria-hidden="true"
          className={`@container absolute top-1/2 left-1/2 aspect-square w-[20%] -translate-x-1/2 -translate-y-1/2 ${
            introStarted ? "" : layout ? "intro-wait" : "intro-hold"
          }`}
        >
          {/* Entrance aura: warm Starlight Gold around the sun, only
              visible while it is still large (never a white glare). */}
          <div
            ref={flashRef}
            className="pointer-events-none absolute -inset-[160%] rounded-full bg-[radial-gradient(circle,rgba(255,206,110,0.5)_0%,rgba(255,184,64,0.32)_24%,rgba(240,150,40,0.12)_46%,transparent_68%)] opacity-0"
          />
          <div className="absolute -inset-[70%] rounded-full bg-[radial-gradient(circle,oklch(0.84_0.15_76/0.22)_0%,oklch(0.84_0.15_76/0.06)_40%,transparent_70%)]" />
          <div className="absolute -inset-[16%] rounded-full border border-primary/20" />
          <div
            className="absolute inset-0 flex items-center justify-center rounded-full"
            style={{
              background:
                "radial-gradient(circle at 38% 32%, oklch(0.93 0.11 85), oklch(0.79 0.15 71) 50%, oklch(0.58 0.15 55))",
              boxShadow:
                "0 0 40px oklch(0.84 0.16 74 / 0.55), 0 0 90px oklch(0.8 0.15 72 / 0.25), inset -6px -8px 18px oklch(0.45 0.12 50 / 0.5)",
            }}
          >
            <Wordmark variant="sun" className="translate-y-[4%] text-[25cqw]" />
          </div>
        </div>

        {/* Planets: each link is a zero-size anchor at the planet's centre. */}
        {PLANETS.map((p, i) => {
          const size = p.size * scale;
          const grabbed = dragging === i;
          const active = hovered === i || grabbed;
          const dimmed = (hovered !== null || dragging !== null) && !active;
          return (
            <Link
              key={p.to}
              to={p.to}
              ref={(el) => {
                anchors.current[i] = el;
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              // Drag along the orbit (mouse, pen, touch); a press that moves
              // less than DRAG_THRESHOLD stays a normal click.
              onPointerDown={(e) => onPointerDown(i, e)}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onClick={onClick}
              draggable={false}
              aria-label={`${t(p.label)}: ${t(p.desc)}`}
              // Only the transform changes per frame: no transition on this
              // element, promoted to its own GPU layer. touch-none keeps the
              // browser from scrolling the page while a planet is dragged.
              className={`group absolute top-1/2 left-1/2 h-0 w-0 touch-none outline-none select-none will-change-transform [backface-visibility:hidden] [-webkit-touch-callout:none] ${
                grabbed ? "z-30 cursor-grabbing" : active ? "z-20 cursor-grab" : "z-10 cursor-grab"
              }`}
              style={{ transform: transform(p, SSR_PHASES[i], 0) }}
            >
              <span
                className={`absolute top-0 left-0 transition-opacity duration-500 ${
                  !placed ? (layout ? "opacity-0" : "intro-hold") : dimmed ? "opacity-45" : "opacity-100"
                }`}
              >
                <span
                  className={`absolute top-0 left-0 block -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-300 group-focus-visible:ring-2 group-focus-visible:ring-baby-blue group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background ${
                    active ? "scale-[1.14]" : "scale-100"
                  }`}
                  style={{ width: size, height: size, ...p.sphere }}
                >
                  {/* Invisible hit pad: the smallest planets are ~17px on phones,
                      so the touch target reaches at least 44px. */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 block size-11 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 rounded-full"
                  />
                  {p.ringed ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 left-1/2 h-[42%] w-[190%] -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] rounded-[50%] border-[1.5px] border-baby-blue/55"
                    />
                  ) : null}
                  {p.moon ? (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 -right-2.5 h-[7px] w-[7px] rounded-full bg-[oklch(0.88_0.02_260)] shadow-[0_0_6px_oklch(1_0_0/0.4)]"
                    />
                  ) : null}
                </span>
                <span
                  className={`absolute left-0 flex -translate-x-1/2 flex-col items-center gap-1.5 ${
                    compact ? "transition-opacity duration-200" : ""
                  }`}
                  style={{ top: size / 2 + (compact ? 6 : 10) }}
                >
                  <span
                    ref={(el) => {
                      labelRefs.current[i] = el;
                    }}
                    className={`font-semibold tracking-tight whitespace-nowrap transition-colors duration-300 ${
                      compact && scale < 0.8 ? "text-[11.5px]" : "text-[13px]"
                    } ${active ? "text-primary" : "text-foreground/90"}`}
                  >
                    {t(p.label)}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`rounded-full border border-white/[0.08] bg-background/85 px-2.5 py-1 text-[11.5px] whitespace-nowrap text-muted-foreground transition-[opacity,translate] duration-300 ${
                      active
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                    }`}
                  >
                    {t(p.desc)}
                  </span>
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
});
