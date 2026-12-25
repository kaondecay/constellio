import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

// Execute the actual migration in isolated PostgreSQL, never in live user data.
const migration = readFileSync("drizzle/migrations/0011_daily_puzzle_wins.sql", "utf8");
const alice = "00000000-0000-4000-8000-000000000001";
const bob = "00000000-0000-4000-8000-000000000002";
let db: PGlite;

async function signIn(user: string | null, role = "authenticated") {
  await db.exec("RESET ROLE");
  await db.query("SELECT set_config('request.jwt.claim.sub', $1, false)", [user ?? ""]);
  await db.exec(`SET ROLE ${role}`);
}

/** Records a win for the puzzle of `offset` days from the server's UTC day. */
async function record(game: string, offset = 0) {
  const { rows } = await db.query<{ ok: boolean }>(
    "SELECT public.daily_puzzle_record_win($1, (now() AT TIME ZONE 'UTC')::date + $2::int) AS ok",
    [game, offset],
  );
  return rows[0]!.ok;
}

async function wins() {
  const { rows } = await db.query<{ user_id: string; game: string; today: boolean }>(
    `SELECT user_id, game, day = (now() AT TIME ZONE 'UTC')::date AS today
       FROM public.daily_puzzle_wins ORDER BY game`,
  );
  return rows;
}

beforeAll(async () => {
  db = new PGlite();
  // Like Supabase, new tables are open to the API roles until revoked.
  await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
    CREATE SCHEMA auth;
    CREATE TABLE auth.users (id uuid PRIMARY KEY);
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS
      $$ SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    GRANT USAGE ON SCHEMA public, auth TO anon, authenticated, service_role;
    GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated, service_role;
    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated;`);
  await db.exec(migration);
  await db.exec(migration); // safe to run twice
  await db.query("INSERT INTO auth.users VALUES ($1), ($2)", [alice, bob]);
}, 30000);
beforeEach(async () => {
  await db.exec("RESET ROLE; TRUNCATE public.daily_puzzle_wins;");
});
afterAll(async () => {
  await db?.close();
});

describe("daily puzzle wins", () => {
  it("stores one row per game and server UTC day, however often it is called", async () => {
    await signIn(alice);
    expect([await record("motd"), await record("motd"), await record("constellio")]).toEqual([
      true,
      true,
      true,
    ]);
    expect(await wins()).toEqual([
      { user_id: alice, game: "constellio", today: true },
      { user_id: alice, game: "motd", today: true },
    ]);
  });

  it("refuses another day's puzzle and unknown games", async () => {
    await signIn(alice);
    expect(await record("motd", -1)).toBe(false);
    expect(await record("motd", 1)).toBe(false);
    await expect(record("chess")).rejects.toThrow("Invalid daily win");
    expect(await wins()).toEqual([]);
  });

  it("shows players only their own wins", async () => {
    await signIn(alice);
    await record("motd");
    await signIn(bob);
    expect(await wins()).toEqual([]);
  });

  it("allows no direct writes, and nothing at all when signed out", async () => {
    await signIn(alice);
    await expect(
      db.query("INSERT INTO public.daily_puzzle_wins (user_id, game) VALUES ($1, 'motd')", [alice]),
    ).rejects.toThrow("permission denied");
    await signIn(null);
    await expect(record("motd")).rejects.toThrow("Authentication required");
    await signIn(null, "anon");
    await expect(record("motd")).rejects.toThrow("permission denied");
    await expect(wins()).rejects.toThrow("permission denied");
  });
});
