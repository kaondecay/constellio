CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

REVOKE ALL ON public.quiz_sessions FROM anon, authenticated;
GRANT SELECT (user_id, mode, question_id, category, round, served_at)
  ON public.quiz_sessions TO authenticated;
DROP POLICY IF EXISTS "own sessions" ON public.quiz_sessions;
CREATE POLICY "own sessions" ON public.quiz_sessions
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE FUNCTION public.quiz_deal_question(
  p_mode text, p_question text, p_category text, p_round integer,
  p_answer integer, p_choice_count integer, p_initial_rating integer,
  p_issued_at bigint, p_signature text
) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user uuid := auth.uid();
  v_now_ms bigint := floor(extract(epoch FROM clock_timestamp()) * 1000)::bigint;
  v_secret text;
  v_session public.quiz_sessions%ROWTYPE;
  v_user_rating integer;
  v_question_rating integer;
BEGIN
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;
  IF p_mode IS NULL OR p_mode NOT IN ('all', 'general-knowledge', 'short-problems')
     OR p_category IS NULL OR p_category NOT IN ('general-knowledge', 'short-problems')
     OR (p_mode <> 'all' AND p_mode <> p_category)
     OR p_question IS NULL OR p_question = '' OR length(p_question) > 300
     OR strpos(p_question, '|') > 0
     OR p_round IS NULL OR p_round < 1
     OR p_choice_count IS NULL OR p_choice_count < 2
     OR p_answer IS NULL OR p_answer < 0 OR p_answer >= p_choice_count
     OR p_initial_rating IS NULL OR p_initial_rating < 0 OR p_initial_rating > 5000
     OR p_issued_at IS NULL OR p_signature IS NULL THEN
    RAISE EXCEPTION 'Invalid deal' USING ERRCODE = '22023';
  END IF;
  IF abs(v_now_ms - p_issued_at) > 60000 THEN
    RAISE EXCEPTION 'Deal expired' USING ERRCODE = '22023';
  END IF;

  SELECT decrypted_secret INTO v_secret FROM vault.decrypted_secrets
    WHERE name = 'quiz_signing_secret' LIMIT 1;
  IF v_secret IS NULL OR v_secret = '' THEN
    RAISE EXCEPTION 'quiz_signing_secret is missing from Vault' USING ERRCODE = '55000';
  END IF;
  IF lower(p_signature) IS DISTINCT FROM encode(extensions.hmac(
       concat_ws('|', 'quiz_deal_question:v1', v_user::text, p_mode, p_question, p_category,
         p_round::text, p_answer::text, p_choice_count::text, p_initial_rating::text,
         p_issued_at::text),
       v_secret, 'sha256'), 'hex') THEN
    RAISE EXCEPTION 'Invalid deal signature' USING ERRCODE = '42501';
  END IF;

  INSERT INTO public.profiles (id) VALUES (v_user) ON CONFLICT DO NOTHING;
  SELECT rating INTO STRICT v_user_rating FROM public.profiles
    WHERE id = v_user FOR UPDATE;

  INSERT INTO public.quiz_sessions AS s
    (user_id, mode, question_id, category, round, served_at,
     answer_choice, choice_count, initial_rating)
  VALUES (v_user, p_mode, p_question, p_category, p_round, clock_timestamp(),
     p_answer, p_choice_count, p_initial_rating)
  ON CONFLICT (user_id, mode) DO UPDATE SET
    question_id = EXCLUDED.question_id,
    category = EXCLUDED.category,
    round = CASE WHEN s.question_id = EXCLUDED.question_id THEN s.round ELSE EXCLUDED.round END,
    served_at = CASE WHEN s.question_id = EXCLUDED.question_id
                THEN s.served_at ELSE EXCLUDED.served_at END,
    answer_choice = EXCLUDED.answer_choice,
    choice_count = EXCLUDED.choice_count,
    initial_rating = EXCLUDED.initial_rating
  RETURNING * INTO v_session;

  INSERT INTO public.quiz_question_ratings (question_id, category, rating)
    VALUES (p_question, p_category, p_initial_rating)
    ON CONFLICT DO NOTHING;
  SELECT rating INTO STRICT v_question_rating FROM public.quiz_question_ratings
    WHERE question_id = p_question;

  RETURN jsonb_build_object(
    'round', v_session.round,
    'elapsed', round(GREATEST(0, extract(epoch FROM clock_timestamp() - v_session.served_at)), 1),
    'questionRating', v_question_rating,
    'userRating', v_user_rating);
END;
$$;
REVOKE ALL ON FUNCTION public.quiz_deal_question(text, text, text, integer, integer, integer, integer, bigint, text)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.quiz_deal_question(text, text, text, integer, integer, integer, integer, bigint, text)
  TO authenticated;
