import type { ReactNode } from "react";
import { Starfield } from "@/components/Starfield";

export function PageShell({
  eyebrow,
  title,
  subtitle,
  intro,
  titleClassName,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  intro?: string;
  titleClassName?: string;
  children?: ReactNode;
}) {
  return (
    <main className="relative min-h-screen bg-background px-4 pt-24 pb-14 md:px-8">
      <Starfield />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(60%_100%_at_50%_0%,var(--primary)_0%,transparent_70%)] opacity-[0.07]" />
      <div className="relative mx-auto w-full max-w-4xl">
        {eyebrow ? (
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.32em] text-primary/80">
            {eyebrow}
          </p>
        ) : null}
        <h1
          className={`${eyebrow ? "mt-3" : ""} text-4xl font-semibold tracking-tight md:text-5xl ${titleClassName ?? "text-foreground"}`}
        >
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.28em] text-baby-blue">
            {subtitle}
          </p>
        ) : null}
        {intro ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {intro}
          </p>
        ) : null}
        <div className="mt-10 space-y-6">{children}</div>
      </div>
    </main>
  );
}

export function Card({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border/50 bg-card/40 p-6 backdrop-blur-sm">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <div className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {children}
      </div>
    </div>
  );
}
