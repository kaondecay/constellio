import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MAX_PRACTICE_MINUTES, isValidMinutes } from "./quizPractice";
import { MAX_QUIZ_DURATION_MS, timeLimitReached, watchTimeLimit } from "./quizTimeLimit";

const HOUR = 3600 * 1000;
const T0 = new Date("2026-12-23T10:00:00Z").getTime();

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(T0);
});
afterEach(() => {
  vi.useRealTimers();
});

describe("one-hour cap", () => {
  it("is one hour, and no practice timer can outlast it", () => {
    expect(MAX_QUIZ_DURATION_MS).toBe(HOUR);
    expect(MAX_PRACTICE_MINUTES).toBe(60);
    expect(isValidMinutes(60)).toBe(true);
    expect(isValidMinutes(61)).toBe(false);
    expect(isValidMinutes(180)).toBe(false);
  });

  it("counts from the real start timestamp", () => {
    expect(timeLimitReached(T0, T0 + HOUR - 1)).toBe(false);
    expect(timeLimitReached(T0, T0 + HOUR)).toBe(true);
    expect(timeLimitReached(T0, T0 + 20 * 60 * 1000, 20 * 60 * 1000)).toBe(true);
  });
});

describe("watchTimeLimit", () => {
  it("ends the quiz once when the timer reaches 3600 seconds", () => {
    const onTimeUp = vi.fn();
    watchTimeLimit({ startedAt: Date.now(), onTimeUp });
    vi.advanceTimersByTime(HOUR - 1000);
    expect(onTimeUp).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1000);
    expect(onTimeUp).toHaveBeenCalledTimes(1);
    // No timer is left running, and nothing fires again.
    expect(vi.getTimerCount()).toBe(0);
    vi.advanceTimersByTime(5 * HOUR);
    expect(onTimeUp).toHaveBeenCalledTimes(1);
  });

  it("ends a throttled background tab as soon as it is visible again", () => {
    const page = new EventTarget();
    const onTimeUp = vi.fn();
    watchTimeLimit({ startedAt: Date.now(), onTimeUp, targets: [page] });
    // The browser froze the tab's timers: the clock jumps past the hour
    // without a single tick running.
    vi.setSystemTime(T0 + 2 * HOUR);
    expect(onTimeUp).not.toHaveBeenCalled();
    page.dispatchEvent(new Event("visibilitychange"));
    expect(onTimeUp).toHaveBeenCalledTimes(1);
    page.dispatchEvent(new Event("focus"));
    vi.advanceTimersByTime(HOUR);
    expect(onTimeUp).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("catches up on the first tick after a long jump, also without events", () => {
    const onTimeUp = vi.fn();
    watchTimeLimit({ startedAt: Date.now(), onTimeUp });
    vi.setSystemTime(T0 + 3 * HOUR);
    vi.advanceTimersByTime(1000);
    expect(onTimeUp).toHaveBeenCalledTimes(1);
  });

  it("ends at once a quiz restored after its hour was already up", () => {
    const onTimeUp = vi.fn();
    watchTimeLimit({ startedAt: T0 - 2 * HOUR, onTimeUp });
    expect(onTimeUp).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("End Quiz: stopping clears the timer and listeners, so nothing fires later", () => {
    const page = new EventTarget();
    const remove = vi.spyOn(page, "removeEventListener");
    const onTimeUp = vi.fn();
    const stop = watchTimeLimit({ startedAt: Date.now(), onTimeUp, targets: [page] });
    expect(vi.getTimerCount()).toBe(1);
    vi.advanceTimersByTime(10 * 60 * 1000);
    stop();
    expect(vi.getTimerCount()).toBe(0);
    expect(remove).toHaveBeenCalledWith("visibilitychange", expect.any(Function));
    expect(remove).toHaveBeenCalledWith("focus", expect.any(Function));
    vi.advanceTimersByTime(2 * HOUR);
    page.dispatchEvent(new Event("visibilitychange"));
    expect(onTimeUp).not.toHaveBeenCalled();
  });

  it("a new quiz after an auto-end gets a fresh hour", () => {
    const first = vi.fn();
    watchTimeLimit({ startedAt: Date.now(), onTimeUp: first });
    vi.advanceTimersByTime(HOUR);
    expect(first).toHaveBeenCalledTimes(1);

    // Start again: timed from the new start, not the old one.
    const second = vi.fn();
    watchTimeLimit({ startedAt: Date.now(), onTimeUp: second });
    expect(second).not.toHaveBeenCalled();
    vi.advanceTimersByTime(HOUR - 1000);
    expect(second).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1000);
    expect(second).toHaveBeenCalledTimes(1);
    expect(first).toHaveBeenCalledTimes(1);
  });

  it("leaves a shorter limit (a 20-minute practice timer) working as before", () => {
    const onTimeUp = vi.fn();
    watchTimeLimit({ startedAt: Date.now(), onTimeUp, limitMs: 20 * 60 * 1000 });
    vi.advanceTimersByTime(20 * 60 * 1000);
    expect(onTimeUp).toHaveBeenCalledTimes(1);
  });
});
