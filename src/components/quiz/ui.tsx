import type { ReactNode } from "react";
import { monoLabel } from "./styles";

/**
 * Shared look for the quiz screens: open, hairline-divided layouts with
 * telescope-reticle corners instead of filled cards, and a pale starlight-gold
 * accent for the main action.
 */

/** A letter or number in catalogue style. */
export function CatalogMark({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={`w-5 shrink-0 pt-px font-[family-name:var(--font-mono)] text-xs tabular-nums ${
        active ? "text-amber-100" : "text-muted-foreground/70"
      }`}
    >
      {children}
    </span>
  );
}

/** Content framed by four "+" ticks, like the corners of a telescope reticle. */
export function Reticle({ children, className = "" }: { children: ReactNode; className?: string }) {
  const corners = ["-top-2 -left-2", "-top-2 -right-2", "-bottom-2 -left-2", "-bottom-2 -right-2"];
  return (
    <div className={`relative ${className}`}>
      {children}
      {corners.map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none absolute h-4 w-4 ${pos}`}
        >
          <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-baby-blue/40" />
          <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-baby-blue/40" />
        </span>
      ))}
    </div>
  );
}

/** A label above a large mono readout, separated from its neighbours by hairlines. */
export function Readout({
  label,
  value,
  sub,
  tone = "default",
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  tone?: "default" | "blue" | "gold";
}) {
  const color =
    tone === "blue" ? "text-baby-blue" : tone === "gold" ? "text-amber-100" : "text-foreground";
  return (
    <div className="min-w-0">
      <p className={monoLabel}>{label}</p>
      <p
        className={`mt-2 font-[family-name:var(--font-mono)] text-3xl font-medium tracking-tight tabular-nums ${color}`}
      >
        {value}
      </p>
      {sub ? <p className="mt-1 text-xs text-muted-foreground">{sub}</p> : null}
    </div>
  );
}

/** A small orbit marker, used before section headings. */
export function OrbitMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-5 shrink-0 ${className}`}>
      <circle cx={12} cy={12} r={9.5} fill="none" stroke="white" strokeOpacity={0.15} />
      <circle cx={12} cy={12} r={1.6} fill="oklch(0.95 0.06 88)" />
      <circle cx={18.7} cy={5.3} r={1.3} fill="oklch(0.86 0.07 227)" />
    </svg>
  );
}

/** Renders text with `.env…` and env-var names as inline code. */
export function WithCode({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\.env(?:\.local)?|SUPABASE_SERVICE_ROLE_KEY)/).map((part, i) =>
        i % 2 ? (
          <code
            key={i}
            className="rounded bg-white/[0.05] px-1 font-[family-name:var(--font-mono)] text-[0.85em]"
          >
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}
