import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";

import { PageShell } from "@/components/PageShell";
import { MathText } from "@/components/problems/MathText";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { getNextQuestion, submitAnswer, type QuizMode } from "@/lib/quiz.functions";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Quiz · Constellio" },
      {
        name: "description",
        content:
          "Rated astronomy quiz: general knowledge and short problems. Your rating rises with harder questions and faster answers.",
      },
      { property: "og:title", content: "Quiz · Constellio" },
      { property: "og:description", content: "A rated astronomy quiz with general knowledge and short problems." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuizPage,
});

type Question = {
  id: string;
  category: string;
  text: string;
  choices: string[];
  rating: number;
  elapsed: number;
};
type Result = Awaited<ReturnType<typeof submitAnswer>>;

const MODES: { id: QuizMode; label: string }[] = [
  { id: "all", label: "Both" },
  { id: "general-knowledge", label: "General knowledge" },
  { id: "short-problems", label: "Short problems" },
];

function QuizPage() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED")
        setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <PageShell title="Quiz">
      {!ready ? null : user ? <Quiz email={user.email ?? ""} /> : <SignIn />}
    </PageShell>
  );
}

function SignIn() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const res =
      mode === "in"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${window.location.origin}/quiz` },
          });
    setBusy(false);
    if (res.error) setMsg(res.error.message);
    else if (mode === "up" && !res.data.session) setMsg("Check your email to confirm your account.");
  }

  async function google() {
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/quiz` });
    if (r.error) setMsg(String(r.error.message ?? r.error));
  }

  return (
    <div className="mt-8 max-w-sm rounded-2xl border border-baby-blue/40 bg-card/40 p-6">
      <p className="text-sm text-muted-foreground">
        Sign in to play. Everyone starts at a rating of 1000.
      </p>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
        />
        <input
          type="password"
          required
          minLength={6}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
        />
        <button
          disabled={busy}
          className="w-full rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
        >
          {mode === "in" ? "Sign in" : "Create account"}
        </button>
      </form>
      <button
        onClick={google}
        className="mt-3 w-full rounded-lg border border-border px-3 py-2 text-sm hover:bg-accent"
      >
        Continue with Google
      </button>
      <button
        onClick={() => setMode(mode === "in" ? "up" : "in")}
        className="mt-3 text-xs text-baby-blue hover:underline"
      >
        {mode === "in" ? "No account? Create one" : "Have an account? Sign in"}
      </button>
      {msg ? <p className="mt-3 text-xs text-muted-foreground">{msg}</p> : null}
    </div>
  );
}

function Quiz({ email }: { email: string }) {
  const next = useServerFn(getNextQuestion);
  const submit = useServerFn(submitAnswer);
  const [mode, setMode] = useState<QuizMode>("all");
  const [rating, setRating] = useState<number | null>(null);
  const [question, setQuestion] = useState<Question | null | undefined>(undefined);
  const [result, setResult] = useState<Result | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [started, setStarted] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    async (m: QuizMode) => {
      setError(null);
      setResult(null);
      setPicked(null);
      setQuestion(undefined);
      try {
        const r = await next({ data: { mode: m } });
        setRating(r.userRating);
        setQuestion(r.question);
        if (r.question) setStarted(Date.now() - r.question.elapsed * 1000);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong.");
      }
    },
    [next],
  );

  useEffect(() => {
    load(mode);
  }, [mode, load]);

  useEffect(() => {
    if (!question || result) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [question, result]);

  async function answer(i: number) {
    if (!question || picked !== null) return;
    setPicked(i);
    try {
      const r = await submit({ data: { questionId: question.id, choice: i } });
      setResult(r);
      setRating(r.userRating);
    } catch (e) {
      setPicked(null);
      setError(e instanceof Error ? e.message : "Something went wrong.");
    }
  }

  const seconds = result ? result.seconds : Math.max(0, (now - started) / 1000);

  return (
    <div className="mt-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`rounded-full border px-3 py-1 text-sm transition ${
                mode === m.id
                  ? "border-baby-blue/70 text-baby-blue"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span>
            Your rating: <span className="font-semibold text-baby-blue">{rating ?? "…"}</span>
          </span>
          <button
            onClick={() => supabase.auth.signOut()}
            className="text-xs text-muted-foreground hover:text-foreground"
            title={email}
          >
            Sign out
          </button>
        </div>
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      {question === undefined ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : question === null ? (
        <p className="text-sm text-muted-foreground">No questions in this category yet.</p>
      ) : (
        <div className="rounded-2xl border border-baby-blue/40 bg-card/40 p-6">
          <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-xs tracking-widest text-muted-foreground">
            <span>
              {question.category === "short-problems" ? "SHORT PROBLEM" : "GENERAL KNOWLEDGE"} · RATING{" "}
              {result ? result.questionRating : question.rating}
            </span>
            <span>{formatTime(seconds)}</span>
          </div>
          <MathText text={question.text} className="mt-4 text-base" />
          <div className="mt-6 grid gap-2">
            {question.choices.map((c, i) => {
              const isAnswer = result && i === result.answer;
              const isWrongPick = result && i === picked && !result.correct;
              return (
                <button
                  key={i}
                  disabled={picked !== null}
                  onClick={() => answer(i)}
                  className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                    isAnswer
                      ? "border-primary bg-primary/15"
                      : isWrongPick
                        ? "border-destructive bg-destructive/15"
                        : "border-border hover:border-baby-blue/70"
                  }`}
                >
                  <MathText text={c} />
                </button>
              );
            })}
          </div>
          {result ? (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm">
                {result.correct ? "Correct!" : "Not quite."} You {fmt(result.userDelta)} · question{" "}
                {fmt(result.questionDelta)}
              </p>
              <button
                onClick={() => load(mode)}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                Next question
              </button>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

function fmt(n: number) {
  return n > 0 ? `+${n}` : `${n}`;
}

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}
