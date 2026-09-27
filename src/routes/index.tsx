import { useEffect, useState, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Starfield } from "@/components/Starfield";
import { useI18n, type TKey } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Constellio — observational astronomy puzzles & contests" },
      {
        name: "description",
        content:
          "Constellio is a home for observational astronomy: a daily star-hopping puzzle, a problem bank, contests, news and learning resources.",
      },
      { property: "og:title", content: "Constellio" },
      {
        property: "og:description",
        content:
          "A daily star-hopping puzzle, a problem bank, contests and resources for observational astronomy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const SECTIONS: { to: string; key: TKey }[] = [
  { to: "/resources", key: "home.orbit.resources" },
  { to: "/daily-puzzles", key: "home.orbit.daily" },
  { to: "/onaa-archive", key: "home.orbit.news" },
  { to: "/contact", key: "home.orbit.contact" },
  { to: "/our-contests", key: "home.orbit.contest" },
  { to: "/problem-bank", key: "home.orbit.problems" },
];

function Home() {
  const { t } = useI18n();
  const [angle, setAngle] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [radii, setRadii] = useState({ rx: 320, ry: 190 });
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  pausedRef.current = hovered !== null;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const isPhone = w < 640;
      setRadii(
        isPhone
          ? {
              rx: Math.max(105, Math.min(w * 0.36, 150)),
              ry: Math.max(130, Math.min(h * 0.3, 200)),
            }
          : {
              rx: Math.max(150, Math.min(w * 0.33, 380)),
              ry: Math.max(150, Math.min(h * 0.46, 380)),
            },
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = (t - last) / 1000;
      last = t;
      if (!pausedRef.current) setAngle((a) => a + dt * 0.075);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[image:var(--home-sky)]">
      <Starfield variant="home" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center px-4">
        <div
          ref={wrapRef}
          className="relative mt-16 flex w-full flex-1 items-center justify-center md:mt-20"
          style={{ minHeight: "70vh" }}
        >
          {/* Centre wordmark */}
          <div className="pointer-events-none z-10 text-center">
            <h1
              className="font-[family-name:var(--font-script)] text-7xl leading-[1.15] text-[oklch(0.9_0.07_235)] md:text-[10rem]"
              style={{
                textShadow:
                  "0 0 16px oklch(0.9 0.07 225 / 0.7), 0 0 40px oklch(0.85 0.09 228 / 0.55), 0 0 90px oklch(0.78 0.11 232 / 0.4), 0 0 160px oklch(0.72 0.12 235 / 0.28)",
              }}
            >
              Constellio
            </h1>
          </div>

          {/* Orbiting sections */}
          {SECTIONS.map((s, i) => {
            const a = angle + (i * Math.PI * 2) / SECTIONS.length;
            const x = Math.cos(a) * radii.rx;
            const y = Math.sin(a) * radii.ry;
            const active = hovered === i;
            const dimmed = hovered !== null && !active;
            return (
              <Link
                key={s.to}
                to={s.to}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className={`absolute left-1/2 top-1/2 whitespace-nowrap font-[family-name:var(--font-seasons)] text-base transition-[opacity,color,text-shadow] duration-300 md:text-2xl lg:text-3xl ${
                  dimmed ? "opacity-50" : "opacity-100"
                }`}
                style={{
                  color: active ? "var(--gold-bright)" : "var(--gold)",
                  textShadow: active
                    ? "0 0 14px var(--gold-glow-strong), 0 0 44px var(--gold-glow)"
                    : "0 0 10px var(--gold-glow), 0 0 30px var(--gold-glow-soft)",
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${active ? 1.1 : 1})`,
                }}
              >
                {t(s.key)}
              </Link>
            );
          })}
        </div>

        {/* Mission statement */}
        <section className="relative z-10 w-full max-w-3xl px-4 pb-20 pt-32 text-center">
          <h2
            className="font-[family-name:var(--font-seasons)] text-3xl md:text-4xl"
            style={{
              color: "var(--gold)",
              textShadow:
                "0 0 12px var(--gold-glow), 0 0 32px var(--gold-glow-soft)",
            }}
          >
            {t("home.mission.title")}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>{t("home.mission.p1")}</p>
            <p>{t("home.mission.p2")}</p>
            <p>{t("home.mission.p3")}</p>
            <p>{t("home.mission.p4")}</p>
          </div>
        </section>
      </div>
    </main>
  );
}
