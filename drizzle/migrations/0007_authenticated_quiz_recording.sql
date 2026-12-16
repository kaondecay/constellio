ALTER TABLE public.quiz_sessions
  ADD COLUMN answer_choice integer,
  ADD COLUMN choice_count integer,
  ADD COLUMN initial_rating integer;
COMMENT ON COLUMN public.quiz_sessions.answer_choice IS 'Private zero-based correct choice captured by the trusted dealer; never readable or writable by players.';
COMMENT ON COLUMN public.quiz_sessions.choice_count IS 'Private choice count captured by the trusted dealer.';
COMMENT ON COLUMN public.quiz_sessions.initial_rating IS 'Starting rating captured by the trusted dealer; live rating takes precedence.';

CREATE FUNCTION public.quiz_record_answer(p_question text, p_choice integer)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user uuid := auth.uid();
  v_session public.quiz_sessions%ROWTYPE;
  v_user_rating integer;
  v_question_rating integer;
  v_seconds numeric;
  v_expected double precision;
  v_speed double precision;
  v_fast integer;
  v_slow integer;
  v_correct boolean;
  v_user_delta integer;
  v_question_delta integer;
BEGIN
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;
  IF p_question IS NULL OR p_question = '' OR p_choice IS NULL THEN
    RAISE EXCEPTION 'Invalid answer' USING ERRCODE = '22023';
  END IF;

  -- Serialize this player's submissions, including different category locks.
  INSERT INTO public.profiles (id) VALUES (v_user) ON CONFLICT DO NOTHING;
  SELECT rating INTO STRICT v_user_rating FROM public.profiles
    WHERE id = v_user FOR UPDATE;
  SELECT * INTO v_session FROM public.quiz_sessions
    WHERE user_id = v_user AND question_id = p_question FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'No active question' USING ERRCODE = '22023';
  END IF;
  IF v_session.answer_choice IS NULL OR v_session.choice_count IS NULL
     OR v_session.initial_rating IS NULL THEN
    RAISE EXCEPTION 'Question must be refreshed by the trusted dealer' USING ERRCODE = '22023';
  END IF;
  IF v_session.category NOT IN ('general-knowledge', 'short-problems')
     OR v_session.choice_count < 2
     OR v_session.answer_choice < 0 OR v_session.answer_choice >= v_session.choice_count
     OR v_session.initial_rating < 0 OR v_session.initial_rating > 5000
     OR p_choice < 0 OR p_choice >= v_session.choice_count THEN
    RAISE EXCEPTION 'Invalid answer or session' USING ERRCODE = '22023';
  END IF;
  IF v_session.served_at > clock_timestamp() THEN
    RAISE EXCEPTION 'Invalid session timer' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.quiz_question_ratings (question_id, category, rating)
    VALUES (p_question, v_session.category, v_session.initial_rating)
    ON CONFLICT DO NOTHING;
  SELECT rating INTO STRICT v_question_rating FROM public.quiz_question_ratings
    WHERE question_id = p_question AND category = v_session.category FOR UPDATE;
  v_seconds := round(GREATEST(0, extract(epoch FROM clock_timestamp() - v_session.served_at)), 1);
  v_correct := p_choice = v_session.answer_choice;
  v_expected := 1.0 / (1.0 + power(10.0::double precision,
    (v_question_rating - v_user_rating)::double precision / 400.0));
  v_fast := CASE WHEN v_session.category = 'general-knowledge' THEN 10 ELSE 60 END;
  v_slow := CASE WHEN v_session.category = 'general-knowledge' THEN 60 ELSE 600 END;
  v_speed := LEAST(1.0, GREATEST(0.0, (v_slow - v_seconds)::double precision / (v_slow - v_fast)));
  IF v_correct THEN
    v_user_delta := floor(3 + 17 * (0.6 * (1 - v_expected) + 0.4 * v_speed) + 0.5)::integer;
    v_question_delta := -floor(5 * (1 - v_expected) + 0.5)::integer;
  ELSE
    v_user_delta := -floor(3 + 17 * v_expected + 0.5)::integer;
    v_question_delta := floor(5 * v_expected + 0.5)::integer;
  END IF;
  v_user_rating := LEAST(5000, GREATEST(0, v_user_rating + v_user_delta));
  v_question_rating := LEAST(5000, GREATEST(0, v_question_rating + v_question_delta));
  UPDATE public.profiles SET rating = v_user_rating WHERE id = v_user;
  UPDATE public.quiz_question_ratings SET rating = v_question_rating WHERE question_id = p_question;
  INSERT INTO public.quiz_attempts
    (user_id, question_id, category, round, correct, seconds, user_delta, question_delta)
    VALUES (v_user, p_question, v_session.category, v_session.round,
      v_correct, v_seconds, v_user_delta, v_question_delta);
  DELETE FROM public.quiz_sessions WHERE user_id = v_user AND question_id = p_question;
  RETURN jsonb_build_object('correct', v_correct, 'answer', v_session.answer_choice,
    'seconds', v_seconds, 'userDelta', v_user_delta, 'questionDelta', v_question_delta,
    'userRating', v_user_rating, 'questionRating', v_question_rating);
END;
$$;
REVOKE ALL ON FUNCTION public.quiz_record_answer(text, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.quiz_record_answer(text, integer) TO authenticated;
COMMENT ON FUNCTION public.quiz_record_answer(text, integer) IS 'Authenticated choice-only submission; derives identity, grading, timing, ratings and category/round from protected database state.';
-- Never expose the older function that accepts caller-supplied scoring values.
REVOKE ALL ON FUNCTION public.quiz_record(uuid, text, text, integer, boolean, numeric, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quiz_record(uuid, text, text, integer, boolean, numeric, integer, integer) TO service_role;