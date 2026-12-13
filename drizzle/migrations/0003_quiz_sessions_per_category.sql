-- Rated quiz: one open question per category instead of one per player.
-- A session's `mode` is the category it was dealt in: 'all' (Both),
-- 'general-knowledge' or 'short-problems'. A question is open in at most one
-- mode per player, so answering it unlocks only that category.

ALTER TABLE public.quiz_sessions ADD COLUMN mode text;
-- An open question from before this change belongs to its own category.
UPDATE public.quiz_sessions SET mode = category WHERE mode IS NULL;
ALTER TABLE public.quiz_sessions ALTER COLUMN mode SET NOT NULL;
ALTER TABLE public.quiz_sessions
  ADD CONSTRAINT quiz_sessions_mode_check
  CHECK (mode IN ('all', 'general-knowledge', 'short-problems'));
ALTER TABLE public.quiz_sessions
  ADD CONSTRAINT quiz_sessions_mode_category_check
  CHECK (mode = 'all' OR mode = category);

ALTER TABLE public.quiz_sessions DROP CONSTRAINT quiz_sessions_pkey;
ALTER TABLE public.quiz_sessions ADD PRIMARY KEY (user_id, mode);
ALTER TABLE public.quiz_sessions
  ADD CONSTRAINT quiz_sessions_user_question_key UNIQUE (user_id, question_id);

-- The latest attempt is read before every deal (never deal it straight again).
CREATE INDEX IF NOT EXISTS quiz_attempts_user_created_idx
  ON public.quiz_attempts (user_id, created_at DESC);

-- Same signature as before. Answering removes only the answered question's
-- session (its category's lock); the attempt takes its category and round
-- from that session, so a caller can't record it under another one.
CREATE OR REPLACE FUNCTION public.quiz_record(
  p_user uuid, p_question text, p_category text, p_round integer,
  p_correct boolean, p_seconds numeric, p_user_delta integer, p_question_delta integer
) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_category text;
  v_round integer;
BEGIN
  DELETE FROM quiz_sessions
   WHERE user_id = p_user AND question_id = p_question
  RETURNING category, round INTO v_category, v_round;
  IF NOT FOUND THEN RAISE EXCEPTION 'no active question'; END IF;
  INSERT INTO profiles (id) VALUES (p_user) ON CONFLICT DO NOTHING;
  UPDATE profiles SET rating = LEAST(5000, GREATEST(0, rating + p_user_delta)) WHERE id = p_user;
  UPDATE quiz_question_ratings SET rating = LEAST(5000, GREATEST(0, rating + p_question_delta)) WHERE question_id = p_question;
  INSERT INTO quiz_attempts (user_id, question_id, category, round, correct, seconds, user_delta, question_delta)
  VALUES (p_user, p_question, v_category, v_round, p_correct, p_seconds, p_user_delta, p_question_delta);
END $$;
REVOKE ALL ON FUNCTION public.quiz_record FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quiz_record TO service_role;
