import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { ratingChanges, START_RATING, type QuizCategory } from "./quizRating";

export type QuizMode = QuizCategory | "all";

async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

async function userRating(db: Awaited<ReturnType<typeof admin>>, userId: string) {
  const { data } = await db.from("profiles").select("rating").eq("id", userId).maybeSingle();
  if (data) return data.rating;
  await db.from("profiles").insert({ id: userId });
  return START_RATING;
}

export const getNextQuestion = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { mode: QuizMode }) => {
    if (!["all", "general-knowledge", "short-problems"].includes(input.mode)) throw new Error("Bad mode");
    return input;
  })
  .handler(async ({ data, context }) => {
    const { QUIZ_QUESTIONS } = await import("./quizContent.server");
    const db = await admin();
    const userId = context.userId;
    const cats: QuizCategory[] =
      data.mode === "all" ? ["general-knowledge", "short-problems"] : [data.mode];
    const pool = QUIZ_QUESTIONS.filter((q) => cats.includes(q.category));
    const rating = await userRating(db, userId);
    if (pool.length === 0) return { question: null, userRating: rating };

    // Keep an unanswered question so reloading can't skip it or reset its timer.
    const { data: session } = await db
      .from("quiz_sessions")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();
    let chosen = session ? pool.find((q) => q.id === session.question_id) : undefined;
    let round = session?.round ?? 1;
    let servedAt = session?.served_at ?? new Date().toISOString();

    if (!chosen) {
      type Cand = { q: (typeof pool)[number]; round: number };
      const fresh: Cand[] = [];
      const restart: Cand[] = [];
      for (const cat of cats) {
        const catQs = pool.filter((q) => q.category === cat);
        if (!catQs.length) continue;
        const { data: last } = await db
          .from("quiz_attempts")
          .select("round")
          .eq("user_id", userId)
          .eq("category", cat)
          .order("round", { ascending: false })
          .limit(1);
        const r = last?.[0]?.round ?? 1;
        const { data: seenRows } = await db
          .from("quiz_attempts")
          .select("question_id")
          .eq("user_id", userId)
          .eq("category", cat)
          .eq("round", r);
        const seen = new Set((seenRows ?? []).map((s) => s.question_id));
        const unseen = catQs.filter((q) => !seen.has(q.id));
        // A category starts a new round only once every question in it was answered.
        if (unseen.length) unseen.forEach((q) => fresh.push({ q, round: r }));
        else catQs.forEach((q) => restart.push({ q, round: r + 1 }));
      }
      const candidates = fresh.length ? fresh : restart;
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      chosen = pick.q;
      round = pick.round;
      servedAt = new Date().toISOString();
      await db.from("quiz_sessions").upsert({
        user_id: userId,
        question_id: chosen.id,
        category: chosen.category,
        round,
        served_at: servedAt,
      });
    }

    await db
      .from("quiz_question_ratings")
      .upsert(
        { question_id: chosen.id, category: chosen.category, rating: chosen.initialRating },
        { onConflict: "question_id", ignoreDuplicates: true },
      );
    const { data: qr } = await db
      .from("quiz_question_ratings")
      .select("rating")
      .eq("question_id", chosen.id)
      .single();

    return {
      userRating: rating,
      question: {
        id: chosen.id,
        category: chosen.category,
        text: chosen.text,
        choices: chosen.choices,
        rating: qr?.rating ?? chosen.initialRating,
        elapsed: Math.max(0, (Date.now() - new Date(servedAt).getTime()) / 1000),
      },
    };
  });

export const submitAnswer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { questionId: string; choice: number }) => {
    if (typeof input.questionId !== "string" || !Number.isInteger(input.choice)) throw new Error("Bad input");
    return input;
  })
  .handler(async ({ data, context }) => {
    const { QUIZ_QUESTIONS } = await import("./quizContent.server");
    const db = await admin();
    const userId = context.userId;
    const { data: session } = await db
      .from("quiz_sessions")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();
    if (!session || session.question_id !== data.questionId) throw new Error("This question is no longer active.");
    const q = QUIZ_QUESTIONS.find((x) => x.id === data.questionId);
    if (!q) throw new Error("Question not found.");

    const seconds = (Date.now() - new Date(session.served_at).getTime()) / 1000;
    const uRating = await userRating(db, userId);
    const { data: qr } = await db
      .from("quiz_question_ratings")
      .select("rating")
      .eq("question_id", q.id)
      .single();
    const qRating = qr?.rating ?? q.initialRating;
    const correct = data.choice === q.answer;
    const { userDelta, questionDelta } = ratingChanges({
      userRating: uRating,
      questionRating: qRating,
      correct,
      category: q.category,
      seconds,
    });

    const { error } = await db.rpc("quiz_record", {
      p_user: userId,
      p_question: q.id,
      p_category: q.category,
      p_round: session.round,
      p_correct: correct,
      p_seconds: Math.round(seconds * 10) / 10,
      p_user_delta: userDelta,
      p_question_delta: questionDelta,
    });
    if (error) {
      console.error(error);
      throw new Error("Could not save your answer.");
    }

    return {
      correct,
      answer: q.answer,
      seconds,
      userDelta,
      questionDelta,
      userRating: Math.min(5000, Math.max(0, uRating + userDelta)),
      questionRating: Math.min(5000, Math.max(0, qRating + questionDelta)),
    };
  });
