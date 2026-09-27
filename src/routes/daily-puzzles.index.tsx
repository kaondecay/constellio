import { createFileRoute, Link } from "@tanstack/react-router";
import { Starfield } from "@/components/Starfield";
import { MathText } from "@/components/problems/MathText";
import { DAILY_PUZZLES } from "@/lib/dailyPuzzles";

export const Route = createFileRoute("/daily-puzzles/")({
  head: () => ({
    meta: [
      { title: "Daily Puzzles · Constellio" },
      { name: "description", content: "Two daily astronomy games: Constellio and Messier of the Day." },
      { property: "og:title", content: "Daily Puzzles · Constellio" },
      { property: "og:description", content: "Play Constellio or find the Messier of the Day — new puzzles every UTC day." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DailyPuzzlesHub,
});

const HALVES = [
  { id: "constellio", to: "/daily-puzzles/constellio" as const, fallback: "Constellio" },
  { id: "messier-of-the-day", to: "/daily-puzzles/messier-of-the-day" as const, fallback: "Messier of the Day" },
];

function DailyPuzzlesHub() {
  return (
    <main className="relative min-h-screen bg-background px-4 pt-24 pb-14 md:px-8">
      <Starfield />
      <div className="relative mx-auto w-full max-w-6xl">
        <h1 className="text-center text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          Daily Puzzles
        </h1>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {HALVES.map((h) => {
            const info = DAILY_PUZZLES[h.id];
            return (
              <Link
                key={h.id}
                to={h.to}
                className="group flex min-h-[60vh] flex-col rounded-2xl border border-baby-blue/40 bg-card/40 p-8 backdrop-blur-sm transition hover:border-baby-blue/80 hover:bg-card/60"
              >
                <h2 className="font-[family-name:var(--font-display)] text-3xl text-baby-blue md:text-4xl">
                  {info?.title ?? h.fallback}
                </h2>
                {info?.short && <p className="mt-3 text-lg text-foreground/90">{info.short}</p>}
                {info?.description && (
                  <div className="mt-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                    <MathText text={info.description} />
                  </div>
                )}
                <span className="mt-8 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em] text-baby-blue transition group-hover:translate-x-1">
                  Play →
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
