/**
 * The Constellio wordmark in the original Madelyn script.
 *
 * The ice-blue glows are the exact text-shadows the site used before the
 * redesign (nav and hero), restored from git history.
 */
const GLOW = {
  // Original navbar glow.
  nav: "0 0 12px oklch(0.85 0.09 235 / 0.55), 0 0 34px oklch(0.72 0.12 240 / 0.35)",
  // Original hero glow.
  hero: "0 0 16px oklch(0.9 0.07 225 / 0.7), 0 0 40px oklch(0.85 0.09 228 / 0.55), 0 0 90px oklch(0.78 0.11 232 / 0.4), 0 0 160px oklch(0.72 0.12 235 / 0.28)",
} as const;

const ICE = "oklch(0.9 0.07 235)";

export function Wordmark({
  variant = "nav",
  className = "",
}: {
  /** nav: navbar brand · hero: large glowing signature · sun: white, tilted, on the sun. */
  variant?: "nav" | "hero" | "sun";
  className?: string;
}) {
  if (variant === "sun") {
    return (
      <span
        className={`inline-block -rotate-12 font-[family-name:var(--font-script)] leading-none whitespace-nowrap text-white ${className}`}
        style={{
          textShadow:
            "0 1px 2px oklch(0.35 0.11 50 / 0.85), 0 0 8px oklch(0.45 0.13 52 / 0.65), 0 0 22px oklch(0.97 0.05 90 / 0.25)",
        }}
      >
        Constellio
      </span>
    );
  }
  return (
    <span
      className={`font-[family-name:var(--font-script)] leading-none whitespace-nowrap ${className}`}
      style={{ color: ICE, textShadow: GLOW[variant] }}
    >
      Constellio
    </span>
  );
}
