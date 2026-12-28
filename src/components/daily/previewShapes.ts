/**
 * The small sky map of an archived game, as plain shapes for the calendar
 * cells (SkyPreview.tsx). Constellio shows only constellation figures, in the
 * globe's colours; Messier marks its objects among the stars. It draws only
 * what the game holds, so a hidden answer can't show in it.
 */
import { EXACT, band } from "@/components/daily/distanceBands";
import { ENDS, NOWHERE, ON_PATH, PICK } from "@/components/daily/replaySky";
import { CONSTELLIO } from "@/lib/constellio";
import { CONSTELLATION_SHAPES, type RaDec } from "@/lib/constellioGeometry";
import type { ArchivedConstellio, ArchivedGame, ArchivedMessier } from "@/lib/dailyArchive";
import { pathThrough } from "@/lib/dailyGames";
import { SKY_STARS, middle, stereographic } from "@/lib/skyFigure";
import { separationDeg, type SkyPoint } from "@/lib/skyGym";

/** The side of the square drawing. */
export const PREVIEW_SIZE = 100;
/** Everything a game drew stays inside this circle, clear of the cell's corners. */
const INNER = PREVIEW_SIZE * 0.42;
/** Widest view, in degrees from the centre; anything beyond sits on its edge. */
const WIDEST = 120;
/** Magnitude of the faintest star drawn. */
const FAINTEST = 3.2;

const r1 = (n: number) => Math.round(n * 10) / 10;

export type PreviewDot = {
  x: number;
  y: number;
  r: number;
  color: string;
  /** The answer: drawn with a ring around it. */
  ring: boolean;
};
export type Preview = {
  stars: { x: number; y: number; r: number }[];
  /** SVG `points`: other constellations' figures, for context. */
  context: string[];
  figures: { points: string; color: string }[];
  /** SVG `points`: the guesses joined in order. */
  trail: string | null;
  dots: PreviewDot[];
};

/** A square view that keeps `points` inside its inner circle. */
function viewOf(centre: SkyPoint, points: RaDec[], narrowest: number) {
  const away = ([ra, dec]: RaDec) => separationDeg(centre, { ra, dec });
  const radius = Math.min(WIDEST, Math.max(narrowest, ...points.map(away)));
  const scale = INNER / (2 * Math.tan((radius * Math.PI) / 360));
  const flat = stereographic(centre);
  const mid = PREVIEW_SIZE / 2;
  const place = ([ra, dec]: RaDec) => {
    const p = flat(ra, dec);
    const d = Math.hypot(p.x, p.y) * scale;
    const k = d > INNER ? (INNER / d) * scale : scale;
    return { x: r1(mid + p.x * k), y: r1(mid + p.y * k) };
  };
  /** Like `place`, but null outside the square instead of moved to the edge. */
  const inside = ([ra, dec]: RaDec) => {
    const p = flat(ra, dec);
    const [x, y] = [r1(mid + p.x * scale), r1(mid + p.y * scale)];
    return x >= 0 && y >= 0 && x <= PREVIEW_SIZE && y <= PREVIEW_SIZE ? { x, y } : null;
  };
  /** A constellation's strokes as SVG `points`, those fully in view. */
  const figure = (code: string) =>
    strokesOf(code).flatMap((stroke) => {
      const line = stroke.map(inside);
      return line.every((p) => p !== null) ? [join(line)] : [];
    });
  /** The other figures; on a wide view they are a tangle, so there are none. */
  const context = (skip: readonly string[]) =>
    radius <= 45
      ? Object.keys(CONSTELLATION_SHAPES.lines)
          .filter((code) => !skip.includes(code))
          .flatMap(figure)
      : [];
  return { place, inside, figure, context };
}

const strokesOf = (code: string) => CONSTELLATION_SHAPES.lines[code] ?? [];
const join = (points: { x: number; y: number }[]) => points.map((p) => `${p.x},${p.y}`).join(" ");

function constellioPreview(game: ArchivedConstellio): Preview {
  const { start, target, chain, status } = game;
  const codes = [...new Set([start, target, ...chain])];
  const won = status === "won" ? (pathThrough(new Set(chain), start, target) ?? chain) : null;
  const color = (code: string) =>
    code === start || code === target ? ENDS : won?.includes(code) ? ON_PATH : PICK;
  const points = codes.flatMap((c) => strokesOf(c).flat());
  const centres = codes.map((code): RaDec => {
    const c = CONSTELLIO.centers[code];
    return [c.ra * 15, c.dec];
  });
  const v = viewOf(middle(centres), points, 20);
  return {
    // Lines only: a star or a marker would sit on the figures as a dot.
    stars: [],
    dots: [],
    trail: null,
    context: v.context(codes),
    figures: codes.flatMap((code) =>
      v.figure(code).map((line) => ({ points: line, color: color(code) })),
    ),
  };
}

function messierPreview(game: ArchivedMessier): Preview {
  const { guesses, answer } = game;
  const points = guesses.map(({ m }): RaDec => [m.ra, m.dec]);
  // Without an answer to show, the view follows the guesses alone.
  const v = viewOf(answer ?? (points.length ? middle(points) : NOWHERE), points, 25);
  const dots: PreviewDot[] = guesses
    .filter(({ m }) => m.n !== answer?.n)
    .map(({ m, sep }) => ({
      ...v.place([m.ra, m.dec]),
      r: 3.6,
      color: band(sep).css,
      ring: false,
    }));
  if (answer) {
    dots.push({ ...v.place([answer.ra, answer.dec]), r: 3, color: EXACT.css, ring: true });
  }
  return {
    stars: SKY_STARS.flatMap(([ra, dec, mag]) => {
      const p = mag < FAINTEST ? v.inside([ra, dec]) : null;
      return p ? [{ ...p, r: r1(Math.max(0.4, 1.3 - mag * 0.2)) }] : [];
    }),
    context: v.context([]),
    figures: [],
    trail: points.length > 1 ? join(points.map(v.place)) : null,
    dots,
  };
}

export function skyPreview(game: ArchivedGame): Preview {
  return game.puzzle === "constellio" ? constellioPreview(game) : messierPreview(game);
}
