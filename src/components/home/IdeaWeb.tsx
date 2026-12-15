import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState, type CSSProperties } from "react";

import { useI18n, type TKey } from "@/lib/i18n";

/**
 * "What is Constellio?" as a small constellation: each idea is a star with its
 * text hanging below-right of it, joined by faint filaments.
 *
 * Edit the words in src/lib/i18n.tsx (`home.web.*`). To move a node, change x/y
 * (in % of the web's box, desktop only). Keep the rule that makes filaments
 * miss the text: every edge runs from a lower-left star UP and to the right
 * (or nearly level), because each node's text sits below-right of its star.
 *
 * Below lg the nodes stack, and the stars zigzag left / right inside a gutter
 * (--g) beside the text column, so the angled filaments never cross any text.
 */
type IdeaNode = {
  /** Bayer-style letter shown above the title. */
  star: string;
  title: TKey;
  body: TKey;
  link?: { to: string; label: TKey };
  x: number;
  y: number;
};

const NODES: IdeaNode[] = [
  { star: "α", title: "home.web.n1.title", body: "home.web.n1.body", x: 1, y: 54 },
  {
    star: "β",
    title: "home.web.n2.title",
    body: "home.web.n2.body",
    link: { to: "/problem-bank", label: "home.web.n2.link" },
    x: 20,
    y: 6,
  },
  {
    star: "γ",
    title: "home.web.n3.title",
    body: "home.web.n3.body",
    link: { to: "/daily-puzzles", label: "home.web.n3.link" },
    x: 39,
    y: 48,
  },
  {
    star: "δ",
    title: "home.web.n4.title",
    body: "home.web.n4.body",
    link: { to: "/quiz", label: "home.web.n4.link" },
    x: 61,
    y: 2,
  },
  {
    star: "ε",
    title: "home.web.n5.title",
    body: "home.web.n5.body",
    link: { to: "/our-contests", label: "home.web.n5.link" },
    x: 77,
    y: 44,
  },
];

/** Starlight gold and a pale champagne, for the filament gradients. */
const GOLD = "#ffc547";
const PALE = "#fef3c7";

/** Filaments between nodes (indices into NODES). */
const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [2, 4],
];

/** Faint background stars with a filament to one node, for depth. */
const STRAYS: { x: number; y: number; to: number }[] = [
  { x: 97, y: 12, to: 4 },
  { x: 7, y: 1, to: 1 },
];

export function IdeaWeb() {
  const { t } = useI18n();
  const [active, setActive] = useState<number | null>(null);

  const touches = (edge: [number, number]) =>
    active !== null && (edge[0] === active || edge[1] === active);
  const linked = (i: number) =>
    active === i || EDGES.some((e) => touches(e) && (e[0] === i || e[1] === i));

  return (
    <div className="relative lg:h-[600px]">
      {/* Filaments (desktop): drawn in % so they follow the node positions.
          Each one is gold where it meets a star and fades to pale starlight
          in the middle; the gradients use the same % coordinates as the
          lines (userSpaceOnUse), so they stay pinned to the stars. */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 hidden h-full w-full overflow-visible lg:block"
      >
        <defs>
          {EDGES.map((edge) => {
            const [a, b] = [NODES[edge[0]], NODES[edge[1]]];
            return (
              <linearGradient
                key={edge.join("-")}
                id={`idea-edge-${edge.join("-")}`}
                gradientUnits="userSpaceOnUse"
                x1={`${a.x}%`}
                y1={`${a.y}%`}
                x2={`${b.x}%`}
                y2={`${b.y}%`}
              >
                <stop offset="0" stopColor={GOLD} stopOpacity="0.9" />
                <stop offset="0.5" stopColor={PALE} stopOpacity="0.45" />
                <stop offset="1" stopColor={GOLD} stopOpacity="0.9" />
              </linearGradient>
            );
          })}
        </defs>
        {STRAYS.map((s) => (
          <g key={`${s.x}-${s.y}`}>
            <line
              x1={`${s.x}%`}
              y1={`${s.y}%`}
              x2={`${NODES[s.to].x}%`}
              y2={`${NODES[s.to].y}%`}
              stroke={PALE}
              strokeOpacity={0.1}
              strokeDasharray="1 7"
              strokeLinecap="round"
            />
            <circle cx={`${s.x}%`} cy={`${s.y}%`} r={1.6} fill={PALE} fillOpacity={0.55} />
          </g>
        ))}
        {EDGES.map((edge) => {
          const [a, b] = [NODES[edge[0]], NODES[edge[1]]];
          const on = touches(edge);
          const coords = {
            x1: `${a.x}%`,
            y1: `${a.y}%`,
            x2: `${b.x}%`,
            y2: `${b.y}%`,
          };
          return (
            <g key={edge.join("-")}>
              {/* Soft glow under a lit filament. */}
              <line
                {...coords}
                stroke={GOLD}
                strokeWidth={5}
                strokeLinecap="round"
                className="transition-[stroke-opacity] duration-500"
                strokeOpacity={on ? 0.08 : 0}
              />
              <line
                {...coords}
                stroke={`url(#idea-edge-${edge.join("-")})`}
                strokeWidth={on ? 1.4 : 1}
                strokeLinecap="round"
                className="transition-[stroke-opacity,stroke-width] duration-500"
                strokeOpacity={on ? 1 : active === null ? 0.42 : 0.14}
              />
            </g>
          );
        })}
      </svg>

      {/* Nodes: a vertical chart on mobile, free-floating stars on desktop. */}
      <ol className="relative space-y-14 [--g:64px] sm:[--g:144px] lg:h-full lg:space-y-0">
        {NODES.map((node, i) => {
          const lit = linked(i);
          const dim = active !== null && !lit;
          // Stacked layout: even stars on the gutter's left, odd on its right.
          const left = i % 2 === 0;
          const next = i < NODES.length - 1 ? ([i, i + 1] as [number, number]) : null;
          return (
            <li
              key={node.title}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              style={
                {
                  "--x": `${node.x}%`,
                  "--y": `${node.y}%`,
                  "--sx": left ? "12px" : "calc(var(--g) - 12px)",
                } as CSSProperties
              }
              className={`relative pl-[calc(var(--g)+12px)] transition-opacity duration-500 lg:absolute lg:top-[var(--y)] lg:left-[var(--x)] lg:w-[21%] lg:pt-7 lg:pl-1 ${
                dim ? "opacity-50" : "opacity-100"
              }`}
            >
              {/* Stacked layout only: a filament to the next star, and a leader to the text. */}
              {next ? (
                <svg
                  aria-hidden="true"
                  className="absolute top-2.5 left-3 h-[calc(100%+3rem)] w-[calc(var(--g)-24px)] overflow-visible lg:hidden"
                >
                  <defs>
                    <linearGradient id={`idea-m-${i}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor={GOLD} stopOpacity="0.9" />
                      <stop offset="0.5" stopColor={PALE} stopOpacity="0.45" />
                      <stop offset="1" stopColor={GOLD} stopOpacity="0.9" />
                    </linearGradient>
                  </defs>
                  <line
                    x1={left ? "0%" : "100%"}
                    y1="0%"
                    x2={left ? "100%" : "0%"}
                    y2="100%"
                    stroke={`url(#idea-m-${i})`}
                    strokeLinecap="round"
                    className="transition-[stroke-opacity] duration-500"
                    strokeOpacity={touches(next) ? 1 : active === null ? 0.5 : 0.16}
                    strokeWidth={1}
                  />
                </svg>
              ) : null}
              <span
                aria-hidden="true"
                className="absolute top-2.5 left-[calc(var(--sx)+9px)] w-[calc(var(--g)-var(--sx)-3px)] border-t border-dashed border-[#ffc547]/20 lg:hidden"
              />
              <AnchorStar lit={lit} delay={i * 0.9} />
              {/* Bayer-style coordinate: letter, hairline, index. */}
              <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] leading-none">
                <span
                  className={`text-[15px] transition-colors duration-300 ${
                    lit ? "text-[#ffc547]" : "text-[#ffc547]/75"
                  }`}
                >
                  {node.star}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-px transition-all duration-500 ${
                    lit ? "w-6 bg-[#ffc547]/60" : "w-4 bg-white/20"
                  }`}
                />
                <span className="text-[10.5px] tracking-[0.22em] text-baby-blue/55">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </p>
              <h3
                className={`mt-2.5 text-lg font-semibold tracking-[-0.02em] text-balance transition-colors duration-300 ${
                  active === i ? "text-primary" : "text-foreground"
                }`}
              >
                {t(node.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                {t(node.body)}
              </p>
              {node.link ? (
                <Link
                  to={node.link.to}
                  className="group mt-3 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-baby-blue/85 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:outline-none"
                >
                  {t(node.link.label)}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * The star a node hangs from: a warm gold core, a soft gold halo, faint
 * diffraction spikes, and a ring when lit.
 */
function AnchorStar({ lit, delay }: { lit: boolean; delay: number }) {
  const centred = "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2";
  return (
    <span
      aria-hidden="true"
      className="absolute top-2.5 left-[var(--sx)] -translate-x-1/2 -translate-y-1/2 lg:top-0 lg:left-0"
    >
      <span
        className={`${centred} size-12 rounded-full bg-[radial-gradient(closest-side,rgba(255,197,71,0.3),rgba(255,197,71,0.07)_55%,transparent)] transition-[opacity,scale] duration-500 ${
          lit ? "scale-125 opacity-100" : "scale-100 opacity-70"
        }`}
      />
      <span
        className={`${centred} h-px w-7 bg-[linear-gradient(90deg,transparent,rgba(255,231,166,0.85),transparent)] transition-opacity duration-500 ${
          lit ? "opacity-100" : "opacity-45"
        }`}
      />
      <span
        className={`${centred} h-7 w-px bg-[linear-gradient(180deg,transparent,rgba(255,231,166,0.85),transparent)] transition-opacity duration-500 ${
          lit ? "opacity-100" : "opacity-45"
        }`}
      />
      <span
        className={`${centred} size-7 rounded-full border transition-all duration-500 ${
          lit
            ? "scale-100 border-[#ffc547]/55 opacity-100"
            : "scale-50 border-transparent opacity-0"
        }`}
      />
      <span
        className="twinkle relative block size-2 rounded-full bg-[#fff3d0]"
        style={
          {
            "--o": 1,
            "--d": "6s",
            "--delay": `${delay}s`,
            boxShadow: lit
              ? "0 0 0 1px rgba(255,197,71,0.55), 0 0 12px 3px var(--gold-glow), 0 0 30px 6px var(--gold-glow-soft)"
              : "0 0 8px 2px var(--gold-glow), 0 0 18px 3px var(--gold-glow-soft)",
          } as CSSProperties
        }
      />
    </span>
  );
}
