/**
 * Where to send someone back to once they have signed in. The path travels as
 * `/quiz?returnTo=…`, and across the Google round trip in sessionStorage,
 * because Google returns to a bare /quiz (on Supabase's redirect allow list).
 */

export const RETURN_TO_KEY = "constellio:auth-return-to";

const MAX_LENGTH = 2000;
/** Backslashes (browsers read them as "/") and control characters. */
// eslint-disable-next-line no-control-regex
const UNSAFE = /[\\\u0000-\u001f\u007f-\u009f]/;

/**
 * A same-site path ("/problem-bank/x?a=1#b"), or null. Never "//host" or
 * "https://…", and never /quiz itself, where signing in already leaves you.
 */
export function sanitizeReturnTo(value: unknown): string | null {
  if (typeof value !== "string" || value.length > MAX_LENGTH) return null;
  if (!value.startsWith("/") || value.startsWith("//") || UNSAFE.test(value)) return null;
  // Resolve "." and ".." as the browser would: "/.//host" must not get through.
  const { pathname } = new URL(value, "http://site.invalid");
  if (pathname.startsWith("//") || /^\/quiz\/?$/i.test(pathname)) return null;
  return value;
}

// Storage can be blocked (private mode, embedded frames) and is missing during
// SSR; signing in then simply stays on /quiz.

export function rememberReturnTo(path: unknown): void {
  const safe = sanitizeReturnTo(path);
  try {
    if (safe) window.sessionStorage.setItem(RETURN_TO_KEY, safe);
    else window.sessionStorage.removeItem(RETURN_TO_KEY);
  } catch {
    /* no storage */
  }
}

export function peekReturnTo(): string | null {
  try {
    return sanitizeReturnTo(window.sessionStorage.getItem(RETURN_TO_KEY));
  } catch {
    return null;
  }
}

export function clearReturnTo(): void {
  rememberReturnTo(null);
}
