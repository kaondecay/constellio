import { TOPICS } from "@/lib/problems";
import type { Lang, TKey } from "@/lib/i18n";

type T = (key: TKey, vars?: Record<string, string | number>) => string;

/**
 * Chapter names are UI labels (the values in the URL stay English). A free-form
 * topic that is not a chapter from TOPICS is shown exactly as written.
 */
export function topicLabel(t: T, topic: string) {
  return (TOPICS as readonly string[]).includes(topic) ? t(`pb.topic.${topic}` as TKey) : topic;
}

/** "problem" / "problems"; Romanian: 1 problemă, 2–19 probleme, 20+ de probleme. */
export function countWord(t: T, lang: Lang, n: number) {
  if (n === 1) return t("pb.count.one");
  if (lang === "ro") {
    const r = n % 100;
    return n === 0 || (r >= 1 && r <= 19) ? t("pb.count.few") : t("pb.count.many");
  }
  return t("pb.count.few");
}

/**
 * The list remembers its last URL search (filters and page) for this tab, so
 * the problem page's "Archive" link returns to the same filtered page.
 */
const LAST_LIST_KEY = "constellio:pb:last-search";

export function rememberListSearch(search: Record<string, unknown>) {
  try {
    window.sessionStorage.setItem(LAST_LIST_KEY, JSON.stringify(search));
  } catch {
    /* storage unavailable: the link falls back to the unfiltered bank */
  }
}

export function recallListSearch(): Record<string, string | number> {
  try {
    const raw = window.sessionStorage.getItem(LAST_LIST_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: Record<string, string | number> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === "string" || typeof v === "number") out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}
