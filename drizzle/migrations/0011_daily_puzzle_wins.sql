-- Daily puzzle streaks: the UTC days on which each signed-in user solved each
-- daily game. One row per (user, game, day), so solving both Easy and Hard on
-- one day is a single row. Only wins are stored; the streak itself is counted
-- in src/lib/dailyStreak.ts. Safe to run more than once.

CREATE TABLE IF NOT EXISTS public.daily_puzzle_wins (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  game text NOT NULL CHECK (game IN ('constellio', 'motd')),
  day date NOT NULL DEFAULT (now() AT TIME ZONE 'UTC')::date,
  won_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, game, day)
);

-- Players read their own rows and write only through the function below, so
-- they cannot back-date or post-date a win.
REVOKE ALL ON public.daily_puzzle_wins FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.daily_puzzle_wins TO authenticated;
GRANT ALL ON public.daily_puzzle_wins TO service_role;
ALTER TABLE public.daily_puzzle_wins ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "read own daily wins" ON public.daily_puzzle_wins;
CREATE POLICY "read own daily wins" ON public.daily_puzzle_wins
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- The stored day is always the server's UTC date. p_day is the day of the
-- puzzle that was solved: a puzzle left open past midnight UTC is yesterday's,
-- so it is refused (false) rather than counted as today's win.
CREATE OR REPLACE FUNCTION public.daily_puzzle_record_win(p_game text, p_day date)
RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user uuid := auth.uid();
  v_today date := (now() AT TIME ZONE 'UTC')::date;
BEGIN
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '28000';
  END IF;
  IF p_game IS NULL OR p_game NOT IN ('constellio', 'motd') OR p_day IS NULL THEN
    RAISE EXCEPTION 'Invalid daily win' USING ERRCODE = '22023';
  END IF;
  IF p_day <> v_today THEN
    RETURN false;
  END IF;

  INSERT INTO public.daily_puzzle_wins (user_id, game, day)
    VALUES (v_user, p_game, v_today)
    ON CONFLICT (user_id, game, day) DO NOTHING;
  RETURN true;
END;
$$;
REVOKE ALL ON FUNCTION public.daily_puzzle_record_win(text, date) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.daily_puzzle_record_win(text, date) TO authenticated;
COMMENT ON FUNCTION public.daily_puzzle_record_win(text, date) IS 'Records today''s (server UTC date) win of a daily game for the caller; false when p_day is not today. Idempotent.';
