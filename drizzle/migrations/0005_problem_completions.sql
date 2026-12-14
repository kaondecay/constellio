-- Problem bank progress: which problems each signed-in user has completed.
-- One row per (user, problem). Problem ids are the Markdown file names under
-- content/problems/ (e.g. 'ioaa-19-05'), so there is no foreign key to a table.
-- Users read, add and remove only their own rows (toggled from the problem
-- bank list and the problem pages, or added when a numerical answer is right).

CREATE TABLE IF NOT EXISTS public.problem_completions (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  problem_id text NOT NULL CHECK (char_length(problem_id) BETWEEN 1 AND 200),
  completed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, problem_id)
);

GRANT SELECT, INSERT, DELETE ON public.problem_completions TO authenticated;
GRANT ALL ON public.problem_completions TO service_role;
ALTER TABLE public.problem_completions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "read own completions" ON public.problem_completions;
CREATE POLICY "read own completions" ON public.problem_completions
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "add own completions" ON public.problem_completions;
CREATE POLICY "add own completions" ON public.problem_completions
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "remove own completions" ON public.problem_completions;
CREATE POLICY "remove own completions" ON public.problem_completions
  FOR DELETE TO authenticated USING (auth.uid() = user_id);
