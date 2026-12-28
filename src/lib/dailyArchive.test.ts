import { describe, expect, it } from "vitest";

import { PREVIEW_SIZE, skyPreview, type Preview } from "@/components/daily/previewShapes";
import { ENDS, HOST, ON_PATH, PICK, replaySky } from "@/components/daily/replaySky";
import { CONSTELLATION_CODES } from "@/lib/constellio";
import {
  answerVisible,
  archiveMonth,
  archivedGame,
  daysOf,
  leadingBlanks,
  shiftMonth,
  type ArchivePuzzle,
  type ArchiveRow,
} from "@/lib/dailyArchive";
import {
  constellioAttempt,
  constellioPuzzleOn,
  messierAttempt,
  type DailyAttempt,
} from "@/lib/dailyAttempts";
import { DIFFICULTIES, MESSIER, messierAnswer } from "@/lib/dailyGames";
import { separationDeg } from "@/lib/skyGym";

const TODAY = "2027-01-05";
const PAST = "2027-01-03";

/** The row the database would hold for a game the app saved. */
const row = (a: DailyAttempt | null) => a as ArchiveRow;
const misses = (day: string, n: number, d: "easy" | "hard" = "easy") =>
  MESSIER.map((m) => m.n)
    .filter((m) => m !== messierAnswer(d, day).n)
    .slice(0, n);

describe("months", () => {
  it("lists a month's UTC days, leap years included", () => {
    expect(daysOf("2026-12")).toHaveLength(31);
    expect(daysOf("2027-02").at(-1)).toBe("2027-02-28");
    expect(daysOf("2028-02").at(-1)).toBe("2028-02-29");
    expect(daysOf("2027-04")[0]).toBe("2027-04-01");
  });

  it("starts weeks on Monday", () => {
    expect(leadingBlanks("2026-12")).toBe(1); // Tuesday
    expect(leadingBlanks("2027-02")).toBe(0); // Monday
    expect(leadingBlanks("2026-11")).toBe(6); // Sunday
  });

  it("steps across years", () => {
    expect(shiftMonth("2026-12", 1)).toBe("2027-01");
    expect(shiftMonth("2027-01", -1)).toBe("2026-12");
  });

  it("marks only the days after today as future", () => {
    const kinds = (month: string) =>
      archiveMonth({
        puzzle: "messier",
        difficulty: "easy",
        month,
        today: TODAY,
        rows: [],
        wins: [],
      })
        .filter((d) => d.kind === "future")
        .map((d) => d.day);
    expect(kinds("2027-01")[0]).toBe("2027-01-06");
    expect(kinds("2027-01")).toHaveLength(26);
    expect(kinds("2026-12")).toEqual([]);
    expect(kinds("2027-02")).toHaveLength(28);
  });
});

describe("attempts and old wins", () => {
  const day = (rows: ArchiveRow[], wins: string[], difficulty: "easy" | "hard" = "easy") =>
    archiveMonth({
      puzzle: "messier",
      difficulty,
      month: "2027-01",
      today: TODAY,
      rows,
      wins,
    }).find((d) => d.day === PAST);
  const easy = row(
    messierAttempt("easy", { day: PAST, guesses: misses(PAST, 2), forfeited: false }),
  );
  const won = row(
    messierAttempt("easy", {
      day: PAST,
      guesses: [messierAnswer("easy", PAST).n],
      forfeited: false,
    }),
  );

  it("shows a win without a saved game as solved, and nothing more", () => {
    expect(day([], [PAST])).toEqual({ day: PAST, kind: "solved" });
    expect(day([], [])).toEqual({ day: PAST, kind: "empty" });
  });

  it("puts the saved game before the win", () => {
    expect(day([easy], [PAST])).toMatchObject({ kind: "game", game: { status: "in_progress" } });
  });

  it("does not credit Hard with a win that Easy's game explains", () => {
    expect(day([won], [PAST], "hard")?.kind).toBe("empty");
    expect(day([easy], [PAST], "hard")?.kind).toBe("solved");
  });

  it("falls back to the win when the row can't be read", () => {
    expect(day([{ ...easy, guesses: ["?"] }], [PAST])?.kind).toBe("solved");
    expect(day([{ ...easy, status: "odd" }], [])?.kind).toBe("empty");
  });
});

describe("a row turned back into its game", () => {
  it.each(DIFFICULTIES)("keeps the %s game's log, score and answer", (difficulty) => {
    const p = constellioPuzzleOn(difficulty, PAST);
    const c = constellioAttempt(difficulty, {
      day: PAST,
      chain: p.optimal,
      forfeited: false,
      hint: true,
    });
    expect(archivedGame("constellio", row(c), TODAY)).toEqual({
      puzzle: "constellio",
      difficulty,
      day: PAST,
      status: "won",
      score: 7,
      hint: true,
      start: p.start,
      target: p.target,
      chain: p.optimal,
      optimal: p.optimal,
    });
  });

  it("prefers the saved answer and works out a missing one", () => {
    const a = row(messierAttempt("easy", { day: PAST, guesses: [31], forfeited: true }));
    const answerOf = (r: ArchiveRow) => {
      const g = archivedGame("messier", r, TODAY);
      return g?.puzzle === "messier" ? g.answer?.n : undefined;
    };
    expect(answerOf({ ...a, target_snapshot: { m: 99 } })).toBe(99);
    expect(answerOf({ ...a, target_snapshot: null })).toBe(messierAnswer("easy", PAST).n);
  });
});

describe("spoilers", () => {
  it("shows an unfinished game's answer only once its day is over", () => {
    expect(answerVisible("in_progress", TODAY, TODAY)).toBe(false);
    expect(answerVisible("in_progress", PAST, TODAY)).toBe(true);
    for (const s of ["won", "lost", "forfeited"]) expect(answerVisible(s, TODAY, TODAY)).toBe(true);
  });

  it("keeps today's open answer out of the game and its drawing", () => {
    const p = constellioPuzzleOn("hard", TODAY);
    const c = archivedGame(
      "constellio",
      row(constellioAttempt("hard", { day: TODAY, chain: [p.start, "Ori"], forfeited: false })),
      TODAY,
    )!;
    expect(c).toMatchObject({ optimal: null, score: null });

    const open = row(
      messierAttempt("easy", { day: TODAY, guesses: misses(TODAY, 2), forfeited: false }),
    );
    const m = archivedGame("messier", open, TODAY)!;
    expect(m).toMatchObject({ answer: null });
    const drawn = skyPreview(m);
    expect(drawn.dots).toHaveLength(2);
    expect(drawn.dots.some((d) => d.ring)).toBe(false);
    // Only the distances the player was already told may depend on the answer.
    const elsewhere = archivedGame("messier", { ...open, target_snapshot: { m: 7 } }, TODAY)!;
    expect(skyPreview(elsewhere).stars).toEqual(drawn.stars);

    const hintOnly = (snapshot: number) =>
      skyPreview(
        archivedGame(
          "messier",
          {
            ...row(
              messierAttempt("easy", { day: TODAY, guesses: [], forfeited: false, hint: true }),
            ),
            target_snapshot: { m: snapshot },
          },
          TODAY,
        )!,
      );
    expect(hintOnly(1)).toEqual(hintOnly(104));
  });
});

describe("sky previews", () => {
  const finite = (p: Preview) => {
    const pairs = [...p.context, ...p.figures.map((f) => f.points), p.trail ?? ""]
      .filter(Boolean)
      .flatMap((s) => s.split(" "))
      .flatMap((xy) => xy.split(",").map(Number));
    const dots = [...p.stars, ...p.dots].flatMap((d) => [d.x, d.y]);
    return [...pairs, ...dots].every((n) => Number.isFinite(n) && n >= 0 && n <= PREVIEW_SIZE);
  };
  const p = constellioPuzzleOn("easy", PAST);
  const base = { day: PAST, forfeited: false };
  const games: [string, ArchivePuzzle, DailyAttempt | null][] = [
    ["one pick", "constellio", constellioAttempt("easy", { ...base, chain: [p.start, "Oct"] })],
    [
      "hint only",
      "constellio",
      constellioAttempt("easy", { ...base, chain: [p.start], hint: true }),
    ],
    ["won", "constellio", constellioAttempt("easy", { ...base, chain: p.optimal })],
    [
      "every constellation, forfeited",
      "constellio",
      constellioAttempt("easy", {
        ...base,
        chain: [p.start, ...CONSTELLATION_CODES.filter((c) => c !== p.start)],
        forfeited: true,
      }),
    ],
    ["one guess", "messier", messierAttempt("easy", { ...base, guesses: [7] })],
    ["hint only", "messier", messierAttempt("easy", { ...base, guesses: [], hint: true })],
    [
      "at once",
      "messier",
      messierAttempt("easy", { ...base, guesses: [messierAnswer("easy", PAST).n] }),
    ],
    [
      "forfeited unplayed",
      "messier",
      messierAttempt("hard", { ...base, guesses: [], forfeited: true }),
    ],
    ["every miss", "messier", messierAttempt("easy", { ...base, guesses: misses(PAST, 109) })],
  ];

  it.each(games)("draws %s (%s) inside its square", (_name, puzzle, attempt) => {
    const game = archivedGame(puzzle, row(attempt), TODAY)!;
    const drawn = skyPreview(game);
    expect(finite(drawn)).toBe(true);
    if (puzzle === "constellio") {
      // Clean figures: no star, marker or other dot on them.
      expect(drawn.dots).toEqual([]);
      expect(drawn.stars).toEqual([]);
      expect(drawn.figures.length).toBeGreaterThan(0);
    } else {
      expect(drawn.dots.length).toBeGreaterThan(0);
      expect(drawn.stars.length).toBeGreaterThan(0);
    }
  });
});

describe("the replay's globe", () => {
  const num = (color: string) => parseInt(color.slice(1), 16);
  const constellio = (day: string, chain: string[], over: object = {}, snapshot?: object) => {
    const a = row(constellioAttempt("easy", { day, chain, forfeited: false, ...over }));
    return replaySky(
      archivedGame(
        "constellio",
        snapshot ? { ...a, target_snapshot: snapshot as never } : a,
        TODAY,
      )!,
    );
  };
  const messier = (day: string, guesses: number[], m: number, over: object = {}) =>
    replaySky(
      archivedGame(
        "messier",
        {
          ...row(messierAttempt("easy", { day, guesses, forfeited: false, ...over })),
          target_snapshot: { m },
        },
        TODAY,
      )!,
    );
  const p = constellioPuzzleOn("easy", PAST);
  const colours = (sky: ReturnType<typeof replaySky>) =>
    Object.fromEntries(sky.highlights.map((h) => [h.code, h.color]));

  it("tells start, target, path and other picks apart", () => {
    const lit = colours(constellio(PAST, [p.start, "Oct", ...p.optimal.slice(1)]));
    expect(lit).toEqual({
      ...Object.fromEntries(p.optimal.map((c) => [c, num(ON_PATH)])),
      [p.start]: num(ENDS),
      [p.target]: num(ENDS),
      Oct: num(PICK),
    });
    const lost = constellio(PAST, [p.start, p.optimal[1]], { forfeited: true });
    expect(colours(lost)).toMatchObject({
      [p.optimal[1]]: num(PICK),
      [p.optimal[2]]: num(ON_PATH),
      [p.target]: num(ENDS),
    });
    expect(lost.showLines).toBe(true);
  });

  it("marks Messier guesses, the target and its constellation", () => {
    const sky = messier(PAST, [31, 8], 57, { forfeited: true });
    expect(sky.marks.map((m) => [m.label, m.kind])).toEqual([
      ["M57", "ring"],
      ["M31", "dot"],
      ["M8", "dot"],
    ]);
    expect(sky.highlights).toEqual([{ code: "Lyr", color: num(HOST) }]);
    expect(sky.legend.map((l) => l.name)).toEqual(["M57", "Lyra"]);
  });

  it("gives away nothing about today's open Constellio", () => {
    const chain = ["Crv", "Vir"];
    const sky = constellio(
      TODAY,
      chain,
      {},
      { start: "Crv", target: "Aur", optimal: ["Crv", "Aur"] },
    );
    expect(colours(sky)).toEqual({ Crv: num(ENDS), Vir: num(PICK) });
    expect(sky.marks.map((m) => m.label).sort()).toEqual(["Corvus", "Virgo"]);
    expect(sky.showLines).toBe(false);
    // The same for any other target, down to the camera.
    expect(sky).toEqual(
      constellio(TODAY, chain, {}, { start: "Crv", target: "Gru", optimal: ["Crv", "Gru"] }),
    );
  });

  it("gives away nothing about today's open Messier", () => {
    const guesses = [31, 42];
    const sky = messier(TODAY, guesses, 16);
    expect(sky.highlights).toEqual([]);
    expect(sky.legend).toEqual([]);
    expect(sky.showLines).toBe(false);
    expect(sky.marks.map((m) => m.label)).toEqual(["M31", "M42"]);
    // Only the distances the player was already told depend on the answer.
    const other = messier(TODAY, guesses, 104);
    expect(other.view).toEqual(sky.view);
    const place = (s: typeof sky) => s.marks.map(({ color: _, ...m }) => m);
    expect(place(other)).toEqual(place(sky));
    // With the hint alone there is nothing to look at but the hint's lines.
    expect(messier(TODAY, [], 16, { hint: true })).toEqual(messier(TODAY, [], 104, { hint: true }));
    expect(messier(TODAY, [], 16, { hint: true }).showLines).toBe(true);
  });

  it("opens facing the game", () => {
    const { view } = messier(PAST, [65], 66, { forfeited: true });
    expect(view.center.dec).toBeCloseTo(13, 0);
    expect(view.distance).toBe(21);
    // Too far apart for one side of the globe: the target stays in view, with
    // as many guesses as fit around it.
    const far = messier(PAST, [7, 82, 51], 81, { forfeited: true });
    const away = far.marks.map((m) => [m.label, separationDeg(far.view.center, m) <= 60]);
    expect(Object.fromEntries(away)).toEqual({ M81: true, M82: true, M51: true, M7: false });
    // A path right across the sky shows as much of itself as one side can.
    const aur = { start: "Aur", target: "Gru", optimal: ["Aur", "Tau", "Cet", "Scl", "Gru"] };
    const path = constellio(PAST, ["Aur", "Tau"], { forfeited: true }, aur);
    const facing = path.marks.filter((m) => separationDeg(path.view.center, m) <= 60);
    expect(facing).toHaveLength(4);
  });
});
