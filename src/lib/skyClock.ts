import { useEffect, useState } from "react";

/**
 * Today's UTC date, the time left until the next puzzle (UTC midnight), and
 * `progress`: the share of the UTC day already gone, 0–1 (0 before mount).
 */
export function useSkyClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  if (!now) return { date: "", left: "--:--:--", progress: 0 };
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
  const s = Math.max(0, Math.floor((next - now.getTime()) / 1000));
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    date: now.toISOString().slice(0, 10),
    left: `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`,
    progress: Math.min(1, Math.max(0, 1 - s / 86_400)),
  };
}
