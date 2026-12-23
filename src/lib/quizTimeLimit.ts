/**
 * The longest any quiz runs: a practice test (whatever its own timer) and a
 * rated-quiz session both end automatically after one hour.
 */
export const MAX_QUIZ_DURATION_MS = 60 * 60 * 1000;

/** Whether a quiz started at `startedAt` (ms) has reached the cap at `now`. */
export function timeLimitReached(
  startedAt: number,
  now: number,
  limitMs: number = MAX_QUIZ_DURATION_MS,
) {
  return now - startedAt >= limitMs;
}

type Listenable = Pick<EventTarget, "addEventListener" | "removeEventListener">;

export type WatchOptions = {
  /** When the quiz started (ms since epoch). */
  startedAt: number;
  /** Called once, the first time the cap is found reached. */
  onTimeUp: () => void;
  limitMs?: number;
  now?: () => number;
  /** How often to check while the page is open. */
  tickMs?: number;
  /**
   * Re-checked on `visibilitychange` and `focus`, so a background tab, whose
   * timers the browser slows or freezes, ends the quiz as soon as the
   * player comes back. Pass `document` and `window`.
   */
  targets?: Listenable[];
};

/**
 * Watches one quiz against the cap. Elapsed time is always measured from the
 * real start timestamp, never by counting ticks. `onTimeUp` fires at most
 * once; afterwards, and after the returned stop function is called, no
 * timer or listener is left behind.
 */
export function watchTimeLimit({
  startedAt,
  onTimeUp,
  limitMs = MAX_QUIZ_DURATION_MS,
  now = Date.now,
  tickMs = 1000,
  targets = [],
}: WatchOptions): () => void {
  let done = false;
  let interval: ReturnType<typeof setInterval> | undefined;

  const stop = () => {
    done = true;
    if (interval !== undefined) clearInterval(interval);
    interval = undefined;
    for (const target of targets) {
      target.removeEventListener("visibilitychange", check);
      target.removeEventListener("focus", check);
    }
  };

  function check() {
    if (done || !timeLimitReached(startedAt, now(), limitMs)) return;
    stop();
    onTimeUp();
  }

  check();
  if (!done) {
    interval = setInterval(check, tickMs);
    for (const target of targets) {
      target.addEventListener("visibilitychange", check);
      target.addEventListener("focus", check);
    }
  }
  return stop;
}
