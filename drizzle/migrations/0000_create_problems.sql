CREATE TABLE public.problems (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  contest TEXT NOT NULL,
  year INTEGER NOT NULL,
  round TEXT,
  topics TEXT[] NOT NULL DEFAULT '{}',
  difficulty SMALLINT NOT NULL DEFAULT 3 CHECK (difficulty BETWEEN 1 AND 5),
  statement TEXT NOT NULL,
  images TEXT[] NOT NULL DEFAULT '{}',
  hints TEXT[] NOT NULL DEFAULT '{}',
  answer TEXT,
  solution TEXT,
  source_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX problems_contest_idx ON public.problems (contest);
CREATE INDEX problems_year_idx ON public.problems (year);
CREATE INDEX problems_difficulty_idx ON public.problems (difficulty);
CREATE INDEX problems_topics_idx ON public.problems USING GIN (topics);

GRANT SELECT ON public.problems TO anon;
GRANT SELECT ON public.problems TO authenticated;
GRANT ALL ON public.problems TO service_role;

ALTER TABLE public.problems ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Problems are publicly readable"
ON public.problems
FOR SELECT
TO anon, authenticated
USING (true);