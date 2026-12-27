/**
 * What the globe shows when a Sky Gym item is looked at again: the right answer
 * in green, the player's wrong pick (if any) in red and, for Messier objects,
 * the host constellation in yellow. Also the camera distances shared with the rounds.
 */
import { separationDeg, type Result, type SkyPoint } from "@/lib/skyGym";
import type { SkyGymCatalog } from "@/lib/skyGymCatalog";

/** Camera distances (the globe's surface is at 10): the usual view and the closest. */
export const WIDE = 21;
export const CLOSEST = 10.6;

/** How near to go so that two points `degrees` apart stand clear of each other. */
export const closeUp = (degrees: number) =>
  10 + Math.min(4, Math.max(0.8, (degrees * Math.PI) / 180 / 0.005));

/** Answer and pick up to this far apart (degrees) are shown in one view. */
export const PAIR_LIMIT_DEG = 60;
/** Pairs this close need the close-up to be told apart. */
export const TIGHT_DEG = 1;

export type ReviewRole = "correct" | "pick" | "host";

export type Review = {
  correct: string;
  /** The wrong item picked; null when there is none to show. */
  pick: string | null;
  /** Why there is or isn't a pick. `unmatched`: the answer named nothing in the catalogue. */
  reason: Result["outcome"] | "unmatched";
  /** Constellation regions to light, in drawing order: later ones lie on top. */
  regions: { code: string; role: ReviewRole }[];
  /** Name of the host constellation (Messier objects only). */
  host: string | null;
  /** Degrees between answer and pick. */
  separation: number | null;
  view: Framing;
};

export type Framing = { center: SkyPoint; distance: number; both: boolean };

/** Halfway along the great circle from `a` to `b`. */
export function midpoint(a: SkyPoint, b: SkyPoint): SkyPoint {
  const rad = Math.PI / 180;
  const vec = ({ ra, dec }: SkyPoint) => [
    Math.cos(dec * rad) * Math.cos(ra * rad),
    Math.cos(dec * rad) * Math.sin(ra * rad),
    Math.sin(dec * rad),
  ];
  const [u, v] = [vec(a), vec(b)];
  const [x, y, z] = u.map((n, i) => n + v[i]);
  return {
    ra: (Math.atan2(y, x) / rad + 360) % 360,
    dec: Math.atan2(z, Math.hypot(x, y)) / rad,
  };
}

/**
 * Both points around their midpoint, with room for the figures around them;
 * or the answer alone when there is no pick or it is too far away.
 */
export function framing(correct: SkyPoint, pick: SkyPoint | null): Framing {
  const apart = pick ? separationDeg(correct, pick) : null;
  if (!pick || apart === null || apart > PAIR_LIMIT_DEG) {
    return { center: correct, distance: WIDE, both: false };
  }
  // Each point sits `half` from the middle; keep it within 70% of the view's half height.
  const half = ((apart / 2 + 10) * Math.PI) / 180;
  const fit = 10 * Math.cos(half) + (10 * Math.sin(half)) / (0.7 * Math.tan(Math.PI / 8));
  return { center: midpoint(correct, pick), distance: Math.max(WIDE, fit), both: true };
}

export function reviewOf(catalog: SkyGymCatalog, result: Result): Review {
  const { target, given, outcome } = result;
  const pick = given !== null && given !== target && catalog.all.includes(given) ? given : null;
  const light = (id: string, role: ReviewRole) =>
    catalog.figures(id).map((code) => ({ code, role }));
  const at = catalog.position(target);
  return {
    correct: target,
    pick,
    reason: outcome === "wrong" && !pick ? "unmatched" : outcome,
    regions:
      catalog.mode === "messiers"
        ? light(target, "host")
        : // Neighbours share a border: the answer's green goes on top.
          [...(pick ? light(pick, "pick") : []), ...light(target, "correct")],
    host: catalog.host(target),
    separation: pick ? separationDeg(at, catalog.position(pick)) : null,
    view: framing(at, pick ? catalog.position(pick) : null),
  };
}
