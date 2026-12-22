import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

/**
 * Atmospheric observatory sky, shared by every page. Back to front:
 *  1. deep midnight-indigo base with faint warm-amber and violet nebulae;
 *  2. a faint celestial coordinate grid (declination arcs + hour circles)
 *     fading into a vignette, with a low amber horizon glow;
 *  3. soft out-of-focus stars that breathe slowly;
 *  4. crisp pinprick stars that twinkle (a few brighter ones with a halo).
 * Positions come from a seeded hash, so server and client render the same sky.
 *
 * Phones (< 768px): the sky scrolls with the page on every route, as on
 * laptops. The home page has a known height, so `.sky-home` (styles.css)
 * spaces its washes in % down the page and keeps every other star. Inner pages
 * range from one screen to dozens, so their washes repeat every
 * SKY_TILE px (`.sky-tiled`) and their stars are drawn in SKY_TILE-tall
 * bands, as many as the page needs (measured on the client), so density
 * stays even from top to bottom and no dot is stretched.
 */
type StarfieldProps = {
  variant?: "home" | "uniform";
};

function random(index: number, salt: number) {
  const value = Math.sin((index + 1) * salt) * 43758.5453;
  return value - Math.floor(value);
}

const r3 = (n: number) => Number(n.toFixed(3));

/** Phone star band height in px (inner pages). */
const SKY_TILE = 900;
const PHONE_QUERY = "(max-width: 767.98px)";

/** Stars for one phone band: as dense as one screen of the old pinned sky. */
function phoneBand(tile: number) {
  const o = tile * 997;
  const crisp = Array.from({ length: 80 }, (_, j) => {
    const i = j + o;
    const size = 0.6 + Math.pow(random(i, 45.164), 3) * 1.9;
    return {
      left: r3(random(i, 12.9898) * 100),
      top: r3(tile * SKY_TILE + random(i, 78.233) * SKY_TILE),
      size: r3(size),
      opacity: r3(0.35 + random(i, 3.14159) * 0.6),
      warm: random(i, 9.71) > 0.82,
      bright: size > 2.1,
      duration: r3(3.5 + random(i, 27.7) * 6),
      delay: r3(random(i, 62.31) * -9),
    };
  });
  const soft = Array.from({ length: 15 }, (_, j) => {
    const i = j + o;
    return {
      left: r3(random(i, 7.31) * 100),
      top: r3(tile * SKY_TILE + random(i, 19.07) * SKY_TILE),
      size: r3(3 + random(i, 33.3) * 7),
      opacity: r3(0.08 + random(i, 5.55) * 0.18),
      warm: random(i, 2.22) > 0.6,
      duration: r3(9 + random(i, 41.1) * 10),
      delay: r3(random(i, 88.8) * -14),
    };
  });
  return { crisp, soft };
}

export function Starfield({ variant = "uniform" }: StarfieldProps) {
  const home = variant === "home";

  const { crisp, soft } = useMemo(() => {
    const crispCount = home ? 230 : 160;
    const softCount = home ? 46 : 30;

    const crisp = Array.from({ length: crispCount }, (_, i) => {
      const size = 0.6 + Math.pow(random(i, 45.164), 3) * 1.9;
      return {
        left: r3(random(i, 12.9898) * 100),
        top: r3(random(i, 78.233) * 100),
        size: r3(size),
        opacity: r3(0.35 + random(i, 3.14159) * 0.6),
        // Cool white for most, a few warm.
        warm: random(i, 9.71) > 0.82,
        bright: size > 2.1,
        duration: r3(3.5 + random(i, 27.7) * 6),
        delay: r3(random(i, 62.31) * -9),
      };
    });

    const soft = Array.from({ length: softCount }, (_, i) => ({
      left: r3(random(i, 7.31) * 100),
      top: r3(random(i, 19.07) * 100),
      size: r3(3 + random(i, 33.3) * 7),
      opacity: r3(0.08 + random(i, 5.55) * 0.18),
      warm: random(i, 2.22) > 0.6,
      duration: r3(9 + random(i, 41.1) * 10),
      delay: r3(random(i, 88.8) * -14),
    }));

    return { crisp, soft };
  }, [home]);

  // Inner pages on phones: how many SKY_TILE bands of stars cover the page.
  // Server and first client render agree on 2; the observer then fits it
  // (0 on laptops, where the % stars above are used instead).
  const rootRef = useRef<HTMLDivElement>(null);
  const [bands, setBands] = useState(home ? 0 : 2);
  useEffect(() => {
    if (home) return;
    const el = rootRef.current;
    if (!el) return;
    const mq = window.matchMedia(PHONE_QUERY);
    const fit = () =>
      setBands(mq.matches ? Math.max(1, Math.ceil(el.offsetHeight / SKY_TILE)) : 0);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    mq.addEventListener("change", fit);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", fit);
    };
  }, [home]);
  const phone = useMemo(() => {
    const out: ReturnType<typeof phoneBand> = { crisp: [], soft: [] };
    for (let t = 0; t < bands; t++) {
      const b = phoneBand(t);
      out.crisp.push(...b.crisp);
      out.soft.push(...b.soft);
    }
    return out;
  }, [bands]);

  // Laptop % stars: on phones the home page keeps every other one, inner
  // pages hide them all and use the banded stars below.
  const phoneHide = (i: number) => (home ? (i % 2 ? "max-md:hidden" : "") : "max-md:hidden");

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Base sky and nebulae (gradients in styles.css, `.sky-base`) */}
      <div
        className={`sky-base absolute inset-0 ${home ? "sky-home" : "sky-tiled"}`}
        style={
          {
            // indigo glow behind the centre of interest
            "--sky-focus": home
              ? "radial-gradient(55% 55% at 72% 50%, oklch(0.32 0.085 262 / 0.55), transparent 75%)"
              : "radial-gradient(70% 50% at 50% 0%, oklch(0.28 0.07 262 / 0.5), transparent 75%)",
          } as CSSProperties
        }
      />

      {/* 2. Celestial coordinate grid, vignetted */}
      {/* On inner phone pages it covers the first screen only, so a long
          page does not blow the arcs (and their stroke) up to its height. */}
      <svg
        className={`absolute inset-0 h-full w-full ${home ? "" : "max-md:bottom-auto max-md:h-lvh"}`}
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        style={{
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 55%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 55%, black 20%, transparent 75%)",
        }}
      >
        <g fill="none" stroke="white" strokeOpacity={0.045} strokeWidth={0.8}>
          {/* declination arcs around a pole below the horizon */}
          {[520, 640, 760, 880, 1000, 1120].map((r) => (
            <circle key={r} cx={500} cy={1350} r={r} />
          ))}
          {/* hour circles radiating from that pole; offset by 5° so none
              runs straight up the centre, behind the page content */}
          {Array.from({ length: 12 }, (_, i) => {
            const a = (-145 + i * 10) * (Math.PI / 180);
            return (
              <line
                key={i}
                x1={500}
                y1={1350}
                x2={r3(500 + Math.cos(a) * 1500)}
                y2={r3(1350 + Math.sin(a) * 1500)}
              />
            );
          })}
        </g>
        {/* the celestial equator, a touch brighter and dashed */}
        <circle
          cx={500}
          cy={1350}
          r={820}
          fill="none"
          stroke="oklch(0.86 0.07 227)"
          strokeOpacity={0.07}
          strokeWidth={1}
          strokeDasharray="2 6"
        />
      </svg>

      {/* Horizon glow and edge vignette */}
      {/* Inner pages on phones: horizon glow at half strength. */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/3 bg-[radial-gradient(80%_100%_at_50%_100%,oklch(0.6_0.1_65/0.07),transparent_70%)] ${home ? "" : "max-md:opacity-50"}`}
      />
      <div className={`sky-vignette absolute inset-0 ${home ? "sky-home" : ""}`} />

      {/* 3. Soft, out-of-focus stars */}
      {soft.map((s, i) => (
        <span
          key={`s${i}`}
          className={`breathe absolute rounded-full ${phoneHide(i)}`}
          style={
            {
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              "--o": s.opacity,
              "--d": `${s.duration}s`,
              "--delay": `${s.delay}s`,
              opacity: s.opacity,
              filter: "blur(1.5px)",
              background: s.warm
                ? "radial-gradient(circle, oklch(0.9 0.08 80), transparent 70%)"
                : "radial-gradient(circle, oklch(0.92 0.04 230), transparent 70%)",
            } as CSSProperties
          }
        />
      ))}

      {/* 4. Crisp pinprick stars */}
      {crisp.map((s, i) => (
        <span
          key={`c${i}`}
          className={`twinkle absolute rounded-full ${phoneHide(i)}`}
          style={
            {
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              "--o": s.opacity,
              "--d": `${s.duration}s`,
              "--delay": `${s.delay}s`,
              opacity: s.opacity,
              background: s.warm ? "oklch(0.93 0.07 85)" : "oklch(0.97 0.02 230)",
              boxShadow: s.bright
                ? `0 0 6px 1px ${s.warm ? "oklch(0.85 0.12 78 / 0.55)" : "oklch(0.9 0.06 230 / 0.5)"}`
                : undefined,
            } as CSSProperties
          }
        />
      ))}

      {/* Inner pages on phones: banded stars, positioned in px down the page */}
      {phone.soft.map((s, i) => (
        <span
          key={`ps${i}`}
          className="breathe absolute rounded-full md:hidden"
          style={
            {
              left: `${s.left}%`,
              top: s.top,
              width: s.size,
              height: s.size,
              "--o": s.opacity,
              "--d": `${s.duration}s`,
              "--delay": `${s.delay}s`,
              opacity: s.opacity,
              filter: "blur(1.5px)",
              background: s.warm
                ? "radial-gradient(circle, oklch(0.9 0.08 80), transparent 70%)"
                : "radial-gradient(circle, oklch(0.92 0.04 230), transparent 70%)",
            } as CSSProperties
          }
        />
      ))}
      {phone.crisp.map((s, i) => (
        <span
          key={`pc${i}`}
          className="twinkle absolute rounded-full md:hidden"
          style={
            {
              left: `${s.left}%`,
              top: s.top,
              width: s.size,
              height: s.size,
              "--o": s.opacity,
              "--d": `${s.duration}s`,
              "--delay": `${s.delay}s`,
              opacity: s.opacity,
              background: s.warm ? "oklch(0.93 0.07 85)" : "oklch(0.97 0.02 230)",
              boxShadow: s.bright
                ? `0 0 6px 1px ${s.warm ? "oklch(0.85 0.12 78 / 0.55)" : "oklch(0.9 0.06 230 / 0.5)"}`
                : undefined,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
