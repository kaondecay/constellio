import type { CSSProperties, ReactNode } from "react";

import { CONSTELLATION_ANCHORS } from "@/data/constellationAnchors";
import { CONSTELLATION_SHAPES } from "@/lib/constellioGeometry";
import { MESSIER } from "@/lib/dailyGames";
import { SKY_STARS, stereographic } from "@/lib/skyFigure";
import { separationDeg, type SkyPoint } from "@/lib/skyGym";

/**
 * Preview art for the Sky Gym hub: a round window on the real sky (stars and
 * figures from the same data as the globe), drawn as plain SVG in the frame
 * and colours of the daily puzzle plates. The window is clipped at the rim; a
 * second layer carries the same sky a little past it, so figures, stars and
 * the target's pointer break out of the circle.
 */
const GOLD = "oklch(0.84 0.15 76)";
const ICE = "oklch(0.86 0.07 227)";
const CX = 300;
const CY = 220;
const R = 205;
/**
 * How the sky past the rim fades: the radius where it is gone and the mask's
 * [offset, opacity] stops up to there. Phones have room for about 250.
 */
type Halo = { r: number; stops: [number, number][] };
const HALO: Halo = {
  r: 248,
  stops: [
    [0.93, 1],
    [1, 0],
  ],
};
/** The constellation lines read as clutter out there, so they fade from the rim. */
const TIGHT_HALO: Halo = {
  r: 227,
  stops: [
    [R / 227, 0.8],
    [0.95, 0.3],
    [1, 0],
  ],
};

const r1 = (n: number) => Math.round(n * 10) / 10;

type Xy = { x: number; y: number };

/** Stereographic projection as seen from Earth: north up, east to the left. */
function projection(centre: SkyPoint, radiusDeg: number) {
  const scale = R / (2 * Math.tan((radiusDeg * Math.PI) / 360));
  const flat = stereographic(centre);
  return (ra: number, dec: number): Xy => {
    const p = flat(ra, dec);
    return { x: r1(CX + p.x * scale), y: r1(CY + p.y * scale) };
  };
}

function plate(centre: SkyPoint, radiusDeg: number, faintest: number) {
  const project = projection(centre, radiusDeg);
  const inView = (ra: number, dec: number, margin = 0) =>
    separationDeg(centre, { ra, dec }) < radiusDeg + margin;
  const star = ([ra, dec, mag]: [number, number, number]) => ({
    ...project(ra, dec),
    mag,
    r: r1(Math.max(0.5, 3.1 - mag * 0.5)),
    o: r1(Math.min(0.95, Math.max(0.3, 1.05 - mag * 0.13))),
  });
  /** Strokes with any point in view; the disc (or the fade) hides the rest. */
  const figuresWithin = (margin: number) =>
    Object.entries(CONSTELLATION_SHAPES.lines).flatMap(([code, strokes]) =>
      strokes
        .filter((stroke) => stroke.some(([ra, dec]) => inView(ra, dec, margin)))
        .map((stroke) => ({
          code,
          points: stroke
            .map(([ra, dec]) => project(ra, dec))
            .map((p) => `${p.x},${p.y}`)
            .join(" "),
        })),
    );
  return {
    project,
    inView,
    stars: SKY_STARS.filter(([ra, dec, mag]) => mag < faintest && inView(ra, dec)).map(star),
    figures: figuresWithin(4),
    /** The sky just past the rim: the same figures and only the brighter stars. */
    beyond: {
      figures: figuresWithin(radiusDeg * 0.24),
      stars: SKY_STARS.filter(
        ([ra, dec, mag]) =>
          mag < faintest - 0.6 && !inView(ra, dec) && inView(ra, dec, radiusDeg * 0.24),
      ).map(star),
    },
  };
}
type PlateSky = ReturnType<typeof plate>;

const depth = (px: number): CSSProperties => ({
  translate: `calc(var(--px) * ${px}px) calc(var(--py) * ${px}px)`,
});
const LAYER = "transition-[translate] duration-500 ease-out motion-reduce:translate-none!";

function Frame({
  id,
  label,
  glow,
  children,
  beyond,
  front,
  halo = HALO,
}: {
  id: string;
  label: string;
  glow: string;
  children: ReactNode;
  /** Shown only outside the rim, fading out as `halo` says. */
  beyond: ReactNode;
  /** Drawn over everything and never clipped. */
  front: ReactNode;
  halo?: Halo;
}) {
  return (
    <svg viewBox="70 -10 460 460" role="img" aria-label={label} className="w-full overflow-visible">
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor={glow} stopOpacity={0.1} />
          <stop offset="100%" stopColor={glow} stopOpacity={0} />
        </radialGradient>
        <clipPath id={`${id}-disc`}>
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
        <radialGradient id={`${id}-fade`} gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={halo.r}>
          {halo.stops.map(([offset, opacity]) => (
            <stop key={offset} offset={offset} stopColor="white" stopOpacity={opacity} />
          ))}
        </radialGradient>
        <mask id={`${id}-beyond`} maskUnits="userSpaceOnUse" x={0} y={-80} width={600} height={600}>
          <circle cx={CX} cy={CY} r={halo.r} fill={`url(#${id}-fade)`} />
          <circle cx={CX} cy={CY} r={R} fill="black" />
        </mask>
      </defs>
      <circle cx={CX} cy={CY} r={230} fill={`url(#${id}-glow)`} />
      <circle
        cx={CX}
        cy={CY}
        r={R}
        fill="none"
        stroke="white"
        strokeOpacity={0.12}
        className="transition-[stroke-opacity] duration-500 group-hover:[stroke-opacity:0.25]"
      />
      <circle
        cx={CX}
        cy={CY}
        r={218}
        fill="none"
        stroke="white"
        strokeOpacity={0.06}
        strokeDasharray="1 7"
      />
      <g clipPath={`url(#${id}-disc)`}>{children}</g>
      <g mask={`url(#${id}-beyond)`}>{beyond}</g>
      {front}
    </svg>
  );
}

/** The trainer's target marker: a ring with four ticks, tightening on hover. */
function Marker({ x, y, r }: Xy & { r: number }) {
  return (
    <g
      fill="none"
      stroke={GOLD}
      strokeWidth={1.6}
      className="origin-center transition-transform duration-500 [transform-box:fill-box] group-hover:scale-90"
    >
      <circle cx={x} cy={y} r={r} />
      <path
        d={`M${x},${y - r - 3} v-7 M${x},${y + r + 3} v7 M${x - r - 3},${y} h-7 M${x + r + 3},${y} h7`}
      />
    </g>
  );
}

/** The plate's figures and stars carried past the rim; the brightest stars get rays. */
function BeyondRim({ sky, stroke, opacity }: { sky: PlateSky; stroke: string; opacity: number }) {
  return (
    <g style={depth(4)} className={LAYER}>
      <g fill="none" stroke={stroke} strokeOpacity={opacity} strokeWidth={1.1}>
        {sky.beyond.figures.map((f, i) => (
          <polyline key={i} points={f.points} />
        ))}
      </g>
      {sky.beyond.stars.map((s, i) => (
        <g key={i}>
          <circle cx={s.x} cy={s.y} r={s.r} fill="white" fillOpacity={s.o} />
          {s.mag < 3 ? (
            <path
              d={`M${s.x - 7},${s.y} h14 M${s.x},${s.y - 7} v14`}
              stroke="white"
              strokeOpacity={0.35}
              strokeWidth={0.8}
            />
          ) : null}
        </g>
      ))}
    </g>
  );
}

// ---- Constellations: the winter sky around Orion ------------------------------

const WINTER = plate({ ra: 86, dec: 8 }, 41, 4.9);
const ORION = WINTER.project(...CONSTELLATION_ANCHORS.Ori);
/** The star hop from Orion: Aldebaran, the Pleiades and out to Algol, past the rim. */
const ALDEBARAN = WINTER.project(68.98, 16.51);
const PLEIADES = WINTER.project(56.75, 24.12);
const ALGOL = WINTER.project(47.04, 40.96);

export function ConstellationsArt({ label }: { label: string }) {
  return (
    <Frame
      id="gym-con"
      halo={TIGHT_HALO}
      label={label}
      glow={GOLD}
      beyond={<BeyondRim sky={WINTER} stroke={ICE} opacity={0.5} />}
      front={
        <g style={depth(10)} className={LAYER} fill="none" stroke={GOLD}>
          <path
            d={`M${ORION.x + 24},${ORION.y - 20} L${ALDEBARAN.x},${ALDEBARAN.y} L${PLEIADES.x},${PLEIADES.y} L${ALGOL.x},${ALGOL.y}`}
            strokeWidth={1.4}
            strokeDasharray="4 6"
            className="opacity-60 transition-opacity duration-500 group-hover:opacity-100"
          />
          <circle cx={ALGOL.x} cy={ALGOL.y} r={4} fill={GOLD} stroke="none" />
          <circle
            cx={ALGOL.x}
            cy={ALGOL.y}
            r={10}
            strokeOpacity={0.5}
            className="origin-center transition-transform duration-700 [transform-box:fill-box] group-hover:scale-150"
          />
        </g>
      }
    >
      <g style={depth(4)} className={LAYER}>
        <g fill="none" stroke={ICE} strokeOpacity={0.4} strokeWidth={1.1}>
          {WINTER.figures.map((f, i) => (
            <polyline
              key={i}
              points={f.points}
              // Orion turns gold on hover, as a solved figure does in the trainer.
              className={
                f.code === "Ori"
                  ? "transition-[stroke,stroke-opacity] duration-500 group-hover:[stroke-opacity:0.9] group-hover:[stroke:oklch(0.84_0.15_76)]"
                  : undefined
              }
            />
          ))}
        </g>
        {WINTER.stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="white" fillOpacity={s.o} />
        ))}
      </g>
      <g style={depth(10)} className={LAYER}>
        <Marker {...ORION} r={17} />
      </g>
    </Frame>
  );
}

// ---- Messiers: Sagittarius and Scorpius ----------------------------------------

const SUMMER = plate({ ra: 269, dec: -22 }, 23, 5.6);
/** Labelled only where the names don't collide. */
const LABELLED = new Set([4, 6, 7, 8, 9, 14, 16, 17, 19, 23, 25, 26, 54, 55, 62, 107]);
const TARGET = 22;
/** M26 lies just left of the crosshair, so its label goes up and to the left. */
const BESIDE_CROSSHAIR = 26;
const OBJECTS = MESSIER.filter((m) => SUMMER.inView(m.ra, m.dec, -1.5)).map((m) => ({
  n: m.n,
  ...SUMMER.project(m.ra, m.dec),
}));

/** The target's distance circle runs through M6. */
const ORBIT = OBJECTS.find((o) => o.n === 6)!;
const CALLOUT = { x: 92, y: 118 };
const TICKS = Array.from({ length: 72 }, (_, i) => {
  const a = (i * 5 * Math.PI) / 180;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  const [r0, r2] = i % 6 === 0 ? [R - 2, R + 16] : [R + 5, R + 10];
  return `M${r1(CX + c * r0)},${r1(CY + s * r0)} L${r1(CX + c * r2)},${r1(CY + s * r2)}`;
});

export function MessiersArt({ label }: { label: string }) {
  const target = OBJECTS.find((o) => o.n === TARGET)!;
  const orbit = Math.hypot(target.x - ORBIT.x, target.y - ORBIT.y);
  /** The target's crosshair arms stop at the rim plus this much. */
  const arm = (offset: number) => Math.sqrt((R + 24) ** 2 - offset ** 2);
  const [ax, ay] = [arm(target.y - CY), arm(target.x - CX)];
  return (
    <Frame
      id="gym-mes"
      label={label}
      glow={ICE}
      beyond={<BeyondRim sky={SUMMER} stroke="white" opacity={0.22} />}
      front={
        <>
          {/* Degree ticks outside the rim, turning a little on hover. */}
          <g
            stroke={ICE}
            className="origin-center transition-transform duration-[1600ms] ease-out [transform-box:view-box] group-hover:rotate-[15deg] motion-reduce:rotate-0!"
          >
            {TICKS.map((d, i) => (
              <path key={i} d={d} strokeOpacity={i % 6 === 0 ? 0.55 : 0.22} />
            ))}
          </g>
          <g style={depth(8)} className={LAYER} fill="none">
            {/* A quiet crosshair through the target, and its distance circle to another object. */}
            <path
              d={`M${CX - ax},${target.y} H${target.x - 26} M${target.x + 26},${target.y} H${CX + ax} M${target.x},${CY - ay} V${target.y - 26} M${target.x},${target.y + 26} V${CY + ay}`}
              stroke={ICE}
              strokeOpacity={0.16}
            />
            <circle
              cx={target.x}
              cy={target.y}
              r={r1(orbit)}
              stroke={ICE}
              strokeOpacity={0.2}
              strokeDasharray="3 5"
              className="transition-[stroke-opacity] duration-500 group-hover:[stroke-opacity:0.4]"
            />
            {/* An angled callout from the target to its number outside the rim. */}
            <path
              d={`M${target.x - 11},${target.y - 11} L${CALLOUT.x + 14},${CALLOUT.y} H${CALLOUT.x - 14}`}
              stroke={GOLD}
              strokeOpacity={0.8}
              strokeWidth={1.2}
            />
            <text
              x={CALLOUT.x}
              y={CALLOUT.y - 6}
              textAnchor="middle"
              fill={GOLD}
              fontSize={13}
              fontWeight={600}
              fontFamily="var(--font-mono)"
            >
              M{TARGET}
            </text>
          </g>
        </>
      }
    >
      <g style={depth(4)} className={LAYER}>
        <g fill="none" stroke="white" strokeOpacity={0.12}>
          {SUMMER.figures.map((f, i) => (
            <polyline key={i} points={f.points} />
          ))}
        </g>
        {SUMMER.stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="white" fillOpacity={s.o} />
        ))}
      </g>
      <g style={depth(8)} className={LAYER}>
        {OBJECTS.map((o) => (
          <g key={o.n}>
            <circle
              cx={o.x}
              cy={o.y}
              r={4.5}
              fill={ICE}
              fillOpacity={o.n === TARGET ? 0.18 : 0.1}
              stroke={ICE}
              strokeOpacity={o.n === TARGET ? 0.9 : o.n === BESIDE_CROSSHAIR ? 0.45 : 0.55}
            />
            {LABELLED.has(o.n) ? (
              <text
                {...(o.n === BESIDE_CROSSHAIR
                  ? { x: o.x - 5, y: o.y - 6, textAnchor: "end" }
                  : { x: o.x + 8, y: o.y + 3.5 })}
                fill={ICE}
                fillOpacity={o.n === BESIDE_CROSSHAIR ? 0.45 : 0.55}
                fontSize={10}
                fontFamily="var(--font-mono)"
              >
                M{o.n}
              </text>
            ) : null}
          </g>
        ))}
        <Marker x={target.x} y={target.y} r={13} />
      </g>
    </Frame>
  );
}
