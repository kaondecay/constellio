import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";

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
 * Irregular starting angles: every gap is MIN_GAP plus a random share of the
 * rest of the circle; the set is rotated at random and dealt to the planets in
 * shuffled order. Near-even spacings (which read as a polygon) are redrawn.
 */
function randomPhases(n: number): number[] {
  const slack = 2 * Math.PI - n * MIN_GAP;
  for (let attempt = 0; ; attempt++) {
    const weights = Array.from({ length: n }, () => -Math.log(1 - Math.random()));
    const total = weights.reduce((a, b) => a + b, 0);
    const gaps = weights.map((w) => MIN_GAP + (slack * w) / total);
    if (Math.max(...gaps) - Math.min(...gaps) < deg(28) && attempt < 20) continue;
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

/** Placeholder angles for the server render; planets stay hidden until placed. */
const SSR_PHASES = PLANETS.map((_, i) => (i * 2 * Math.PI) / PLANETS.length);

export function PlanetarySystem() {
  const { t } = useI18n();
  const [hovered, setHovered] = useState<number | null>(null);
  const anchors = useRef<(HTMLAnchorElement | null)[]>([]);
  const hoveredRef = useRef<number | null>(null);
  hoveredRef.current = hovered;
  // Random angles are drawn on mount, not during render, so server and client
  // HTML match; the planets fade in once they have their places.
  const [placed, setPlaced] = useState(false);

  // Move planets by writing styles directly (no React re-render per frame).
  // Speed eases to 0 on hover and back to 1, so the orbit pauses smoothly.
  useEffect(() => {
    const phases = randomPhases(PLANETS.length);
    const place = (time: number) =>
      PLANETS.forEach((p, i) => {
        const el = anchors.current[i];
        if (el) el.style.transform = transform(p, phases[i], time);
      });
    place(0);
    setPlaced(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();
    let time = 0;
    let speed = 1;
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const target = hoveredRef.current === null ? 1 : 0;
      speed += (target - speed) * Math.min(1, dt * 5);
      time += dt * speed;
      place(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <nav
      aria-label={t("home.system.label")}
      className="relative mx-auto w-full max-w-[640px] px-[7%]"
    >
      {/* A size container, so planet transforms can use cqw (stage %) units. */}
      <div className="@container relative aspect-square w-full">
        {/* Orbits: one per planet, uneven spacing, a few slightly off-centre */}
        {PLANETS.map(({ to, orbit }) => (
          <div
            key={to}
            aria-hidden="true"
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]"
            style={{
              left: `${50 + orbit.cx}%`,
              top: `${50 + orbit.cy}%`,
              width: `${orbit.r * 2}%`,
              height: `${orbit.r * 2}%`,
            }}
          />
        ))}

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
          const active = hovered === i;
          const dimmed = hovered !== null && !active;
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
              aria-label={`${t(p.label)}: ${t(p.desc)}`}
              // Only the transform changes per frame: no transition on this
              // element, promoted to its own GPU layer.
              className={`group absolute top-1/2 left-1/2 h-0 w-0 outline-none will-change-transform [backface-visibility:hidden] ${
                active ? "z-20" : "z-10"
              }`}
              style={{ transform: transform(p, SSR_PHASES[i], 0) }}
            >
              <span
                className={`absolute top-0 left-0 transition-opacity duration-500 ${
                  !placed ? "opacity-0" : dimmed ? "opacity-45" : "opacity-100"
                }`}
              >
                <span
                  className={`absolute top-0 left-0 block -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-300 group-focus-visible:ring-2 group-focus-visible:ring-primary group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background ${
                    active ? "scale-[1.14]" : "scale-100"
                  }`}
                  style={{ width: p.size, height: p.size, ...p.sphere }}
                >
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
                  className="absolute left-0 flex -translate-x-1/2 flex-col items-center gap-1.5"
                  style={{ top: p.size / 2 + 10 }}
                >
                  <span
                    className={`text-[13px] font-semibold tracking-tight whitespace-nowrap transition-colors duration-300 ${
                      active ? "text-primary" : "text-foreground/90"
                    }`}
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
}
