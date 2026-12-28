import { useCanvasPaint, type Paint } from "@/components/GoldCanvas";

const TAU = Math.PI * 2;

/** A centred radial glow with CSS-style stops (shares of the radius `r`). */
function glow(
  ctx: CanvasRenderingContext2D,
  m: number,
  r: number,
  stops: [number, string][],
  clip: number,
) {
  const g = ctx.createRadialGradient(m, m, 0, m, m, r);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(m, m, clip, 0, TAU);
  ctx.fill();
}

/** The resting sun: inner corona, ring, outer glows and the shaded disc. */
const drawSun: Paint = (ctx, { w, scale, canvas }) => {
  const d = canvas.parentElement?.offsetWidth ?? 0;
  if (!d) return;
  const m = w / 2;
  const r = d / 2;

  // Corona: 2.4 d across, farthest-corner radius.
  glow(
    ctx,
    m,
    d * 1.2 * Math.SQRT2,
    [
      [0, "rgba(255,188,73,0.22)"],
      [0.4, "rgba(255,188,73,0.06)"],
      [0.7, "rgba(255,188,73,0)"],
    ],
    d * 1.2,
  );

  // Faint ring at 1.32 d.
  ctx.beginPath();
  ctx.arc(m, m, d * 0.66 - 0.5, 0, TAU);
  ctx.strokeStyle = "rgba(248,181,67,0.2)";
  ctx.lineWidth = 1;
  ctx.stroke();

  const disc = new Path2D();
  disc.arc(m, m, r, 0, TAU);

  // Outer glows (canvas shadows ignore the transform, hence `* scale`).
  ctx.save();
  ctx.fillStyle = "#f6a83a";
  for (const [blur, color] of [
    [90, "rgba(248,172,61,0.25)"],
    [40, "rgba(255,185,59,0.55)"],
  ] as const) {
    ctx.shadowBlur = blur * scale;
    ctx.shadowColor = color;
    ctx.fill(disc);
  }
  ctx.restore();

  // Surface: highlight at 38% 32%, out to the farthest corner.
  const x = m - r + d * 0.38;
  const y = m - r + d * 0.32;
  const surface = ctx.createRadialGradient(x, y, 0, x, y, d * 0.92);
  surface.addColorStop(0, "#ffe390");
  surface.addColorStop(0.5, "#f6a83a");
  surface.addColorStop(1, "#bb5d00");
  ctx.fillStyle = surface;
  ctx.fill(disc);

  // Inset shade on the lower right: the shadow cast by a frame around an
  // offset hole. The frame itself is drawn far off-canvas, so only its soft
  // shadow lands on the disc.
  const away = 10_000;
  ctx.save();
  ctx.clip(disc);
  const frame = new Path2D();
  frame.rect(away + m - d * 2, m - d * 2, d * 4, d * 4);
  frame.arc(away + m - 6, m - 8, r, 0, TAU);
  ctx.shadowOffsetX = -away * scale;
  ctx.shadowBlur = 18 * scale;
  ctx.shadowColor = "rgba(136,60,0,0.5)";
  ctx.fillStyle = "#000";
  ctx.fill(frame, "evenodd");
  ctx.restore();
};

/** The warm aura shown only while the sun is large, during the entrance. */
const drawFlash: Paint = (ctx, { w }) => {
  const m = w / 2;
  glow(
    ctx,
    m,
    m * Math.SQRT2,
    [
      [0, "rgba(255,206,110,0.5)"],
      [0.24, "rgba(255,184,64,0.32)"],
      [0.46, "rgba(240,150,40,0.12)"],
      [0.68, "rgba(240,150,40,0)"],
    ],
    m,
  );
};

const CENTRED =
  "pointer-events-none absolute top-1/2 left-1/2 aspect-square max-w-none -translate-x-1/2 -translate-y-1/2";

/**
 * The sun's paint, filling its wrapper. `flashRef` is the entrance aura,
 * whose opacity PlanetarySystem drives.
 */
export function SunCanvas({
  flashRef,
}: {
  flashRef: React.MutableRefObject<HTMLCanvasElement | null>;
}) {
  const flash = useCanvasPaint(drawFlash);
  // The entrance scales the sun up to 3x.
  const sun = useCanvasPaint(drawSun, 3);
  return (
    <>
      <canvas
        ref={(el) => {
          flash.ref.current = el;
          flashRef.current = el;
        }}
        aria-hidden="true"
        className={`${CENTRED} w-[420%] opacity-0`}
      />
      {/* Plain CSS stand-in until the canvas has painted (and without JS). */}
      {!sun.painted && (
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_38%_32%,#ffe390,#f6a83a_50%,#bb5d00)] shadow-[0_0_40px_rgba(255,185,59,0.55),0_0_90px_rgba(248,172,61,0.25)]" />
      )}
      {/* Wide enough for the 90px glow. */}
      <canvas
        ref={sun.ref}
        aria-hidden="true"
        className={`${CENTRED} w-[max(240%,calc(100%+220px))]`}
      />
    </>
  );
}
