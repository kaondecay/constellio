import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { btnPrimary, mono, monoLabel } from "@/components/quiz/styles";
import { useI18n } from "@/lib/i18n";
import { share } from "@/lib/launcher";

/** The options on the left, the session they add up to on the right (or pinned below). */
export function Launcher({ children, briefing }: { children: ReactNode; briefing: ReactNode }) {
  return (
    <div className="console flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:border-b lg:border-white/[0.08]">
      <div className="flex min-w-0 flex-col lg:[&>*:last-child]:flex-1 lg:[&>[role=group]]:pr-6">
        {children}
      </div>
      {/* As tall as the options, so both columns end together, but no taller
          than a screen: past that (the Mixed checklist) the readout sticks. */}
      <div className="contents lg:block lg:border-t lg:border-l lg:border-white/[0.08] lg:pl-6">
        {briefing}
      </div>
    </div>
  );
}

/** A number that counts over to its new value; at once under reduced motion. */
function useCountTo(value: number) {
  const [shown, setShown] = useState(value);
  const current = useRef(value);
  useEffect(() => {
    const from = current.current;
    if (from === value) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = value;
      setShown(value);
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now: number) {
      const p = Math.min(1, Math.max(0, (now - start) / 320));
      current.current = Math.round(from + (value - from) * (1 - (1 - p) ** 3));
      setShown(current.current);
      if (p < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return shown;
}

const TICKS = Array.from({ length: 61 }, (_, i) => {
  const a = Math.PI + (i / 60) * Math.PI;
  const inner = i % 10 === 0 ? 87.5 : i % 5 === 0 ? 90 : 92;
  const at = (r: number) => [100 + Math.cos(a) * r, 100 + Math.sin(a) * r].map((v) => v.toFixed(2));
  return { from: at(inner), to: at(94), major: i % 10 === 0 };
});

/**
 * A half setting circle, a tick every 3°: the lit arc is the share of the pool this session
 * takes. The arc is a half ring turned behind a mask, so it moves by transform.
 */
function Dial({ value, children }: { value: number; children: ReactNode }) {
  const turn = {
    transform: `rotate(${value * 180}deg)`,
    transformOrigin: "100px 100px",
  };
  const moving = "transition-transform duration-500 ease-out";
  return (
    <div className="relative mx-auto w-full max-w-[13.25rem]">
      <svg aria-hidden="true" viewBox="0 0 200 106" className="block w-full overflow-visible">
        <defs>
          <clipPath id="launcher-dial">
            <rect x={0} y={0} width={200} height={100} />
          </clipPath>
        </defs>
        {TICKS.map((tick, i) => (
          <line
            key={i}
            x1={tick.from[0]}
            y1={tick.from[1]}
            x2={tick.to[0]}
            y2={tick.to[1]}
            stroke="var(--baby-blue)"
            strokeOpacity={tick.major ? 0.6 : 0.28}
            strokeWidth={0.75}
          />
        ))}
        <path
          d="M22 100 A78 78 0 0 1 178 100"
          fill="none"
          stroke="white"
          strokeOpacity={0.14}
          strokeWidth={0.75}
        />
        <g clipPath="url(#launcher-dial)">
          <path
            d="M22 100 A78 78 0 0 0 178 100"
            fill="none"
            stroke="var(--baby-blue)"
            strokeWidth={1.5}
            className={moving}
            style={turn}
          />
        </g>
        <g className={moving} style={turn}>
          <line x1={15} x2={27} y1={100} y2={100} stroke="var(--baby-blue)" strokeWidth={1} />
          <circle cx={22} cy={100} r={1.9} fill="var(--baby-blue)" />
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex justify-center">{children}</div>
    </div>
  );
}

/** One setting of the session, named and read back. */
export type Tag = { term: string; value: ReactNode };

/**
 * The session being set up, and the button that starts it. From lg up a
 * readout beside the options; below that, a strip along the bottom of the
 * screen.
 */
export function Briefing({
  heading,
  count,
  unit,
  pool,
  message,
  failed = false,
  tags,
  pace,
  cta,
  disabled,
  onStart,
  children,
}: {
  heading: string;
  /** Items in this session. */
  count: number;
  unit: string;
  /** Items it is drawn from; null while they are being counted. */
  pool: number | null;
  /** Shown in place of "of {n} in the pool": still counting, nothing matches. */
  message?: string | null;
  failed?: boolean;
  tags: Tag[];
  /** What the timer means per question. */
  pace: string;
  cta: ReactNode;
  disabled: boolean;
  onStart: () => void;
  /** The drawing of this session (lg and up). */
  children: ReactNode;
}) {
  const { t } = useI18n();
  const shown = useCountTo(count);
  const covered = share(count, pool ?? 0);
  const figure = pool === null ? "–" : shown;
  const of = message ?? t("launch.of", { n: pool ?? 0 });
  const tone = failed ? "text-[#fca5a5]" : message && pool === 0 ? "text-amber-200/90" : "";

  return (
    <aside
      aria-label={heading}
      style={{ "--i": 1 } as React.CSSProperties}
      className="console-in z-20 flex items-center gap-3 max-lg:sticky max-lg:bottom-0 max-lg:-mx-4 max-lg:border-y max-lg:border-white/[0.1] max-lg:bg-background/85 max-lg:px-4 max-lg:pt-2.5 max-lg:pb-[max(0.625rem,env(safe-area-inset-bottom))] max-lg:backdrop-blur-md md:max-lg:-mx-8 md:max-lg:px-8 lg:sticky lg:top-16 lg:min-h-[min(100%,34rem)] lg:flex-col lg:items-stretch lg:gap-0 lg:py-[1.125rem]"
    >
      <p aria-live="polite" className="sr-only">
        {message ? message : `${count} ${unit}, ${of}`}
      </p>

      {/* The strip */}
      <div aria-hidden="true" className="flex min-w-0 flex-1 items-center gap-2.5 lg:hidden">
        {pool ? (
          <span className={`${mono} text-2xl leading-none text-baby-blue tabular-nums`}>
            {figure}
          </span>
        ) : null}
        <span className="min-w-0 text-xs leading-snug">
          {pool ? <span className="block text-foreground">{unit}</span> : null}
          <span className={tone || "text-muted-foreground"}>
            {message ?? t("launch.ofShort", { n: pool ?? 0 })}
          </span>
        </span>
      </div>

      {/* The readout */}
      <div className="flex flex-1 flex-col max-lg:hidden">
        <h2 className={`${monoLabel} flex min-h-5 items-center font-normal`}>{heading}</h2>
        <div aria-hidden="true" className="mt-3">
          <Dial value={covered}>
            <span
              className={`${mono} text-5xl leading-none tracking-[-0.05em] text-baby-blue tabular-nums`}
            >
              {figure}
            </span>
          </Dial>
          <p className="mt-2 text-center text-[13px] leading-snug text-balance">
            {pool ? <span className="block text-foreground">{unit}</span> : null}
            <span className={tone || "text-muted-foreground"}>{of}</span>
          </p>
        </div>
        {children}
        <dl className="mt-auto grid grid-cols-2 gap-x-3 gap-y-2.5 pt-4">
          {tags.map((tag) => (
            <div key={tag.term} className="min-w-0">
              <dt
                className={`${mono} text-[10px] tracking-[0.16em] text-muted-foreground uppercase`}
              >
                {tag.term}
              </dt>
              <dd className="mt-1 text-[12.5px] leading-snug text-foreground/90">{tag.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <button
        type="button"
        onClick={onStart}
        disabled={disabled}
        className={`${btnPrimary} shrink-0 whitespace-nowrap tabular-nums lg:mt-4 lg:min-h-11`}
      >
        {cta}
        <ArrowRight
          size={15}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </button>
      <p className="mt-2 text-center text-xs text-muted-foreground tabular-nums max-lg:hidden">
        {pace}
      </p>
    </aside>
  );
}
