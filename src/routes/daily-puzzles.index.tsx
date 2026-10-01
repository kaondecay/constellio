import { createFileRoute, Link } from "@tanstack/react-router";
import { Starfield } from "@/components/Starfield";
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
    <main className="relative min-h-screen overflow-hidden bg-background px-4 pb-10 pt-24 md:px-8 md:pb-8">
      <Starfield />
      <div className="relative mx-auto flex min-h-[calc(100vh-15rem)] w-full max-w-[100rem] flex-col">
        <h1 className="text-center font-[family-name:var(--font-display)] text-4xl font-medium text-foreground md:text-6xl">
          Daily Puzzles
        </h1>
        <div className="mt-7 grid flex-1 place-items-center gap-8 md:grid-cols-2 md:gap-5">
          {HALVES.map((h) => {
            const info = DAILY_PUZZLES[h.id];
            return (
              <Link
                key={h.id}
                to={h.to}
                aria-label={`Play ${info?.title ?? h.fallback}`}
                className="group relative isolate flex aspect-square w-full max-w-[min(33vw,calc(100vh-14rem),30rem)] items-center justify-center overflow-hidden rounded-full border border-baby-blue/50 bg-card shadow-[0_0_50px_var(--baby-blue-glow)] transition duration-500 hover:-translate-y-1 hover:border-baby-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary max-md:max-w-[min(88vw,32rem)]"
              >
                {info?.background ? (
                  <img
                    src={info.background}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : null}
                <span className="absolute inset-0 bg-background/55 transition group-hover:bg-background/40" />
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_5%,var(--background)_115%)]" />
                <span className="relative flex max-w-[82%] flex-col items-center text-center">
                  <span className="font-[family-name:var(--font-display)] text-4xl font-medium text-baby-blue drop-shadow-lg sm:text-5xl lg:text-6xl">
                    {info?.title ?? h.fallback}
                  </span>
                  {info?.short ? (
                    <span className="mt-4 max-w-md text-base leading-relaxed text-foreground sm:text-lg lg:text-xl">
                      {info.short}
                    </span>
                  ) : null}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
