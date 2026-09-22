import { useMemo } from "react";

type StarfieldProps = {
  variant?: "home" | "uniform";
};

function random(index: number, salt: number) {
  const value = Math.sin((index + 1) * salt) * 43758.5453;
  return value - Math.floor(value);
}

export function Starfield({ variant = "uniform" }: StarfieldProps) {
  const stars = useMemo(() => {
    const count = variant === "home" ? 270 : 180;

    return Array.from({ length: count }, (_, index) => {
      let left = random(index, 12.9898) * 100;
      let top = random(index, 78.233) * 100;

      if (variant === "home" && index >= 190) {
        const candidateLeft = random(index, 34.731) * 100;
        const candidateTop = random(index, 91.417) * 100;
        const firstDistance = Math.hypot((left - 50) / 50, (top - 50) / 50);
        const secondDistance = Math.hypot(
          (candidateLeft - 50) / 50,
          (candidateTop - 50) / 50,
        );

        if (secondDistance > firstDistance) {
          left = candidateLeft;
          top = candidateTop;
        }
      }

      const brightness = random(index, 3.14159);
      const sizeSeed = random(index, 45.164);
      const size = 1.1 + Math.pow(sizeSeed, 2.4) * 4.2;

      return {
        left: Number(left.toFixed(4)),
        top: Number(top.toFixed(4)),
        size: Number(size.toFixed(3)),
        opacity: Number((0.2 + brightness * 0.42).toFixed(3)),
        delay: Number((random(index, 62.31) * 7).toFixed(3)),
      };
    });
  }, [variant]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {stars.map((star, index) => (
        <span
          key={index}
          className="absolute rounded-full motion-safe:animate-[pulse_7s_ease-in-out_infinite]"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
            background:
              "radial-gradient(circle, oklch(0.98 0.035 88) 0 24%, var(--star-warm) 45%, transparent 74%)",
            filter: "drop-shadow(0 0 4px var(--gold-glow-soft))",
          }}
        />
      ))}
    </div>
  );
}