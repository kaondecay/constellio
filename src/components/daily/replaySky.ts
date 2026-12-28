/**
 * What the celestial globe shows for an archived game: constellations to
 * light, objects to mark, where to look and the legend's entries. Drawn by
 * ReplayGlobe.tsx.
 *
 * While today's game is still open this holds only what the player has done:
 * no target, no host constellation, and a view that follows the guesses alone.
 */
import type { SkyMark } from "@/components/constellio/Globe";
import { EXACT, band } from "@/components/daily/distanceBands";
import { CONSTELLIO } from "@/lib/constellio";
import { constellationAt } from "@/lib/constellioGeometry";
import type { ArchivedConstellio, ArchivedGame, ArchivedMessier } from "@/lib/dailyArchive";
import { pathThrough } from "@/lib/dailyGames";
import type { TKey } from "@/lib/i18n";
import { separationDeg, type SkyPoint } from "@/lib/skyGym";
import { WIDE, midpoint } from "@/lib/skyGymReview";

/** The game globe's own colours: the two ends, a pick, a constellation on the path. */
export const ENDS = "#7ec8ff";
export const PICK = "#f5d06b";
export const ON_PATH = "#7ee787";
/** Sky Gym's colour for a Messier object's constellation. */
export const HOST = "#facc15";

/** The games' own camera distance, for a globe with nothing on it. */
const WHOLE = 26;
/** Points up to this far from the middle still face the viewer. */
const FACING_DEG = 60;
/** The answer stays a little further in, so its constellation keeps its shape. */
const CENTRAL_DEG = 55;
/** Where a game with nothing to show looks: Orion, whatever the answer. */
export const NOWHERE: SkyPoint = { ra: 84, dec: 0 };

export type LegendItem = { color: string; label: TKey; name?: string };
export type ReplaySky = {
  highlights: { code: string; color: number }[];
  marks: SkyMark[];
  view: { center: SkyPoint; distance: number };
  /** Every constellation's figure, faint: in an open game that is the paid hint. */
  showLines: boolean;
  legend: LegendItem[];
};

const hex = (color: string) => parseInt(color.slice(1), 16);
const centreOf = (code: string): SkyPoint => {
  const c = CONSTELLIO.centers[code];
  return { ra: c.ra * 15, dec: c.dec };
};

/**
 * The view with the most points on the near side of the globe, the closest
 * such one; `must` is a point that has to be well inside it.
 */
function frame(points: SkyPoint[], must?: SkyPoint): ReplaySky["view"] {
  let best = { center: NOWHERE, seen: 0, spread: 0 };
  for (const a of must ? [must] : points) {
    for (const b of points) {
      const center = midpoint(a, b);
      if (separationDeg(center, a) > (must ? CENTRAL_DEG : FACING_DEG)) continue;
      const near = points.map((p) => separationDeg(center, p)).filter((d) => d <= FACING_DEG);
      const spread = Math.max(...near);
      if (near.length > best.seen || (near.length === best.seen && spread < best.spread)) {
        best = { center, seen: near.length, spread };
      }
    }
  }
  if (!best.seen) return { center: NOWHERE, distance: WHOLE };
  // Room for the figures around the outermost points, also on a phone's narrower globe.
  const half = ((best.spread + 10) * Math.PI) / 180;
  const fit = 10 * Math.cos(half) + (10 * Math.sin(half)) / (0.8 * Math.tan(Math.PI / 8));
  return { center: best.center, distance: Math.max(WIDE, fit) };
}

function constellioSky(game: ArchivedConstellio): ReplaySky {
  const { start, chain, optimal, status, hint } = game;
  const open = optimal === null;
  const target = open ? null : game.target;
  const won = status === "won" ? (pathThrough(new Set(chain), start, game.target) ?? chain) : null;
  const ends = target ? [start, target] : [start];
  const inner = (codes: readonly string[]) => codes.filter((c) => !ends.includes(c));
  const picks = inner(chain).filter((c) => !won?.includes(c));
  // The winning path, or the part of the solution that wasn't found.
  const path = inner(won ?? optimal ?? []).filter((c) => won || !chain.includes(c));
  const light = (codes: string[], color: string) => codes.map((code) => ({ code, color }));
  // Neighbours share a border, so the ends are drawn last, on top.
  const lit = [...light(picks, PICK), ...light(path, ON_PATH), ...light(ends, ENDS)];
  return {
    highlights: lit.map(({ code, color }) => ({ code, color: hex(color) })),
    marks: [...lit].reverse().map(({ code, color }) => ({
      ...centreOf(code),
      kind: "name",
      color,
      label: CONSTELLIO.names[code],
    })),
    view: frame(lit.map(({ code }) => centreOf(code))),
    showLines: !open || hint,
    legend: [
      { color: ENDS, label: open ? "cal.sky.start" : "cal.sky.ends" },
      ...(path.length
        ? [{ color: ON_PATH, label: won ? "result.path" : "win.optimalPath" } as const]
        : []),
      ...(picks.length
        ? [{ color: PICK, label: won ? "result.offPath" : "cal.sky.picks" } as const]
        : []),
    ],
  };
}

function messierSky(game: ArchivedMessier): ReplaySky {
  const { guesses, answer, hint } = game;
  const host = answer && constellationAt(answer.ra, answer.dec);
  const at = ({ ra, dec }: SkyPoint): SkyPoint => ({ ra, dec });
  const misses = guesses.filter(({ m }) => m.n !== answer?.n);
  const all = misses.map(({ m }) => at(m));
  return {
    highlights: host ? [{ code: host, color: hex(HOST) }] : [],
    marks: [
      ...(answer
        ? [{ ...at(answer), kind: "ring", color: EXACT.css, label: `M${answer.n}` } as const]
        : []),
      ...misses.map(
        ({ m, sep }): SkyMark => ({
          ...at(m),
          kind: "dot",
          color: band(sep).css,
          label: `M${m.n}`,
          outline: true,
        }),
      ),
    ],
    view: answer ? frame([at(answer), ...all], at(answer)) : frame(all),
    showLines: answer !== null || hint,
    legend: [
      ...(answer
        ? [{ color: EXACT.css, label: "cal.sky.target", name: `M${answer.n}` } as const]
        : []),
      ...(host
        ? [{ color: HOST, label: "gym.review.host", name: CONSTELLIO.names[host] } as const]
        : []),
    ],
  };
}

export function replaySky(game: ArchivedGame): ReplaySky {
  return game.puzzle === "constellio" ? constellioSky(game) : messierSky(game);
}
