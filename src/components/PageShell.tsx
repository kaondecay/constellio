import type { ReactNode } from "react";
import { Starfield } from "@/components/Starfield";

export function PageShell({
  eyebrow,
  title,
  subtitle,
  intro,
  note,
  smallIntro = false,
  titleClassName,
  titleAside,
  titleSuffix,
  meta,
  lead,
  account,
  wide = false,
  narrow = false,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  intro?: string;
  /** Right under the intro, in the same type (e.g. a disclaimer). */
  note?: ReactNode;
  /** Set the intro and note one size smaller (text-sm instead of text-base). */
  smallIntro?: boolean;
  titleClassName?: string;
  /** Shown on the title's line, aligned right (e.g. a "Next" button). */
  titleAside?: ReactNode;
  /** Inline right after the title's last word (e.g. a completion circle). */
  titleSuffix?: ReactNode;
  /** A row right under the title (e.g. tags), in place of a plain subtitle. */
  meta?: ReactNode;
  /** Above the eyebrow and title (e.g. a back link with prev/next). */
  lead?: ReactNode;
  /** The signed-in readout: top right, in the page's top padding (no layout shift). */
  account?: ReactNode;
  /** Use a wider (6xl) column, e.g. for card grids. */
  wide?: boolean;
  /** Use a reading (3xl) column, e.g. for a single problem. */
  narrow?: boolean;
  children?: ReactNode;
}) {
  return (
    <main className="relative min-h-[calc(100vh-4rem)] bg-background px-4 pt-8 pb-16 md:px-8 md:pt-10">
      <Starfield />
      <div
        className={`relative mx-auto w-full ${wide ? "max-w-6xl" : narrow ? "max-w-3xl" : "max-w-4xl"}`}
      >
        {account ? (
          <div className="absolute inset-x-0 bottom-full flex h-8 items-center justify-end md:h-10">
            {account}
          </div>
        ) : null}
        {lead ? <div className="mb-8">{lead}</div> : null}
        {eyebrow ? <p className="eyebrow text-primary/80">{eyebrow}</p> : null}
        {titleAside ? (
          <div
            className={`${eyebrow ? "mt-3" : ""} flex flex-wrap items-start justify-between gap-x-6 gap-y-4`}
          >
            <h1
              className={`min-w-0 flex-1 text-4xl font-semibold tracking-[-0.03em] md:text-5xl ${titleClassName ?? "text-foreground"}`}
            >
              {title}
            {titleSuffix ? (
              <span className="ml-3 inline-flex -translate-y-[0.1em] align-middle">
                {titleSuffix}
              </span>
            ) : null}
            </h1>
            <div className="shrink-0 md:pt-2">{titleAside}</div>
          </div>
        ) : (
          <h1
            className={`${eyebrow ? "mt-3" : ""} text-4xl font-semibold tracking-[-0.03em] md:text-5xl ${titleClassName ?? "text-foreground"}`}
          >
            {title}
            {titleSuffix ? (
              <span className="ml-3 inline-flex -translate-y-[0.1em] align-middle">
                {titleSuffix}
              </span>
            ) : null}
          </h1>
        )}
        {meta ? <div className="mt-4">{meta}</div> : null}
        {subtitle ? (
          <p className="mt-3 font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] text-baby-blue uppercase">
            {subtitle}
          </p>
        ) : null}
        {intro ? (
          <p
            className={`mt-4 max-w-2xl ${smallIntro ? "text-sm" : "text-base"} leading-relaxed text-muted-foreground`}
          >
            {intro}
          </p>
        ) : null}
        {note ? (
          <p
            className={`mt-3 max-w-2xl ${smallIntro ? "text-sm" : "text-base"} leading-relaxed text-pretty text-muted-foreground`}
          >
            {note}
          </p>
        ) : null}
        <div className="mt-8 space-y-6">{children}</div>
      </div>
    </main>
  );
}

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="surface p-6">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}
