import { contestStyle } from "@/lib/contestStyle";

/** Colour-coded contest tag (IOAA red, IOAA Jr. orange, OJAA yellow, ONAA sky). */
export function ContestBadge({
  contest,
  year,
  className = "",
}: {
  contest: string;
  year?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] tracking-wider whitespace-nowrap ${contestStyle(contest).badge} ${className}`}
    >
      {contest}
      {year ? <span className="opacity-75">{year}</span> : null}
    </span>
  );
}
