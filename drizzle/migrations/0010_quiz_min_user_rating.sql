-- A player's rating never goes below 100 (MIN_USER_RATING in quizRating.ts).
-- Question ratings keep their floor of 0. CREATE OR REPLACE keeps the grants
-- and comments of 0007; quiz_forfeit_question (0009) grades through
-- quiz_record_answer, so it follows too. Safe to run more than once.

UPDATE public.profiles SET rating = 100 WHERE rating < 100;

-- As in 0007, except for the floor and the user delta that follows from it.
CREATE OR REPLACE FUNCTION public.quiz_record_answer(p_question text, p_choice integer)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user uuid := auth.uid();
  v_session public.quiz_sessions%ROWTYPE;
  v_user_rating integer;
  v_new_user_rating integer;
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
  -- The change shown and stored is the real one: 105 - 12 stops at 100, so -5.
  v_new_user_rating := LEAST(5000, GREATEST(100, v_user_rating + v_user_delta));
  v_user_delta := v_new_user_rating - v_user_rating;
  v_user_rating := v_new_user_rating;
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

-- The older service-role-only function, as in 0003 except for the floor.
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
  UPDATE profiles SET rating = LEAST(5000, GREATEST(100, rating + p_user_delta)) WHERE id = p_user;
  UPDATE quiz_question_ratings SET rating = LEAST(5000, GREATEST(0, rating + p_question_delta)) WHERE question_id = p_question;
  INSERT INTO quiz_attempts (user_id, question_id, category, round, correct, seconds, user_delta, question_delta)
  VALUES (p_user, p_question, v_category, v_round, p_correct, p_seconds, p_user_delta, p_question_delta);
END $$;
