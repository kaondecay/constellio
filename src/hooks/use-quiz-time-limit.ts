import { useEffect, useRef } from "react";

import { watchTimeLimit } from "@/lib/quizTimeLimit";

/**
 * Ends a quiz once it has run for an hour (MAX_QUIZ_DURATION_MS). Pass the
 * quiz's start timestamp while it runs and `null` otherwise. `onTimeUp`
 * fires once per start timestamp, also when the tab comes back from the
 * background past the cap; the watch stops on unmount and when `startedAt`
 * changes or becomes `null`.
 */
export function useQuizTimeLimit(startedAt: number | null, onTimeUp: () => void) {
  const callback = useRef(onTimeUp);
  callback.current = onTimeUp;
  // Survives a remount of the effect (React's dev double-run), so a start
  // timestamp never times out twice.
  const firedFor = useRef<number | null>(null);

  useEffect(() => {
    if (startedAt === null) return;
    return watchTimeLimit({
      startedAt,
      targets: [document, window],
      onTimeUp: () => {
        if (firedFor.current === startedAt) return;
        firedFor.current = startedAt;
        callback.current();
      },
    });
  }, [startedAt]);
}
