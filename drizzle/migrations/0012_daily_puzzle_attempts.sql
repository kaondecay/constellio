-- Daily puzzle history: every signed-in player's game for each puzzle, mode and
-- UTC day, saved from the first guess on, so a past day can be drawn and its
-- finish screen shown again. Streaks do not use it: they stay in
-- daily_puzzle_wins (0011). Written by src/lib/dailyAttemptStore.ts.
-- Safe to run more than once.
--
-- The rows come from the player's browser, so they are only good for showing
-- players their own history: never rank or reward anyone from `score`.

CREATE TABLE IF NOT EXISTS public.daily_puzzle_attempts (
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  puzzle_type text NOT NULL CHECK (puzzle_type IN ('constellio', 'messier')),
  difficulty text NOT NULL CHECK (difficulty IN ('easy', 'hard')),
  -- The UTC day of the puzzle, not of the last guess.
  puzzle_date date NOT NULL,
  status text NOT NULL DEFAULT 'in_progress'
    CHECK (status IN ('in_progress', 'won', 'forfeited', 'lost')),
  -- Constellio: points out of 10, only when won. Messier: guesses counted so
  -- far, hint penalty included (fewer is better).
  score numeric(4, 1) CHECK (score >= 0),
  hints_used smallint NOT NULL DEFAULT 0 CHECK (hints_used BETWEEN 0 AND 9),
  -- In the order played. Constellio: constellation codes, the start first
  -- (["Ori","Tau"]). Messier: catalogue numbers ([31,42]).
  guesses jsonb NOT NULL DEFAULT '[]'::jsonb
    CHECK (jsonb_typeof(guesses) = 'array' AND pg_column_size(guesses) <= 4096),
  -- The day's answer when it was played, in case the puzzle data changes later.
  -- Constellio: {"start","target","optimal"}. Messier: {"m"}.
  target_snapshot jsonb
    CHECK (target_snapshot IS NULL OR
      (jsonb_typeof(target_snapshot) = 'object' AND pg_column_size(target_snapshot) <= 1024)),
  started_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  PRIMARY KEY (user_id, puzzle_type, difficulty, puzzle_date)
);

-- One month of one puzzle, both modes, newest first.
CREATE INDEX IF NOT EXISTS daily_puzzle_attempts_calendar_idx
  ON public.daily_puzzle_attempts (user_id, puzzle_type, puzzle_date DESC);

REVOKE ALL ON public.daily_puzzle_attempts FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.daily_puzzle_attempts TO authenticated;
GRANT ALL ON public.daily_puzzle_attempts TO service_role;
ALTER TABLE public.daily_puzzle_attempts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "read own daily attempts" ON public.daily_puzzle_attempts;
CREATE POLICY "read own daily attempts" ON public.daily_puzzle_attempts
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- Past days are allowed (a game can be saved late); future ones are not.
DROP POLICY IF EXISTS "add own daily attempts" ON public.daily_puzzle_attempts;
CREATE POLICY "add own daily attempts" ON public.daily_puzzle_attempts
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id AND puzzle_date <= (now() AT TIME ZONE 'UTC')::date);

DROP POLICY IF EXISTS "update own daily attempts" ON public.daily_puzzle_attempts;
CREATE POLICY "update own daily attempts" ON public.daily_puzzle_attempts
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Every save is an upsert of the whole game, and several tabs or devices may
-- send theirs in any order. This keeps the best one: a finished game is final,
-- finishing beats any unfinished game, and an unfinished game is replaced only
-- by one that is further on (more guesses, or as many and the hint taken). A
-- refused save is skipped without an error.
CREATE OR REPLACE FUNCTION public.daily_puzzle_attempts_guard()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF OLD.status <> 'in_progress' THEN
      RETURN NULL;
    END IF;
    IF NEW.status = 'in_progress'
      AND (jsonb_array_length(NEW.guesses), NEW.hints_used)
        <= (jsonb_array_length(OLD.guesses), OLD.hints_used) THEN
      RETURN NULL;
    END IF;
    NEW.user_id := OLD.user_id;
    NEW.puzzle_type := OLD.puzzle_type;
    NEW.difficulty := OLD.difficulty;
    NEW.puzzle_date := OLD.puzzle_date;
    NEW.started_at := OLD.started_at;
  ELSE
    NEW.started_at := now();
  END IF;
  NEW.updated_at := now();
  NEW.completed_at := CASE WHEN NEW.status = 'in_progress' THEN NULL ELSE now() END;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.daily_puzzle_attempts_guard() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS daily_puzzle_attempts_guard ON public.daily_puzzle_attempts;
CREATE TRIGGER daily_puzzle_attempts_guard
  BEFORE INSERT OR UPDATE ON public.daily_puzzle_attempts
  FOR EACH ROW EXECUTE FUNCTION public.daily_puzzle_attempts_guard();
