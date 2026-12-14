/**
 * Completed problems of the signed-in user, kept in the `problem_completions`
 * table (RLS: each user reads, adds and removes only their own rows; see
 * drizzle/migrations/0005_problem_completions.sql).
 *
 * One store per browser tab, shared by the problem bank list and the problem
 * pages, so a toggle on one shows on the other at once. Changes are optimistic
 * and rolled back if the database refuses them.
 */
import { useSyncExternalStore } from "react";
import { supabase } from "@/integrations/supabase/client";

type State = {
  /** Auth and the user's list are known. */
  ready: boolean;
  userId: string | null;
  completed: ReadonlySet<string>;
};

const EMPTY: State = { ready: false, userId: null, completed: new Set() };

let state: State = EMPTY;
const listeners = new Set<() => void>();
let started = false;
/** Bumped on every change to an id, so a stale failure doesn't undo a newer toggle. */
const versions = new Map<string, number>();

function setState(next: Partial<State>) {
  state = { ...state, ...next };
  for (const l of listeners) l();
}

async function loadFor(userId: string | null) {
  if (!userId) {
    setState({ ready: true, userId: null, completed: new Set() });
    return;
  }
  setState({ userId });
  const { data, error } = await supabase
    .from("problem_completions")
    .select("problem_id")
    .eq("user_id", userId);
  if (state.userId !== userId) return; // signed out or switched meanwhile
  if (error) console.error("[completions] could not load", error.message);
  setState({ ready: true, completed: new Set((data ?? []).map((r) => r.problem_id)) });
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  void supabase.auth.getSession().then(({ data }) => loadFor(data.session?.user.id ?? null));
  supabase.auth.onAuthStateChange((_event, session) => {
    const id = session?.user.id ?? null;
    if (id !== state.userId) void loadFor(id);
  });
}

function subscribe(listener: () => void) {
  start();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

async function setCompleted(problemId: string, done: boolean): Promise<void> {
  const userId = state.userId;
  if (!userId) return;
  const version = (versions.get(problemId) ?? 0) + 1;
  versions.set(problemId, version);

  const before = state.completed.has(problemId);
  const next = new Set(state.completed);
  if (done) next.add(problemId);
  else next.delete(problemId);
  setState({ completed: next });

  const { error } = done
    ? await supabase
        .from("problem_completions")
        .upsert(
          { user_id: userId, problem_id: problemId },
          { onConflict: "user_id,problem_id", ignoreDuplicates: true },
        )
    : await supabase
        .from("problem_completions")
        .delete()
        .eq("user_id", userId)
        .eq("problem_id", problemId);

  if (error) {
    console.error("[completions] could not save", error.message);
    if (versions.get(problemId) === version && state.userId === userId) {
      const rollback = new Set(state.completed);
      if (before) rollback.add(problemId);
      else rollback.delete(problemId);
      setState({ completed: rollback });
    }
  }
}

export function useProblemCompletions() {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => state,
    () => EMPTY,
  );
  return {
    ready: snapshot.ready,
    signedIn: snapshot.userId !== null,
    isCompleted: (id: string) => snapshot.completed.has(id),
    /** Flips a problem; does nothing when signed out (the caller asks to sign in). */
    toggle: (id: string) => setCompleted(id, !state.completed.has(id)),
    markCompleted: (id: string) =>
      state.completed.has(id) ? Promise.resolve() : setCompleted(id, true),
  };
}
