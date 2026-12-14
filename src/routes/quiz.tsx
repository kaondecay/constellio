import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { ArrowRight, Info } from "lucide-react";

import { PageShell } from "@/components/PageShell";
import { PracticeTest } from "@/components/quiz/PracticeTest";
import {
  btnGhost,
  btnPrimary,
  choiceRow,
  inputLine,
  linkBtn,
  monoLabel,
  textBtn,
  type ChoiceState,
} from "@/components/quiz/styles";
import { CatalogMark, OrbitMark, Readout, Reticle, WithCode } from "@/components/quiz/ui";
import { MathText } from "@/components/problems/MathText";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useI18n, type TKey } from "@/lib/i18n";
import { getNextQuestion, submitAnswer, type QuizMode } from "@/lib/quiz.functions";
import {
  clearLock,
  getOrCreateSalt,
  loadRatedState,
  lockProblem,
  recordAnswer,
  saveRatedState,
  selectMode,
  type RatedState,
} from "@/lib/ratedQuizStorage";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Quiz · Constellio" },
      {
        name: "description",
        content:
          "Astronomy quiz: timed practice tests from OJAA and ONAA papers, and a rated quiz where your rating rises with harder questions and faster answers.",
      },
      { property: "og:title", content: "Quiz · Constellio" },
      {
        property: "og:description",
        content: "A rated astronomy quiz with general knowledge and short problems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  /** `?tab=rated` (or `practice`) opens the quiz on that tab. */
  validateSearch: (search: Record<string, unknown>): { tab?: Tab } =>
    search.tab === "rated" || search.tab === "practice" ? { tab: search.tab } : {},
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

const MODES: { id: QuizMode; label: TKey }[] = [
  { id: "all", label: "rated.mode.all" },
  { id: "general-knowledge", label: "rated.mode.gk" },
  { id: "short-problems", label: "rated.mode.sp" },
];

const LETTERS = ["a", "b", "c", "d", "e", "f"];

function QuizPage() {
  const { t } = useI18n();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [recovering, setRecovering] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      // Arrived from a "Forgot password?" email: ask for the new password first.
      if (event === "PASSWORD_RECOVERY") setRecovering(true);
      if (
        event === "SIGNED_IN" ||
        event === "SIGNED_OUT" ||
        event === "USER_UPDATED" ||
        event === "PASSWORD_RECOVERY"
      )
        setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <PageShell eyebrow={t("quiz.eyebrow")} title={t("quiz.title")} intro={t("quiz.intro")}>
      {!ready ? null : recovering && user ? (
        <SetPassword onDone={() => setRecovering(false)} />
      ) : user ? (
        <Quiz email={user.email ?? ""} userId={user.id} />
      ) : (
        <SignIn />
      )}
    </PageShell>
  );
}

/** Auth screens: a heading column and an open form, divided by hairlines. */
function AuthLayout({
  title,
  lead,
  children,
}: {
  title: string;
  lead: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-x-12 gap-y-8 border-t border-white/[0.08] pt-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="flex items-start gap-3">
        <OrbitMark className="mt-1" />
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">{title}</h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{lead}</p>
        </div>
      </div>
      <Reticle className="px-1 py-1 md:px-6 md:py-4">{children}</Reticle>
    </section>
  );
}

function SetPassword({ onDone }: { onDone: () => void }) {
  const { t } = useI18n();
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) setMsg(error.message);
    else onDone();
  }

  return (
    <AuthLayout title={t("auth.title.set")} lead={t("auth.setLead")}>
      <form onSubmit={submit} className="space-y-6">
        <label className="block">
          <span className={monoLabel}>{t("auth.newPassword")}</span>
          <input
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputLine}
          />
        </label>
        <button disabled={busy} className={`${btnPrimary} w-full`}>
          {t("auth.save")}
        </button>
        {msg ? <p className="text-xs text-red-300/90">{msg}</p> : null}
      </form>
    </AuthLayout>
  );
}

/** Google goes through Lovable's `/~oauth` broker, which only exists on Lovable-hosted domains. */
function isLocalhost() {
  return ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
}

/** Messages are stored as keys (or raw server text) so they follow the language toggle. */
type Message = { key: TKey } | { text: string };

function SignIn() {
  const { t } = useI18n();
  const [mode, setMode] = useState<"in" | "up" | "reset">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<Message | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const redirectTo = `${window.location.origin}/quiz`;
    if (mode === "reset") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
      setBusy(false);
      setMsg(error ? { text: error.message } : { key: "auth.resetSent" });
      return;
    }
    const res =
      mode === "in"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo } });
    setBusy(false);
    if (res.error) {
      setMsg(
        res.error.message === "Invalid login credentials"
          ? { key: "auth.wrong" }
          : { text: res.error.message },
      );
    } else if (mode === "up" && res.data.user && res.data.user.identities?.length === 0) {
      // Supabase answers a sign-up for an existing email with an empty user and sends nothing.
      setMsg({ key: "auth.exists" });
    } else if (mode === "up" && !res.data.session) {
      setMsg({ key: "auth.confirm" });
    }
  }

  async function google() {
    if (isLocalhost()) {
      setMsg({ key: "auth.googleLocal" });
      return;
    }
    const r = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: `${window.location.origin}/quiz`,
    });
    if (r.error) setMsg({ text: String(r.error.message ?? r.error) });
  }

  const title =
    mode === "in" ? t("auth.title.in") : mode === "up" ? t("auth.title.up") : t("auth.title.reset");

  return (
    <AuthLayout title={title} lead={mode === "reset" ? t("auth.resetLead") : t("auth.lead")}>
      <form onSubmit={submit} className="space-y-5">
        <label className="block">
          <span className={monoLabel}>{t("auth.email")}</span>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputLine}
          />
        </label>
        {mode !== "reset" ? (
          <label className="block">
            <span className={monoLabel}>{t("auth.password")}</span>
            <input
              type="password"
              required
              minLength={6}
              autoComplete={mode === "in" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputLine}
            />
          </label>
        ) : null}
        <button disabled={busy} className={`${btnPrimary} mt-2 w-full`}>
          {mode === "in"
            ? t("auth.signIn")
            : mode === "up"
              ? t("auth.signUp")
              : t("auth.sendReset")}
        </button>
      </form>

      {mode !== "reset" ? (
        <>
          <div className="my-5 flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-white/[0.08]" />
            <span className={monoLabel}>{t("auth.or")}</span>
            <span className="h-px flex-1 bg-white/[0.08]" />
          </div>
          <button type="button" onClick={google} className={`${btnGhost} w-full`}>
            {t("auth.google")}
          </button>
        </>
      ) : null}

      <div className="mt-6 flex flex-wrap justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            setMode(mode === "in" ? "up" : "in");
            setMsg(null);
          }}
          className={linkBtn}
        >
          {mode === "in" ? t("auth.toUp") : t("auth.toIn")}
        </button>
        {mode === "in" ? (
          <button
            type="button"
            onClick={() => {
              setMode("reset");
              setMsg(null);
            }}
            className={textBtn}
          >
            {t("auth.forgot")}
          </button>
        ) : null}
      </div>
      {msg ? (
        <p
          role="status"
          className="mt-5 border-l border-baby-blue/40 pl-3 text-xs leading-relaxed text-muted-foreground"
        >
          {"key" in msg ? t(msg.key) : msg.text}
        </p>
      ) : null}
    </AuthLayout>
  );
}

type Tab = "practice" | "rated";
const TABS: { id: Tab; label: TKey; mark: string }[] = [
  { id: "practice", label: "quiz.tab.practice", mark: "I" },
  { id: "rated", label: "quiz.tab.rated", mark: "II" },
];

function Quiz({ email, userId }: { email: string; userId: string }) {
  const { t } = useI18n();
  const tab: Tab = Route.useSearch().tab ?? "practice";
  const navigate = useNavigate({ from: "/quiz" });
  const setTab = (next: Tab) =>
    navigate({ search: (prev) => ({ ...prev, tab: next }), replace: true, resetScroll: false });
  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-white/[0.08]">
        <div role="tablist" className="flex gap-6">
          {TABS.map((item) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`-mb-px flex items-baseline gap-2 border-b py-3 text-sm transition duration-300 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none ${
                tab === item.id
                  ? "border-amber-100/70 text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <span
                className={`font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] ${
                  tab === item.id ? "text-amber-100/80" : "text-muted-foreground/60"
                }`}
              >
                {item.mark}
              </span>
              {t(item.label)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 pb-3">
          <span className="hidden max-w-[14rem] truncate font-[family-name:var(--font-mono)] text-[11px] text-muted-foreground/70 sm:inline">
            {email}
          </span>
          <button onClick={() => supabase.auth.signOut()} className={textBtn} title={email}>
            {t("auth.signOut")}
          </button>
        </div>
      </div>
      {/* Kept mounted so switching tabs doesn't lose a test in progress. */}
      <div hidden={tab !== "practice"}>
        <PracticeTest />
      </div>
      {/* Mounted only when open: loading a rated question starts its timer. */}
      {tab === "rated" ? <RatedQuiz userId={userId} /> : null}
    </div>
  );
}

function RatedQuiz({ userId }: { userId: string }) {
  const { t } = useI18n();
  const next = useServerFn(getNextQuestion);
  const submit = useServerFn(submitAnswer);
  // Rendered only on the client (after sign-in), so localStorage is there.
  const [saved] = useState(() => loadRatedState(window.localStorage, userId));
  const [salt] = useState(() => getOrCreateSalt(window.localStorage));
  const stateRef = useRef<RatedState>(saved);
  const [mode, setMode] = useState<QuizMode>(saved.mode);
  const [rating, setRating] = useState<number | null>(saved.rating);
  const [question, setQuestion] = useState<Question | null | undefined>(undefined);
  const [result, setResult] = useState<Result | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [started, setStarted] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [error, setError] = useState<string | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [local, setLocal] = useState(false);
  /** The last deal found no question in the chosen category. */
  const [empty, setEmpty] = useState(false);
  const lastDealRef = useRef(false);
  /** Bumped by every request: a reply to an older one (an earlier category) is dropped. */
  const requestRef = useRef(0);

  const persist = useCallback(
    (state: RatedState) => {
      stateRef.current = state;
      saveRatedState(window.localStorage, userId, state);
    },
    [userId],
  );

  /**
   * The latest saved state, which another tab may have changed (answering
   * there unlocks the question here too), keeping this tab's category.
   */
  const fresh = useCallback(() => {
    stateRef.current = {
      ...loadRatedState(window.localStorage, userId),
      mode: stateRef.current.mode,
    };
    return stateRef.current;
  }, [userId]);

  // `deal: false` (page opening, category switch) only restores the chosen
  // category's open question; its start screen shows otherwise. Each category
  // has its own lock, so it never shows another category's question.
  const load = useCallback(
    async (deal: boolean) => {
      const request = ++requestRef.current;
      lastDealRef.current = deal;
      setEmpty(false);
      setError(null);
      setLoadFailed(false);
      setResult(null);
      setPicked(null);
      setQuestion(undefined);
      try {
        const s = fresh();
        const mode = s.mode;
        // The server keeps the locks; the hint restores them in local dev after a restart.
        const r = await next({
          data: { mode, deal, salt, hint: { locks: s.locks, seen: s.seenIds, rating: s.rating } },
        });
        if (request !== requestRef.current) return;
        setLocal(r.local);
        setRating(r.userRating);
        setQuestion(r.question);
        if (r.question) {
          // Lock it here before anything else, so a reload shows it again.
          persist({
            ...lockProblem(stateRef.current, mode, r.question.id, r.resetCategory),
            rating: r.userRating,
          });
          setStarted(Date.now() - r.question.elapsed * 1000);
        } else {
          // Nothing open there on the server: a lock this browser remembers is stale.
          persist({ ...clearLock(stateRef.current, mode), rating: r.userRating });
          setEmpty(!r.idle);
        }
      } catch (e) {
        if (request !== requestRef.current) return;
        setLoadFailed(true);
        setError(e instanceof Error ? e.message : "");
      }
    },
    [next, salt, persist, fresh],
  );

  // Opening the tab never deals: it restores an open question or waits for Start.
  useEffect(() => {
    load(false);
  }, [load]);

  useEffect(() => {
    if (!question || result) return;
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [question, result]);

  async function answer(i: number) {
    if (!question || picked !== null) return;
    setPicked(i);
    try {
      const r = await submit({ data: { questionId: question.id, choice: i } });
      // Answered: unlocked and remembered as seen, so it is never dealt next.
      persist(recordAnswer(fresh(), question.id, r.correct, r.userRating));
      setResult(r);
      setRating(r.userRating);
    } catch (e) {
      setPicked(null);
      setError(e instanceof Error ? e.message : "");
    }
  }

  // Each category keeps its own open question, locked until it is answered:
  // switching shows that category's question (or its start screen), and
  // switching back shows the one left there, timer still running.
  function chooseMode(m: QuizMode) {
    if (m === stateRef.current.mode) return;
    if (picked !== null && !result) return; // an answer is being sent
    setMode(m);
    persist(selectMode(stateRef.current, m));
    load(false);
  }

  const seconds = result ? result.seconds : Math.max(0, (now - started) / 1000);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
        <div>
          <p className={monoLabel}>{t("rated.category")}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-1 text-sm">
            {MODES.map((m, i) => (
              <span key={m.id} className="flex items-center">
                {i > 0 ? (
                  <span aria-hidden="true" className="px-2 text-white/15">
                    /
                  </span>
                ) : null}
                <button
                  onClick={() => chooseMode(m.id)}
                  aria-pressed={mode === m.id}
                  className={`rounded-sm underline-offset-[6px] transition focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none ${
                    mode === m.id
                      ? "text-amber-50 underline decoration-amber-100/60"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t(m.label)}
                </button>
              </span>
            ))}
          </div>
        </div>
        <Readout label={t("rated.yourRating")} value={rating ?? "…"} tone="blue" />
      </div>

      {local ? (
        <p role="status" className="flex gap-3 text-xs leading-relaxed text-muted-foreground">
          <Info size={14} className="mt-0.5 shrink-0 text-baby-blue" />
          <span>
            <WithCode text={t("rated.local")} />
          </span>
        </p>
      ) : null}

      {error !== null ? (
        <p className="text-sm text-red-300/90">{error || t("quiz.error")}</p>
      ) : null}

      {loadFailed ? (
        <button onClick={() => load(lastDealRef.current)} className={btnGhost}>
          {t("rated.tryAgain")}
        </button>
      ) : question === undefined ? (
        <p className="text-sm text-muted-foreground">{t("rated.loading")}</p>
      ) : question === null ? (
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            {empty ? t("rated.empty") : t("rated.startLead")}
          </p>
          <button onClick={() => load(true)} className={btnPrimary}>
            {t("rated.start")}
            <ArrowRight size={15} />
          </button>
        </div>
      ) : (
        <Reticle className="px-1 py-2 sm:px-6 sm:py-5">
          <div className="flex items-center justify-between gap-4">
            <span className={monoLabel}>
              {question.category === "short-problems" ? t("rated.cat.sp") : t("rated.mode.gk")} ·{" "}
              {t("rated.rating", { n: result ? result.questionRating : question.rating })}
            </span>
            <span className="font-[family-name:var(--font-mono)] text-sm text-baby-blue tabular-nums">
              {formatTime(seconds)}
            </span>
          </div>
          <MathText text={question.text} className="mt-5 text-base text-foreground/95" />
          <div className="mt-6 border-t border-white/[0.06]">
            {question.choices.map((c, i) => {
              const state: ChoiceState =
                result && i === result.answer
                  ? "answer"
                  : result && i === picked && !result.correct
                    ? "wrong"
                    : picked === i
                      ? "picked"
                      : "idle";
              return (
                <button
                  key={i}
                  disabled={picked !== null}
                  onClick={() => answer(i)}
                  className={choiceRow(state, picked === null)}
                >
                  <CatalogMark active={state === "answer" || state === "picked"}>
                    {LETTERS[i]}
                  </CatalogMark>
                  <MathText text={c} className="min-w-0 flex-1" />
                </button>
              );
            })}
          </div>
          {result ? (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm">
                <span className={result.correct ? "text-amber-100" : "text-red-200"}>
                  {result.correct ? t("rated.correct") : t("rated.wrong")}
                </span>{" "}
                <span className="font-[family-name:var(--font-mono)] text-xs text-muted-foreground">
                  {t("rated.delta", { you: fmt(result.userDelta), q: fmt(result.questionDelta) })}
                </span>
              </p>
              <button onClick={() => load(true)} className={btnPrimary}>
                {t("rated.next")}
                <ArrowRight size={15} />
              </button>
            </div>
          ) : null}
        </Reticle>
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
