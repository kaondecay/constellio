import { afterEach, describe, expect, it, vi } from "vitest";

import {
  RETURN_TO_KEY,
  clearReturnTo,
  peekReturnTo,
  rememberReturnTo,
  sanitizeReturnTo,
} from "./authRedirect";

describe("sanitizeReturnTo", () => {
  it.each([
    "/",
    "/daily-puzzles?date=2026-12-29",
    "/problem-bank/ioaa-19-05#sec",
    "/problem-bank?contest=OJAA&page=2",
    "/skygym",
    "/sky-gym/messiers",
  ])("keeps %s as it is", (path) => {
    expect(sanitizeReturnTo(path)).toBe(path);
  });

  it.each([
    "https://evil.com",
    "//evil.com",
    "/\\evil.com",
    "\\\\evil.com",
    "/.//evil.com",
    "/%2e%2e//evil.com",
    "/\t/evil.com",
    "/a\nb",
    "javascript:alert(1)",
    "http:/evil.com",
    "problem-bank",
    "/quiz",
    "/quiz?mode=in",
    "/quiz?mode=up",
    "/Quiz/?mode=in",
    "/a/../quiz?mode=in",
    "",
    `/${"a".repeat(2000)}`,
  ])("rejects %j", (path) => {
    expect(sanitizeReturnTo(path)).toBeNull();
  });

  it.each([undefined, null, 1, {}, ["/"]])("rejects the non-string %j", (value) => {
    expect(sanitizeReturnTo(value)).toBeNull();
  });
});

describe("the path kept for the Google round trip", () => {
  afterEach(() => vi.unstubAllGlobals());

  function stubStorage() {
    const items = new Map<string, string>();
    vi.stubGlobal("window", {
      sessionStorage: {
        getItem: (k: string) => items.get(k) ?? null,
        setItem: (k: string, v: string) => void items.set(k, v),
        removeItem: (k: string) => void items.delete(k),
      },
    });
    return items;
  }

  it("is kept until cleared", () => {
    const items = stubStorage();
    rememberReturnTo("/sky-gym");
    expect(peekReturnTo()).toBe("/sky-gym");
    clearReturnTo();
    expect(items.size).toBe(0);
  });

  it("is dropped, not kept, when the new path is unsafe or missing", () => {
    const items = stubStorage();
    rememberReturnTo("/sky-gym");
    rememberReturnTo("//evil.com");
    expect(items.size).toBe(0);
    items.set(RETURN_TO_KEY, "https://evil.com");
    expect(peekReturnTo()).toBeNull();
  });

  it("does nothing without storage", () => {
    expect(() => rememberReturnTo("/sky-gym")).not.toThrow();
    expect(peekReturnTo()).toBeNull();
  });
});
