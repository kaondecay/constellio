-- End Quiz on the rated quiz (also the one-hour session cap): the player's
-- open question counts as a wrong answer. It is graded by quiz_record_answer
-- itself with a choice the database knows is wrong, so a forfeit can never
-- score differently from answering wrongly, and the scoring stays in one place.
CREATE FUNCTION public.quiz_forfeit_question(p_question text)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user uuid := auth.uid();
  v_session public.quiz_sessions%ROWTYPE;
BEGIN
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;
  IF p_question IS NULL OR p_question = '' THEN
    RAISE EXCEPTION 'Invalid question' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO v_session FROM public.quiz_sessions
    WHERE user_id = v_user AND question_id = p_question;
  -- Already answered or forfeited (another tab, a retry): nothing to end.
  IF NOT FOUND THEN
    RETURN NULL;
  END IF;
  IF v_session.answer_choice IS NULL OR v_session.choice_count IS NULL
     OR v_session.choice_count < 2 THEN
    RAISE EXCEPTION 'Question must be refreshed by the trusted dealer' USING ERRCODE = '22023';
  END IF;

  -- quiz_record_answer re-reads and locks the session, and validates it again.
  RETURN public.quiz_record_answer(
    p_question, (v_session.answer_choice + 1) % v_session.choice_count);
END;
$$;
REVOKE ALL ON FUNCTION public.quiz_forfeit_question(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.quiz_forfeit_question(text) TO authenticated;
COMMENT ON FUNCTION public.quiz_forfeit_question(text) IS 'Ends the player''s open rated question as a wrong answer, graded by quiz_record_answer; returns NULL when nothing is open.';
