import type { ReactNode } from "react";
import { Starfield } from "@/components/Starfield";

export function PageShell({
  eyebrow,
  title,
  subtitle,
  intro,
  titleClassName,
  wide = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  intro?: string;
  titleClassName?: string;
  /** Use a wider (6xl) column, e.g. for card grids. */
  wide?: boolean;
  children?: ReactNode;
}) {
  return (
    <main className="relative min-h-[calc(100vh-4rem)] bg-background px-4 pt-14 pb-16 md:px-8 md:pt-16">
      <Starfield />
      <div className={`relative mx-auto w-full ${wide ? "max-w-6xl" : "max-w-4xl"}`}>
        {eyebrow ? <p className="eyebrow text-primary/80">{eyebrow}</p> : null}
        <h1
          className={`${eyebrow ? "mt-3" : ""} text-4xl font-semibold tracking-[-0.03em] md:text-5xl ${titleClassName ?? "text-foreground"}`}
        >
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-3 font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] text-baby-blue uppercase">
            {subtitle}
          </p>
        ) : null}
        {intro ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{intro}</p>
        ) : null}
        <div className="mt-10 space-y-6">{children}</div>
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
