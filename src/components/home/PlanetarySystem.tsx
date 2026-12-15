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

/**
 * Memoised: it takes no props, so parent re-renders (hover elsewhere on the
 * home page) skip it. A language switch still re-renders it through the i18n
 * context, which only swaps label text; orbit state lives in refs.
 */
export const PlanetarySystem = memo(function PlanetarySystem() {
  const { t, lang } = useI18n();
  const [hovered, setHovered] = useState<number | null>(null);
  const anchors = useRef<(HTMLAnchorElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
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

  // Move planets by writing styles directly (no React re-render per frame).
  // Speed eases to 0 on hover and back to 1, so the orbit pauses smoothly.
  useEffect(() => {
    if (!layout) return;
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
      PLANETS.forEach((p, i) => {
        const el = anchors.current[i];
        if (!el) return;
        if (!layout.compact) {
          el.style.transform = transform(p, phases[i] + offsets.current[i], time);
          return;
        }
        // Rigid turn: every planet shares one angular speed (plus its drag offset).
        const a = baseAngle(i, time) + offsets.current[i];
        const o = orbitOf(p, true);
        const x = o.cx + o.r * Math.cos(a);
        const y = o.cy + o.r * Math.sin(a);
        el.style.transform = `translate3d(${x.toFixed(3)}cqw, ${y.toFixed(3)}cqw, 0)`;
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
    placeNow.current = () => place(now);
    place(timeRef.current);
    setPlaced(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // `active` stops a loop whose effect was cleaned up (StrictMode mounts
    // effects twice in dev; a layout change restarts it), so two loops can
    // never advance the planets at once.
    let active = true;
    let raf = 0;
    // Set on the first frame (dt = 0), not before mount: a slow first paint
    // or dev-server compile must not count as orbit time.
    let lastTime: number | null = null;
    /** Longest step per frame (s): a hidden tab, HMR or a stall never jumps the orbit. */
    const MAX_DT = 0.05;
    const tick = (timestamp: number) => {
      if (!active) return;
      const dt =
        lastTime === null ? 0 : Math.min(Math.max(0, (timestamp - lastTime) / 1000), MAX_DT);
      lastTime = timestamp;
      const target = hoveredRef.current === null ? 1 : 0;
      speedRef.current += (target - speedRef.current) * Math.min(1, dt * 5);
      timeRef.current += dt * speedRef.current;
      place(timeRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      active = false;
      cancelAnimationFrame(raf);
    };
    // `lang`: labels change width, so re-measure them; positions are kept.
  }, [layout, lang]);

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
        {PLANETS.map((p) => {
          const orbit = orbitOf(p, compact);
          return (
            <div
              key={p.to}
              aria-hidden="true"
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]"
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
        <div
          aria-hidden="true"
          className="@container absolute top-1/2 left-1/2 aspect-square w-[20%] -translate-x-1/2 -translate-y-1/2"
        >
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
                  !placed ? "opacity-0" : dimmed ? "opacity-45" : "opacity-100"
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
