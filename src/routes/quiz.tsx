import { createFileRoute, Link, useCanGoBack, useNavigate, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { ArrowRight, Check, ChevronLeft, Info, X } from "lucide-react";

import { PageShell } from "@/components/PageShell";
import { SignedInAs } from "@/components/SignedInAs";
import { Starfield } from "@/components/Starfield";
import { PracticeTest } from "@/components/quiz/PracticeTest";
import {
  btnGhost,
  btnPrimary,
  chip,
  focusRing,
  mono,
  monoLabel,
  RIGHT,
  textBtn,
  WRONG,
  type ChoiceState,
} from "@/components/quiz/styles";
import { AnswerRow, LanguageTag, OrbitMark, Readout, WithCode } from "@/components/quiz/ui";
import { MathText } from "@/components/problems/MathText";
import { useQuizTimeLimit } from "@/hooks/use-quiz-time-limit";
import { supabase } from "@/integrations/supabase/client";
import {
  clearReturnTo,
  peekReturnTo,
  rememberReturnTo,
  sanitizeReturnTo,
} from "@/lib/authRedirect";
import { useI18n, type TKey } from "@/lib/i18n";
import { forfeitQuestion, getNextQuestion, submitAnswer } from "@/lib/quiz.functions";
import {
  clearLock,
  endSession,
  getOrCreateSalt,
  loadRatedState,
  lockProblem,
  RATED_MODES,
  recordAnswer,
  saveRatedState,
  selectMode,
  startSession,
  type RatedMode,
  type RatedState,
} from "@/lib/ratedQuizStorage";
import { QUIZ_LANGS, quizLang, shownVersion, type QuizLang } from "@/lib/quizPractice";
import { timeLimitReached } from "@/lib/quizTimeLimit";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl("/quiz") }],
    meta: [
      { property: "og:url", content: canonicalUrl("/quiz") },
      { title: "Quizzes · Constellio" },
      {
        name: "description",
        content:
          "Astronomy quiz: timed practice tests from OJAA, ONAA and USAAAO papers, and a rated quiz where your rating rises with harder questions and faster answers.",
      },
      { property: "og:title", content: "Quizzes · Constellio" },
      {
        property: "og:description",
        content: "A rated astronomy quiz with general knowledge and short problems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  /**
   * `?tab=rated` (or `practice`) opens the quiz on that tab. `?returnTo=/path`
   * (an in-site path) is where to go once signed in: the page whose link led
   * here (see src/lib/authRedirect.ts). `?mode=up` opens the sign-in form on
   * "Create an account" (the home page's account CTA); `?mode=in` opens it on
   * "Sign in" (the default).
   */
  validateSearch: (
    search: Record<string, unknown>,
  ): { tab?: Tab; returnTo?: string; mode?: "up" | "in" } => {
    // `next` is the old name, still in confirmation and reset emails already sent.
    const returnTo = sanitizeReturnTo(search.returnTo ?? search.next);
    return {
      ...(search.tab === "rated" || search.tab === "practice" ? { tab: search.tab } : {}),
      // Always set: the router lays this over the raw params, so leaving the
      // key out would let a rejected value through.
      returnTo: returnTo ?? undefined,
      ...(search.mode === "up" || search.mode === "in" ? { mode: search.mode } : {}),
    };
  },
  component: QuizPage,
});

type Question = {
  id: string;
  category: string;
  lang: "en" | "ro";
  text: string;
  choices: string[];
  alt?: { text: string; choices: string[] };
  rating: number;
  elapsed: number;
};
type Result = Awaited<ReturnType<typeof submitAnswer>>;

/** The rated quiz's two categories; there is no mixed option. */
const MODE_LABELS: Record<RatedMode, TKey> = {
  "general-knowledge": "rated.mode.gk",
  "short-problems": "rated.mode.sp",
};

function QuizPage() {
  const { t } = useI18n();
  const returnTo = sanitizeReturnTo(Route.useSearch().returnTo);
  const router = useRouter();
  // Google comes back to a bare /quiz: the page to return to waits in storage.
  const [stored] = useState(peekReturnTo);
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [recovering, setRecovering] = useState(false);

  // Signed in with somewhere to return to: go back there. `replace`, so Back
  // doesn't land on the sign-in form.
  const target = returnTo ?? stored;
  const leaving = Boolean(ready && user && target && !recovering);
  useEffect(() => {
    if (leaving && target) void router.navigate({ href: target, replace: true });
  }, [leaving, target, router]);

  // The stored path is for one arrival only: once auth is known it has been
  // used, or Google sign-in failed.
  useEffect(() => {
    if (ready) clearReturnTo();
  }, [ready]);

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

  // Until auth is known, hold the space so nothing jumps between layouts.
  if (!ready) return <main className="min-h-[calc(100vh-4rem)] bg-background" />;
  if (recovering && user) return <SetPassword onDone={() => setRecovering(false)} />;
  if (leaving) return <main className="min-h-[calc(100vh-4rem)] bg-background" />;
  if (!user) return <SignIn returnTo={target ?? undefined} />;

  return (
    <PageShell eyebrow={t("quiz.eyebrow")} title={t("quiz.title")} intro={t("quiz.intro")}>
      <Quiz email={user.email ?? ""} userId={user.id} />
    </PageShell>
  );
}

/**
 * Sign-in screens in the observatory voice: mono labels over underline-only
 * fields (a line in an observing log), a Starlight Gold pill for the one
 * action, and a hairline ghost pill for Google.
 */
const authLabel = `mb-1 block ${monoLabel}`;
// Transparent in every state (focus, typed, autofilled: see src/styles.css);
// only the bottom line lights up, Polar Blue on focus.
const authInput =
  "h-12 w-full appearance-none rounded-none border-0 border-b border-white/[0.12] bg-transparent px-0 text-[15px] text-foreground caret-baby-blue outline-none transition-[border-color,color] duration-200 placeholder:text-muted-foreground/50 hover:border-white/[0.22] focus:border-baby-blue/70 focus:bg-transparent focus:ring-0 focus:outline-none";
const authPrimary = `group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#ffc547]/50 bg-[#ffc547]/10 text-sm font-semibold text-[#ffc547] shadow-[0_0_24px_rgba(255,197,71,0.12)] transition duration-200 hover:border-[#ffc547]/80 hover:bg-[#ffc547]/[0.18] ${focusRing} disabled:pointer-events-none disabled:opacity-50`;
const authSecondary = `inline-flex h-12 w-full items-center justify-center gap-3 rounded-full border border-white/[0.1] bg-white/[0.03] text-sm font-medium text-foreground/90 transition duration-200 hover:border-white/25 hover:text-foreground ${focusRing}`;
const authLink = `rounded-sm font-semibold text-foreground underline-offset-4 transition hover:text-baby-blue hover:underline ${focusRing}`;

const AUTH_FEATURES: { mark: string; key: TKey }[] = [
  { mark: "I", key: "auth.feat.practice" },
  { mark: "II", key: "auth.feat.rated" },
  { mark: "III", key: "auth.feat.progress" },
];

/**
 * Sign-in screens: a split view. The form sits on the left under a back
 * button; the right half (from lg) is a window onto the sky with what an
 * account is for.
 */
function AuthLayout({
  title,
  lead,
  onBack,
  children,
}: {
  title: string;
  lead: string;
  /** Defaults to the previous page (or home). */
  onBack?: () => void;
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const canGoBack = useCanGoBack();
  const back =
    onBack ?? (() => (canGoBack ? router.history.back() : void router.navigate({ to: "/" })));

  return (
    <main className="relative grid min-h-[calc(100vh-4rem)] bg-background lg:grid-cols-2">
      {/* A plain night surface: the aside on the right is the one starfield. */}
      <section className="relative flex flex-col bg-background px-5 pt-5 pb-12 md:px-8">
        <button
          type="button"
          onClick={back}
          aria-label={t("auth.back")}
          title={t("auth.back")}
          className={`relative inline-flex size-11 items-center justify-center self-start rounded-full border border-white/[0.1] bg-white/[0.03] text-muted-foreground transition hover:border-white/25 hover:text-foreground ${focusRing}`}
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>

        <div className="relative flex flex-1 items-center justify-center pt-10 lg:pt-0">
          <div className="w-full max-w-[26rem]">
            <p className="eyebrow text-primary/80">{t("quiz.title")}</p>
            <h1 className="mt-4 text-[2.4rem] leading-[1.1] font-semibold tracking-[-0.035em] text-foreground md:text-[2.75rem]">
              {title}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{lead}</p>
            {/* The aside that says what the quiz is only shows from lg up;
                phones get its explanation here, under the lead. */}
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:hidden">
              {t("auth.aside.body")}
            </p>
            <div className="mt-9">{children}</div>
          </div>
        </div>
      </section>

      <aside className="relative hidden items-center overflow-hidden border-l border-white/[0.06] lg:flex">
        <Starfield />
        {/* A faint setting circle behind the text, like a reticle on the sky */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute -right-24 top-1/2 size-[34rem] -translate-y-1/2 opacity-60"
        >
          <circle cx={200} cy={200} r={190} fill="none" stroke="white" strokeOpacity={0.06} />
          <circle cx={200} cy={200} r={130} fill="none" stroke="white" strokeOpacity={0.05} strokeDasharray="2 6" />
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i / 36) * 2 * Math.PI;
            const r1 = i % 3 === 0 ? 178 : 184;
            return (
              <line
                key={i}
                x1={200 + Math.cos(a) * r1}
                y1={200 + Math.sin(a) * r1}
                x2={200 + Math.cos(a) * 190}
                y2={200 + Math.sin(a) * 190}
                stroke="white"
                strokeOpacity={0.12}
              />
            );
          })}
          <circle cx={200 + Math.cos(-0.7) * 130} cy={200 + Math.sin(-0.7) * 130} r={2.5} fill="oklch(0.86 0.07 227)" />
        </svg>
        <div className="relative mx-auto w-full max-w-md px-10">
          <p className="eyebrow text-primary/80">{t("quiz.title")}</p>
          <p className="mt-5 font-[family-name:var(--font-display)] text-[2.6rem] leading-[1.15] font-medium tracking-[-0.03em] text-foreground">
            {t("auth.aside.title")}
          </p>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            {t("auth.aside.body")}
          </p>
          <ul className="mt-10 border-t border-white/[0.08]">
            {AUTH_FEATURES.map((f) => (
              <li
                key={f.key}
                className="flex items-baseline gap-4 border-b border-white/[0.06] py-3.5 text-sm text-foreground/85"
              >
                <span className={`w-6 shrink-0 ${mono} text-[10.5px] tracking-[0.2em] text-primary/70`}>
                  {f.mark}
                </span>
                {t(f.key)}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </main>
  );
}

/** The Google "G", in one colour like the rest of the form. */
function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] fill-current">
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
    </svg>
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
      <form onSubmit={submit} className="space-y-5">
        <label className="block">
          <span className={authLabel}>{t("auth.newPassword")}</span>
          <input
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={authInput}
          />
        </label>
        <button disabled={busy} className={`${authPrimary} mt-2`}>
          {t("auth.save")}
        </button>
        {msg ? (
          <p role="alert" className={`border-l-2 border-[#fca5a5]/60 pl-3 text-sm ${WRONG}`}>
            {msg}
          </p>
        ) : null}
      </form>
    </AuthLayout>
  );
}

/** Google goes through Lovable's `/~oauth` broker, which only exists on Lovable-hosted domains. */
/** Messages are stored as keys (or raw server text) so they follow the language toggle. */
type Message = { key: TKey } | { text: string };

function SignIn({ returnTo }: { returnTo: string | undefined }) {
  const { t } = useI18n();
  const { mode: initialMode } = Route.useSearch();
  const [mode, setMode] = useState<"in" | "up" | "reset">(initialMode === "up" ? "up" : "in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<Message | null>(null);
  const [busy, setBusy] = useState(false);
  // Email links come back to /quiz, which then forwards to `returnTo`.
  const returnPath = returnTo ? `/quiz?returnTo=${encodeURIComponent(returnTo)}` : "/quiz";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const redirectTo = `${window.location.origin}${returnPath}`;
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
    // Redirects to Google; the return URL must be in Supabase Auth's redirect
    // allow list, so it carries no query: `returnTo` waits in sessionStorage.
    rememberReturnTo(returnTo);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/quiz` },
    });
    if (error) {
      clearReturnTo();
      setMsg({ text: error.message });
    }
  }

  const title =
    mode === "in" ? t("auth.welcome") : mode === "up" ? t("auth.title.up") : t("auth.title.reset");
  const lead =
    mode === "in" ? t("auth.lead.in") : mode === "up" ? t("auth.lead.up") : t("auth.resetLead");
  const switchTo = (next: "in" | "up" | "reset") => {
    setMode(next);
    setMsg(null);
  };

  return (
    <AuthLayout
      title={title}
      lead={lead}
      // From sign-up or reset, the back button returns to sign-in first.
      onBack={mode === "in" ? undefined : () => switchTo("in")}
    >
      {mode !== "reset" ? (
        <>
          <button type="button" onClick={google} className={authSecondary}>
            <GoogleMark />
            {t("auth.google")}
          </button>
          <div className="my-7 flex items-center gap-4" aria-hidden="true">
            <span className="h-px flex-1 bg-white/[0.08]" />
            <span className={`${mono} text-[10.5px] tracking-[0.22em] text-muted-foreground/70 uppercase`}>
              {t("auth.or")}
            </span>
            <span className="h-px flex-1 bg-white/[0.08]" />
          </div>
        </>
      ) : null}

      <form onSubmit={submit} className="space-y-5">
        <label className="block">
          <span className={authLabel}>{t("auth.email")}</span>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={authInput}
          />
        </label>
        {mode !== "reset" ? (
          <div>
            <div className="mb-1 flex items-baseline justify-between gap-4">
              <label htmlFor="auth-password" className={monoLabel}>
                {t("auth.password")}
              </label>
              {mode === "in" ? (
                <button
                  type="button"
                  onClick={() => switchTo("reset")}
                  className={`inline-flex min-h-11 items-center rounded-sm text-[13px] text-muted-foreground/80 underline-offset-4 transition hover:text-foreground hover:underline lg:min-h-0 ${focusRing}`}
                >
                  {t("auth.forgot")}
                </button>
              ) : null}
            </div>
            <input
              id="auth-password"
              type="password"
              required
              minLength={6}
              autoComplete={mode === "in" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={authInput}
            />
          </div>
        ) : null}
        <button disabled={busy} className={`${authPrimary} mt-2`}>
          {mode === "in"
            ? t("auth.signIn")
            : mode === "up"
              ? t("auth.signUp")
              : t("auth.sendReset")}
          <ArrowRight
            size={15}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </button>
        {mode !== "reset" ? (
          // Pulls back part of the form's space-y so the notice sits with the button.
          <p className="-mt-2! text-center text-xs leading-relaxed text-balance">
            <Link
              to="/privacy"
              className={`inline-block rounded-sm py-1 text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline hover:decoration-white/30 focus-visible:text-foreground ${focusRing}`}
            >
              {t(mode === "up" ? "auth.privacyNotice" : "auth.privacyNoticeContinue")}
            </Link>
          </p>
        ) : null}
      </form>

      {msg ? (
        <p
          role="status"
          className="mt-6 border-l-2 border-baby-blue/50 py-1 pl-3.5 text-[13px] leading-relaxed text-foreground/80"
        >
          {"key" in msg ? t(msg.key) : msg.text}
        </p>
      ) : null}

      <p className="mt-8 border-t border-white/[0.06] pt-6 text-sm text-muted-foreground">
        {mode === "in" ? t("auth.noAccount") : t("auth.hasAccount")}{" "}
        <button
          type="button"
          onClick={() => switchTo(mode === "in" ? "up" : "in")}
          className={authLink}
        >
          {mode === "in" ? t("auth.link.up") : t("auth.link.in")}
        </button>
      </p>
    </AuthLayout>
  );
}

type Tab = "practice" | "rated";
const TABS: { id: Tab; label: TKey; desc: TKey; mark: string }[] = [
  { id: "practice", label: "quiz.tab.practice", desc: "quiz.tab.practice.desc", mark: "I" },
  { id: "rated", label: "quiz.tab.rated", desc: "quiz.tab.rated.desc", mark: "II" },
];

function Quiz({ email, userId }: { email: string; userId: string }) {
  const { t } = useI18n();
  const tab: Tab = Route.useSearch().tab ?? "practice";
  const navigate = useNavigate({ from: "/quiz" });
  const setTab = (next: Tab) =>
    navigate({ search: (prev) => ({ ...prev, tab: next }), replace: true, resetScroll: false });
  return (
    <div className="space-y-10">
      {/* Account: a quiet readout above the switch */}
      <SignedInAs email={email} className="-mt-2" />

      {/* Mode switch: two instruments side by side; a Polar Blue rule slides
          under the active one. */}
      <div
        role="tablist"
        aria-label={t("quiz.title")}
        className="relative grid grid-cols-2 border-b border-white/[0.08]"
        // Arrow keys move between tabs (roving tabindex), as in WAI-ARIA tabs.
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          const i = TABS.findIndex((x) => x.id === tab);
          const step = e.key === "ArrowRight" ? 1 : TABS.length - 1;
          const nextTab = TABS[(i + step) % TABS.length].id;
          setTab(nextTab);
          document.getElementById(`quiz-tab-${nextTab}`)?.focus();
        }}
      >
        {TABS.map((item) => {
          const on = tab === item.id;
          return (
            <button
              key={item.id}
              id={`quiz-tab-${item.id}`}
              role="tab"
              aria-selected={on}
              aria-controls={`quiz-panel-${item.id}`}
              aria-describedby={`quiz-tab-${item.id}-desc`}
              tabIndex={on ? 0 : -1}
              onClick={() => setTab(item.id)}
              className={`group relative flex min-h-11 flex-col items-start gap-2 rounded-t-lg px-1 pt-2 pb-5 text-left transition-colors duration-300 sm:pr-8 ${focusRing} ${
                on ? "" : "hover:bg-white/[0.015]"
              }`}
            >
              <span className="flex items-baseline gap-3">
                <span
                  className={`${mono} text-[10.5px] tracking-[0.2em] transition-colors ${
                    on ? "text-primary/85" : "text-muted-foreground/50"
                  }`}
                >
                  {item.mark}
                </span>
                <span
                  className={`font-[family-name:var(--font-display)] text-lg font-medium tracking-[-0.02em] transition-colors sm:text-xl ${
                    on ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                  }`}
                >
                  {t(item.label)}
                </span>
              </span>
              <span
                id={`quiz-tab-${item.id}-desc`}
                className={`hidden max-w-xs text-[13px] leading-relaxed transition-colors sm:block ${
                  on ? "text-muted-foreground" : "text-muted-foreground/60"
                }`}
              >
                {t(item.desc)}
              </span>
            </button>
          );
        })}
        <span
          aria-hidden="true"
          className="absolute -bottom-px left-0 h-0.5 w-1/2 rounded-full bg-baby-blue shadow-[0_0_10px_var(--baby-blue-glow)] transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: tab === "rated" ? "translateX(100%)" : "none" }}
        />
      </div>

      {/* Kept mounted so switching tabs doesn't lose a test in progress. */}
      <div
        id="quiz-panel-practice"
        role="tabpanel"
        aria-labelledby="quiz-tab-practice"
        hidden={tab !== "practice"}
      >
        <PracticeTest />
      </div>
      <div
        id="quiz-panel-rated"
        role="tabpanel"
        aria-labelledby="quiz-tab-rated"
        hidden={tab !== "rated"}
      >
        {/* Mounted only when open: loading a rated question starts its timer. */}
        {tab === "rated" ? <RatedQuiz userId={userId} /> : null}
      </div>
    </div>
  );
}

function RatedQuiz({ userId }: { userId: string }) {
  const { t, lang: uiLang } = useI18n();
  const next = useServerFn(getNextQuestion);
  const submit = useServerFn(submitAnswer);
  const forfeit = useServerFn(forfeitQuestion);
  // Rendered only on the client (after sign-in), so localStorage is there.
  const [saved] = useState(() => loadRatedState(window.localStorage, userId));
  const [salt] = useState(() => getOrCreateSalt(window.localStorage));
  const stateRef = useRef<RatedState>(saved);
  const [mode, setMode] = useState<RatedMode>(saved.mode);
  const [langChoice, setLangChoice] = useState<QuizLang | undefined>(saved.lang);
  // Until the player picks one, new questions follow the interface language.
  const lang: QuizLang = quizLang(langChoice, uiLang);
  // A ref, so that changing language never reloads (or re-deals) by itself.
  const langRef = useRef(lang);
  langRef.current = lang;
  const [rating, setRating] = useState<number | null>(saved.rating);
  const [question, setQuestion] = useState<Question | null | undefined>(undefined);
  const [result, setResult] = useState<Result | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [started, setStarted] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [error, setError] = useState<string | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [local, setLocal] = useState(false);
  /** The last deal found no question. */
  const [empty, setEmpty] = useState(false);
  const lastDealRef = useRef(false);
  /** Bumped by every request: a reply to an older one is dropped. */
  const requestRef = useRef(0);
  /** The running session's start (also in storage, so it survives reloads and tabs). */
  const [sessionStartedAt, setSessionStartedAt] = useState<number | null>(
    saved.sessionStartedAt ?? null,
  );
  /** The hour is up; the quiz ends as soon as nothing is in flight. */
  const [timeUp, setTimeUp] = useState(false);
  /** The last session ended at the one-hour cap: notice until the next Start. */
  const [timeLimitHit, setTimeLimitHit] = useState(false);
  const [ending, setEnding] = useState(false);
  const endingRef = useRef(false);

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
          data: {
            mode,
            deal,
            salt,
            lang: langRef.current,
            hint: { locks: s.locks, seen: s.seenIds, rating: s.rating },
          },
        });
        if (request !== requestRef.current) return;
        setLocal(r.local);
        setRating(r.userRating);
        setQuestion(r.question);
        if (r.question) {
          // Lock it here before anything else, so a reload shows it again.
          const questionStarted = Date.now() - r.question.elapsed * 1000;
          // A question on screen belongs to a session: a new one starts with
          // it, or (reopened after a reload) with its own timer.
          persist(
            startSession(
              {
                ...lockProblem(stateRef.current, mode, r.question.id, r.resetCategory),
                rating: r.userRating,
              },
              questionStarted,
            ),
          );
          setSessionStartedAt(stateRef.current.sessionStartedAt ?? null);
          setStarted(questionStarted);
        } else {
          // Nothing open there on the server: a lock this browser remembers is stale.
          let s: RatedState = { ...clearLock(stateRef.current, mode), rating: r.userRating };
          // Nothing open in any category either: no session is in progress.
          if (!deal && Object.keys(s.locks).length === 0) s = endSession(s);
          persist(s);
          setSessionStartedAt(s.sessionStartedAt ?? null);
          // A stale session that ran out while away had nothing left to end.
          if (s.sessionStartedAt === undefined) setTimeUp(false);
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

  // Start and Next open the new question right under the nav, not wherever the
  // last one was scrolled to: once as loading begins, again when the question
  // is in. Restoring an open question (page load, category switch) stays put.
  const frameRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (question === null || !lastDealRef.current) return;
    frameRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [question]);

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

  /**
   * End Quiz, and the one-hour cap: an unanswered question on screen counts
   * as a wrong answer (the server grades it), then back to the start screen.
   * Answers already given keep their rating changes.
   */
  async function endQuiz(reason: "manual" | "time-limit") {
    if (endingRef.current) return;
    const open = question && !result ? question : null;
    if (open && picked !== null) return; // an answer is on its way; it ends once that lands
    if (open && reason === "manual" && !window.confirm(t("rated.endConfirm"))) return;
    endingRef.current = true;
    setEnding(true);
    setError(null);
    try {
      if (open) {
        const r = await forfeit({ data: { questionId: open.id } });
        if (r) {
          persist(recordAnswer(fresh(), open.id, false, r.userRating));
          setRating(r.userRating);
        } else {
          // Already answered elsewhere: only this browser's copy of the lock is left.
          persist(clearLock(fresh(), stateRef.current.mode));
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "");
      return; // still on the question: End Quiz tries again
    } finally {
      endingRef.current = false;
      setEnding(false);
    }
    requestRef.current++; // a question still loading is dropped
    persist(endSession(fresh()));
    setSessionStartedAt(null);
    setTimeUp(false);
    setQuestion(null);
    setResult(null);
    setPicked(null);
    setEmpty(false);
    setLoadFailed(false);
    setTimeLimitHit(reason === "time-limit");
  }

  useQuizTimeLimit(sessionStartedAt, () => setTimeUp(true));
  const endRef = useRef(endQuiz);
  endRef.current = endQuiz;
  // Waits for a question that is loading or an answer being sent, so the
  // auto-end never races them; it runs once per session (timeUp resets).
  const inFlight = (question === undefined && !loadFailed) || (picked !== null && !result);
  const sessionRunning = sessionStartedAt !== null;
  useEffect(() => {
    if (timeUp && sessionRunning && !inFlight) void endRef.current("time-limit");
  }, [timeUp, sessionRunning, inFlight]);

  /** Start (or Next): a session past the hour ends instead of dealing. */
  function dealOrEnd(fromStart: boolean) {
    const s = fresh();
    if (s.sessionStartedAt !== undefined && timeLimitReached(s.sessionStartedAt, Date.now())) {
      if (!fromStart) {
        setTimeUp(true);
        return;
      }
      // Left over from a visit that ended without End Quiz: start afresh.
      persist(endSession(s));
      setSessionStartedAt(null);
      setTimeUp(false);
    }
    if (fromStart) setTimeLimitHit(false);
    load(true);
  }

  // Each category keeps its own open question, locked until it is answered:
  // switching shows that category's question (or its start screen), and
  // switching back shows the one left there, timer still running.
  function chooseMode(m: RatedMode) {
    if (m === stateRef.current.mode) return;
    if (picked !== null && !result) return; // an answer is being sent
    setMode(m);
    persist(selectMode(stateRef.current, m));
    load(false);
  }

  // The open question stays; the choice applies from the next one dealt.
  function chooseLang(l: QuizLang) {
    setLangChoice(l);
    setEmpty(false);
    persist({ ...fresh(), lang: l });
  }

  const seconds = result ? result.seconds : Math.max(0, (now - started) / 1000);
  // Translated questions switch language at once; the choices keep their order.
  const shown = question
    ? shownVersion(question, lang)
    : { lang: uiLang, text: "", choices: [] as string[] };

  const deltaTone = (n: number) => (n > 0 ? RIGHT : n < 0 ? WRONG : "text-muted-foreground");

  return (
    <div className="space-y-8">
      {/* Category and language on the left, the rating readout on the right */}
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
        <div className="flex flex-wrap items-end gap-x-8 gap-y-5">
          <div role="group" aria-labelledby="rated-category-label">
            <p id="rated-category-label" className={monoLabel}>
              {t("rated.category")}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {RATED_MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => chooseMode(m)}
                  aria-pressed={mode === m}
                  className={chip(mode === m)}
                >
                  {t(MODE_LABELS[m])}
                </button>
              ))}
            </div>
          </div>
          <div role="group" aria-labelledby="rated-lang-label">
            <p id="rated-lang-label" className={monoLabel}>
              {t("pt.lang")}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {QUIZ_LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => chooseLang(l)}
                  aria-pressed={lang === l}
                  className={chip(lang === l)}
                >
                  <span className={`${mono} text-[12.5px] tracking-wider`}>{l.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <Readout label={t("rated.yourRating")} value={rating ?? "…"} tone="blue" size="lg" />
      </div>

      {local ? (
        <p
          role="status"
          className="flex gap-3 border-l-2 border-baby-blue/40 py-1 pl-3 text-xs leading-relaxed text-muted-foreground"
        >
          <Info size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-baby-blue" />
          <span>
            <WithCode text={t("rated.local")} />
          </span>
        </p>
      ) : null}

      {error !== null ? (
        <p role="alert" className={`border-l-2 border-[#fca5a5]/60 pl-3 text-sm ${WRONG}`}>
          {error || t("quiz.error")}
        </p>
      ) : null}

      {timeLimitHit && question === null ? (
        <p
          role="status"
          className="border-l-2 border-baby-blue/40 py-1 pl-3 text-sm text-muted-foreground"
        >
          {t("quiz.timeLimit")}
        </p>
      ) : null}

      {/* scroll-mt-16: the nav's height. The padding keeps the clock off the nav's
          edge when scrolled there; the negative margin cancels it in the layout. */}
      <div ref={frameRef} className="-mt-4 scroll-mt-16 pt-4">
        {loadFailed ? (
          <button onClick={() => load(lastDealRef.current)} className={btnGhost}>
            {t("rated.tryAgain")}
          </button>
        ) : question === undefined ? (
          // While a dealt question loads, a screenful of height keeps the page
          // from shrinking, which would pull the scroll position back up.
          <p
            className={`${mono} text-[11px] tracking-[0.2em] text-muted-foreground uppercase motion-safe:animate-pulse ${
              lastDealRef.current ? "min-h-[calc(100svh-4rem)]" : ""
            }`}
          >
            {t("rated.loading")}
          </p>
        ) : question === null ? (
          <div className="flex flex-col gap-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex max-w-xl items-start gap-4">
              <OrbitMark className="mt-0.5" />
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                {empty ? t("rated.empty") : t("rated.startLead")}
              </p>
            </div>
            <button onClick={() => dealOrEnd(true)} className={`${btnPrimary} shrink-0 self-start sm:self-auto`}>
              {t("rated.start")}
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </button>
          </div>
        ) : (
          <article
            key={question.id}
            className="animate-in fade-in-0 slide-in-from-top-1 duration-300 ease-out motion-reduce:animate-none"
          >
            {/* Instrument line: category and question rating; the clock on the right */}
            <div className="flex items-end justify-between gap-4 border-b border-white/[0.06] pb-4">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className={monoLabel}>
                  {question.category === "short-problems" ? t("rated.cat.sp") : t("rated.cat.gk")}
                </span>
                <span aria-hidden="true" className="h-3.5 w-px bg-white/[0.12]" />
                <span className={`${mono} text-[11px] tracking-[0.14em] text-muted-foreground uppercase tabular-nums`}>
                  {t("rated.rating", { n: result ? result.questionRating : question.rating })}
                </span>
                <LanguageTag lang={shown.lang} />
              </p>
              <div className="text-right">
                <p className={monoLabel}>{t("rated.time")}</p>
                <p
                  role="timer"
                  aria-live="off"
                  className={`mt-1 ${mono} text-2xl text-baby-blue tabular-nums`}
                >
                  {formatTime(seconds)}
                </p>
              </div>
            </div>
            {!result && shown.lang !== lang ? (
              <p role="status" className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
                {t("rated.langLocked")}
              </p>
            ) : null}
            <MathText
              text={shown.text}
              className="mt-6 text-[16px] leading-[1.8] text-foreground/90 [&_.katex]:text-[1.04em] [&_.katex-display]:my-6 [&_img]:mx-auto [&_img]:my-6 [&_img]:rounded-xl [&_img]:border [&_img]:border-white/[0.08] [&_img]:bg-white/[0.02] [&_img]:p-2"
            />
            <ol className="mt-8 border-t border-white/[0.06]">
              {shown.choices.map((c, i) => {
                const state: ChoiceState =
                  result && i === result.answer
                    ? "answer"
                    : result && i === picked && !result.correct
                      ? "wrong"
                      : picked === i
                        ? "picked"
                        : "idle";
                return (
                  <AnswerRow
                    key={i}
                    index={i}
                    text={c}
                    state={state}
                    interactive
                    pressed={picked === i}
                    disabled={picked !== null}
                    onClick={() => answer(i)}
                  />
                );
              })}
            </ol>
            {result ? (
              <div className="mt-6 flex flex-col gap-5 animate-in fade-in-0 duration-300 motion-reduce:animate-none sm:flex-row sm:items-center sm:justify-between">
                <div role="status" className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span
                    className={`inline-flex items-center gap-2 text-[15px] font-medium ${
                      result.correct ? RIGHT : WRONG
                    }`}
                  >
                    {result.correct ? (
                      <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      <X size={16} strokeWidth={2.5} aria-hidden="true" />
                    )}
                    {result.correct ? t("rated.correct") : t("rated.wrong")}
                  </span>
                  <span className={`flex items-center gap-4 ${mono} text-[12px] tabular-nums`}>
                    <span>
                      <span className="mr-1.5 text-[10.5px] tracking-[0.18em] text-muted-foreground uppercase">
                        {t("rated.you")}
                      </span>
                      <span className={deltaTone(result.userDelta)}>{fmt(result.userDelta)}</span>
                    </span>
                    <span>
                      <span className="mr-1.5 text-[10.5px] tracking-[0.18em] text-muted-foreground uppercase">
                        {t("rated.question")}
                      </span>
                      <span className="text-muted-foreground">{fmt(result.questionDelta)}</span>
                    </span>
                  </span>
                </div>
                <button onClick={() => dealOrEnd(false)} className={`${btnPrimary} self-start sm:self-auto`}>
                  {t("rated.next")}
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </button>
              </div>
            ) : null}
            <div className="mt-8 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={() => void endQuiz("manual")}
                disabled={ending || (picked !== null && !result)}
                className={textBtn}
              >
                {t("quiz.end")}
              </button>
            </div>
          </article>
        )}
      </div>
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
