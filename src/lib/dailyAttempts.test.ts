import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { constellioAttempt, constellioPuzzleOn, messierAttempt } from "@/lib/dailyAttempts";
import {
  DIFFICULTIES,
  EASY_MESSIERS,
  HARD_GUESS_LIMIT,
  MESSIER,
  constellioScore,
  messierAnswer,
  saveConstellioGame,
  saveMessierGame,
} from "@/lib/dailyGames";

const DAY = "2026-12-15";
const misses = (d: "easy" | "hard") =>
  MESSIER.map((m) => m.n).filter((n) => n !== messierAnswer(d, DAY).n);

describe("the puzzles of past days", () => {
  it("come from the UTC date alone", () => {
    // Fixed values: a change here means past days are no longer reproducible.
    expect({
      easy: constellioPuzzleOn("easy", DAY),
      hard: constellioPuzzleOn("hard", DAY),
      messier: DIFFICULTIES.map((d) => messierAnswer(d, DAY).n),
    }).toMatchInlineSnapshot(`
      {
        "easy": {
          "optimal": [
            "Aur",
            "Tau",
            "Cet",
            "Scl",
            "Gru",
          ],
          "start": "Aur",
          "target": "Gru",
        },
        "hard": {
          "optimal": [
            "Cru",
            "Cen",
            "Hya",
            "Lib",
            "Oph",
            "Ser",
          ],
          "start": "Cru",
          "target": "Ser",
        },
        "messier": [
          81,
          26,
        ],
      }
    `);
    expect(EASY_MESSIERS).toContain(messierAnswer("easy", DAY).n);
  });
});

describe("constellio attempts", () => {
  it.each(DIFFICULTIES)("maps an untouched, partial, won and forfeited %s game", (difficulty) => {
    const p = constellioPuzzleOn(difficulty, DAY);
    const save = { day: DAY, chain: [p.start], forfeited: false };
    expect(constellioAttempt(difficulty, save)).toBeNull();
    expect(constellioAttempt(difficulty, { ...save, hint: true })).toMatchObject({
      status: "in_progress",
      hints_used: 1,
    });

    const chain = p.optimal.slice(0, 2);
    expect(constellioAttempt(difficulty, { ...save, chain })).toEqual({
      puzzle_type: "constellio",
      difficulty,
      puzzle_date: DAY,
      status: "in_progress",
      score: null,
      hints_used: 0,
      guesses: chain,
      target_snapshot: p,
    });
    expect(constellioAttempt(difficulty, { ...save, chain: p.optimal, hint: true })).toMatchObject({
      status: "won",
      score: constellioScore(p.optimal, p, true),
      hints_used: 1,
      guesses: p.optimal,
    });
    expect(constellioAttempt(difficulty, { ...save, chain, forfeited: true })).toMatchObject({
      status: "forfeited",
      score: null,
      guesses: chain,
    });
  });
});

describe("messier attempts", () => {
  it.each(DIFFICULTIES)("maps an untouched, partial, won and forfeited %s game", (difficulty) => {
    const m = messierAnswer(difficulty, DAY).n;
    const two = misses(difficulty).slice(0, 2);
    const save = { day: DAY, guesses: [] as number[], forfeited: false };
    expect(messierAttempt(difficulty, save)).toBeNull();
    expect(messierAttempt(difficulty, { ...save, guesses: two.slice(0, 1) })).toEqual({
      puzzle_type: "messier",
      difficulty,
      puzzle_date: DAY,
      status: "in_progress",
      score: 1,
      hints_used: 0,
      guesses: two.slice(0, 1),
      target_snapshot: { m },
    });
    expect(messierAttempt(difficulty, { ...save, guesses: [...two, m], hint: true })).toMatchObject(
      { status: "won", score: 6, hints_used: 1, guesses: [...two, m] },
    );
    expect(messierAttempt(difficulty, { ...save, guesses: two, forfeited: true })).toMatchObject({
      status: "forfeited",
      guesses: two,
    });
  });

  it("is lost only on Hard, at the guess limit", () => {
    const guesses = (d: "easy" | "hard") => misses(d).slice(0, HARD_GUESS_LIMIT);
    const save = { day: DAY, forfeited: false };
    expect(messierAttempt("hard", { ...save, guesses: guesses("hard") })?.status).toBe("lost");
    expect(messierAttempt("easy", { ...save, guesses: guesses("easy") })?.status).toBe(
      "in_progress",
    );
  });
});

describe("the attempt store", () => {
  const storage = new Map<string, string>();
  let upsert: ReturnType<typeof vi.fn>;
  let signIn: (user: string | null) => void;
  let mount: () => void;
  let store: typeof import("@/lib/dailyAttemptStore");

  const game = { day: DAY, guesses: misses("easy").slice(0, 1), forfeited: false };
  /** The rows sent so far, without the user. */
  const sent = () => upsert.mock.calls.map(([row]) => row);
  const settle = () => new Promise((r) => setTimeout(r, 0));

  beforeEach(async () => {
    storage.clear();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (k: string) => storage.get(k) ?? null,
        setItem: (k: string, v: string) => void storage.set(k, v),
      },
      addEventListener: () => {},
    });
    upsert = vi.fn(async () => ({ error: null }));
    vi.resetModules();
    vi.doMock("@/integrations/supabase/client", () => ({
      supabase: {
        from: () => ({ upsert }),
        auth: {
          onAuthStateChange: (cb: (event: string, session: unknown) => void) => {
            signIn = (user) => cb("SIGNED_IN", user && { user: { id: user } });
          },
        },
      },
    }));
    // Run the hook's effect without a component.
    vi.doMock("react", async (original) => ({
      ...(await original<typeof import("react")>()),
      useEffect: (effect: () => void) => effect(),
    }));
    store = await import("@/lib/dailyAttemptStore");
    mount = () => store.useDailyAttemptSync();
    mount();
  });
  afterEach(() => {
    vi.doUnmock("react");
    vi.doUnmock("@/integrations/supabase/client");
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("keeps the browser save but sends nothing when signed out", async () => {
    signIn(null);
    store.keepMessierGame("easy", game);
    await settle();
    expect(JSON.parse(storage.get("messier:game:easy")!)).toEqual(game);
    expect([...storage.keys()]).toEqual(["messier:game:easy"]);
    expect(upsert).not.toHaveBeenCalled();
  });

  it("sends every step of a signed-in game under its own key", async () => {
    signIn("alice");
    const p = constellioPuzzleOn("hard", DAY);
    store.keepConstellioGame("hard", { day: DAY, chain: p.optimal.slice(0, 2), forfeited: false });
    store.keepConstellioGame("hard", { day: DAY, chain: p.optimal, forfeited: false });
    store.keepMessierGame("easy", game);
    await settle();
    expect(sent()).toMatchObject([
      { user_id: "alice", puzzle_type: "constellio", difficulty: "hard", status: "in_progress" },
      { user_id: "alice", puzzle_type: "constellio", difficulty: "hard", status: "won" },
      { user_id: "alice", puzzle_type: "messier", difficulty: "easy", status: "in_progress" },
    ]);
    expect(upsert.mock.calls[0][1]).toEqual({
      onConflict: "user_id,puzzle_type,difficulty,puzzle_date",
    });
  });

  it("sends saved games on sign-in, once, and not to a second account", async () => {
    const p = constellioPuzzleOn("easy", "2026-12-14");
    saveConstellioGame("easy", { day: "2026-12-14", chain: p.optimal, forfeited: false });
    saveMessierGame("hard", { ...game, guesses: misses("hard").slice(0, 2) });
    signIn("alice");
    await settle();
    expect(sent()).toMatchObject([
      { puzzle_type: "constellio", puzzle_date: "2026-12-14", status: "won" },
      { puzzle_type: "messier", difficulty: "hard", puzzle_date: DAY },
    ]);
    mount();
    await settle();
    expect(upsert).toHaveBeenCalledTimes(2);
    signIn(null);
    signIn("bob");
    await settle();
    expect(upsert).toHaveBeenCalledTimes(2);
  });

  it("stops quietly while the table does not exist", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    upsert.mockResolvedValue({ error: { code: "PGRST205", message: "no table" } });
    signIn("alice");
    store.keepMessierGame("easy", game);
    await settle();
    store.keepMessierGame("easy", { ...game, forfeited: true });
    await settle();
    expect(upsert).toHaveBeenCalledTimes(1);
    expect(warn).not.toHaveBeenCalled();
    expect(JSON.parse(storage.get("messier:game:easy")!).forfeited).toBe(true);
  });

  it("survives a failed request and sends the game again next time", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    upsert.mockRejectedValueOnce(new Error("offline"));
    upsert.mockResolvedValueOnce({ error: { code: "", message: "Failed to fetch" } });
    signIn("alice");
    store.keepMessierGame("easy", game);
    await settle();
    mount();
    await settle();
    mount();
    await settle();
    expect(upsert).toHaveBeenCalledTimes(3);
    expect(warn).toHaveBeenCalledTimes(2);
    mount();
    await settle();
    expect(upsert).toHaveBeenCalledTimes(3);
  });
});
