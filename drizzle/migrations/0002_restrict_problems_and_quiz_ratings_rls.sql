DROP POLICY IF EXISTS "Problems are publicly readable" ON public.problems;
REVOKE SELECT ON public.problems FROM anon, authenticated;
COMMENT ON TABLE public.problems IS 'DEPRECATED: problems are served from content/problems Markdown files';

DROP POLICY IF EXISTS "read ratings" ON public.quiz_question_ratings;
REVOKE SELECT ON public.quiz_question_ratings FROM anon, authenticated;