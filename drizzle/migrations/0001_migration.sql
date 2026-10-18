CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  rating integer NOT NULL DEFAULT 1000,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own profile" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id) VALUES (NEW.id) ON CONFLICT DO NOTHING;
  RETURN NEW;
END $$;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TABLE public.quiz_question_ratings (
  question_id text PRIMARY KEY,
  category text NOT NULL,
  rating integer NOT NULL
);
GRANT SELECT ON public.quiz_question_ratings TO authenticated;
GRANT ALL ON public.quiz_question_ratings TO service_role;
ALTER TABLE public.quiz_question_ratings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read ratings" ON public.quiz_question_ratings FOR SELECT TO authenticated USING (true);

CREATE TABLE public.quiz_attempts (
  id bigserial PRIMARY KEY,
  user_id uuid NOT NULL,
  question_id text NOT NULL,
  category text NOT NULL,
  round integer NOT NULL,
  correct boolean NOT NULL,
  seconds numeric NOT NULL,
  user_delta integer NOT NULL,
  question_delta integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ON public.quiz_attempts (user_id, category, round);
GRANT SELECT ON public.quiz_attempts TO authenticated;
GRANT ALL ON public.quiz_attempts TO service_role;
GRANT USAGE ON SEQUENCE public.quiz_attempts_id_seq TO service_role;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own attempts" ON public.quiz_attempts FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE TABLE public.quiz_sessions (
  user_id uuid PRIMARY KEY,
  question_id text NOT NULL,
  category text NOT NULL,
  round integer NOT NULL,
  served_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.quiz_sessions TO service_role;
ALTER TABLE public.quiz_sessions ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.quiz_record(
  p_user uuid, p_question text, p_category text, p_round integer,
  p_correct boolean, p_seconds numeric, p_user_delta integer, p_question_delta integer
) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  DELETE FROM quiz_sessions WHERE user_id = p_user AND question_id = p_question;
  IF NOT FOUND THEN RAISE EXCEPTION 'no active question'; END IF;
  INSERT INTO profiles (id) VALUES (p_user) ON CONFLICT DO NOTHING;
  UPDATE profiles SET rating = LEAST(5000, GREATEST(0, rating + p_user_delta)) WHERE id = p_user;
  UPDATE quiz_question_ratings SET rating = LEAST(5000, GREATEST(0, rating + p_question_delta)) WHERE question_id = p_question;
  INSERT INTO quiz_attempts (user_id, question_id, category, round, correct, seconds, user_delta, question_delta)
  VALUES (p_user, p_question, p_category, p_round, p_correct, p_seconds, p_user_delta, p_question_delta);
END $$;
REVOKE ALL ON FUNCTION public.quiz_record FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quiz_record TO service_role;