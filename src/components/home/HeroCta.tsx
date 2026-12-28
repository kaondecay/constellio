/**
 * The hero's gold button and its "1500+ problems" sticker, painted on
 * canvases (see GoldCanvas.tsx). The DOM text stays in place, invisible once
 * painted: it sizes the pills, names the link for screen readers, follows the
 * language, and tells the canvas what to write and where.
 */
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

import { paintText, pill, useCanvasPaint, type Paint } from "@/components/GoldCanvas";
import { useI18n } from "@/lib/i18n";

/** Room around each canvas for its glow. */
const BUTTON_BLEED = 60;
const BADGE_BLEED = 24;
const HOVER_MS = 300;

/** A box-shadow around a pill: only the part outside it, as CSS draws it. */
function halo(
  ctx: CanvasRenderingContext2D,
  box: { x: number; y: number; w: number; h: number },
  blur: number,
  color: string,
  scale: number,
) {
  ctx.save();
  const shape = new Path2D();
  const r = box.h / 2;
  shape.arc(box.x + r, box.y + r, r, Math.PI / 2, Math.PI * 1.5);
  shape.arc(box.x + box.w - r, box.y + r, r, -Math.PI / 2, Math.PI / 2);
  shape.closePath();
  const outside = new Path2D();
  outside.rect(box.x - 100, box.y - 100, box.w + 200, box.h + 200);
  outside.addPath(shape);
  ctx.clip(outside, "evenodd");
  ctx.shadowBlur = blur * scale;
  ctx.shadowColor = color;
  ctx.fillStyle = "#000";
  ctx.fill(shape);
  ctx.restore();
}

const mix = (a: number, b: number, p: number) => a + (b - a) * p;

export function HeroCta() {
  const { t } = useI18n();
  const label = t("home.hero.ctaProblems");
  const badge = t("home.hero.badge");

  const textRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const badgeTextRef = useRef<HTMLSpanElement>(null);
  const glintRef = useRef<HTMLSpanElement>(null);
  /** Hover / press progress, 0 to 1. */
  const hover = useRef(0);
  const frame = useRef(0);

  const drawButton = useCallback<Paint>(
    (ctx, { w, h, scale }) => {
      const text = textRef.current;
      const arrow = arrowRef.current;
      // `label` is read from the DOM; listed so a language switch repaints.
      if (!text || !arrow || !label) return;
      const p = hover.current;
      const box = {
        x: BUTTON_BLEED,
        y: BUTTON_BLEED,
        w: w - 2 * BUTTON_BLEED,
        h: h - 2 * BUTTON_BLEED,
      };
      halo(ctx, box, mix(26, 38, p), `rgba(255,197,71,${mix(0.18, 0.3, p)})`, scale);

      const fill = ctx.createLinearGradient(0, box.y, 0, box.y + box.h);
      fill.addColorStop(0, `rgba(255,213,120,${mix(0.2, 0.28, p)})`);
      fill.addColorStop(1, `rgba(255,197,71,${mix(0.07, 0.12, p)})`);
      ctx.beginPath();
      pill(ctx, box.x, box.y, box.w, box.h);
      ctx.fillStyle = fill;
      ctx.fill();

      // Inner highlight along the upper edge.
      ctx.save();
      ctx.beginPath();
      pill(ctx, box.x + 1, box.y + 1, box.w - 2, box.h - 2);
      ctx.clip();
      ctx.beginPath();
      ctx.rect(box.x, box.y, box.w, box.h);
      pill(ctx, box.x + 1, box.y + 2, box.w - 2, box.h - 2);
      ctx.fillStyle = `rgba(255,236,180,${mix(0.32, 0.45, p)})`;
      ctx.fill("evenodd");
      ctx.restore();

      ctx.beginPath();
      pill(ctx, box.x + 0.5, box.y + 0.5, box.w - 1, box.h - 1);
      ctx.strokeStyle = `rgba(255,197,71,${mix(0.55, 0.9, p)})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Offsets are from the link's padding box, inside its 1px border.
      const origin = BUTTON_BLEED + 1;
      paintText(ctx, text, origin, origin, "#ffc547");

      // The ArrowRight icon (24-unit grid), sliding 2px on hover.
      ctx.save();
      ctx.translate(origin + arrow.offsetLeft + 2 * p, origin + arrow.offsetTop);
      ctx.scale(arrow.offsetWidth / 24, arrow.offsetWidth / 24);
      ctx.strokeStyle = "#ffc547";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke(new Path2D("M5 12h14M12 5l7 7-7 7"));
      ctx.restore();
    },
    [label],
  );

  const drawBadge = useCallback<Paint>(
    (ctx, { w, h, scale }) => {
      const text = badgeTextRef.current;
      const glint = glintRef.current;
      if (!text || !glint || !badge) return;
      const box = {
        x: BADGE_BLEED,
        y: BADGE_BLEED,
        w: w - 2 * BADGE_BLEED,
        h: h - 2 * BADGE_BLEED,
      };
      halo(ctx, box, 14, "rgba(255,197,71,0.5)", scale);
      // The dark 1.5px edge that lifts it off the button.
      ctx.beginPath();
      pill(ctx, box.x - 1.5, box.y - 1.5, box.w + 3, box.h + 3);
      ctx.fillStyle = "#0b0d17";
      ctx.fill();

      // CSS `linear-gradient(135deg, …)` for this box.
      const half = (box.w + box.h) / (2 * Math.SQRT2);
      const cx = box.x + box.w / 2;
      const cy = box.y + box.h / 2;
      const d = half / Math.SQRT2;
      const fill = ctx.createLinearGradient(cx - d, cy - d, cx + d, cy + d);
      fill.addColorStop(0, "#ffe7a6");
      fill.addColorStop(0.6, "#ffc547");
      fill.addColorStop(1, "#f3a92c");
      ctx.beginPath();
      pill(ctx, box.x, box.y, box.w, box.h);
      ctx.fillStyle = fill;
      ctx.fill();

      paintText(ctx, text, BADGE_BLEED, BADGE_BLEED, "#1a1300");

      // Four-point glint (12-unit grid).
      ctx.save();
      ctx.translate(BADGE_BLEED + glint.offsetLeft, BADGE_BLEED + glint.offsetTop);
      ctx.scale(glint.offsetWidth / 12, glint.offsetHeight / 12);
      ctx.fillStyle = "#1a1300";
      ctx.fill(
        new Path2D(
          "M6 0C6.4 4.2 7.8 5.6 12 6C7.8 6.4 6.4 7.8 6 12C5.6 7.8 4.2 6.4 0 6C4.2 5.6 5.6 4.2 6 0Z",
        ),
      );
      ctx.restore();
    },
    [badge],
  );

  const button = useCanvasPaint(drawButton);
  const sticker = useCanvasPaint(drawBadge);
  const { paint } = button;

  const fade = useCallback(
    (to: number) => {
      cancelAnimationFrame(frame.current);
      const from = hover.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let start: number | null = null;
      const step = (now: number) => {
        start ??= now;
        const k = reduced ? 1 : Math.min(1, (now - start) / HOVER_MS);
        hover.current = mix(from, to, k * (2 - k));
        paint();
        if (k < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [paint],
  );
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const hide = button.painted ? "opacity-0" : "";

  return (
    <Link
      to="/problem-bank"
      onPointerEnter={() => fade(1)}
      onPointerLeave={() => fade(0)}
      onPointerDown={() => fade(1)}
      onPointerCancel={() => fade(0)}
      onFocus={() => fade(1)}
      onBlur={() => fade(0)}
      // The CSS paint stands in until the canvas is ready (and without JS).
      className={`group relative inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold text-[#ffc547] focus-visible:ring-2 focus-visible:ring-[#ffc547]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
        button.painted ? "border-transparent" : "border-[#ffc547]/55 bg-[#ffc547]/10"
      }`}
    >
      <canvas
        ref={button.ref}
        aria-hidden="true"
        className="pointer-events-none absolute max-w-none"
        style={{
          left: -BUTTON_BLEED - 1,
          top: -BUTTON_BLEED - 1,
          width: `calc(100% + ${2 * BUTTON_BLEED + 2}px)`,
          height: `calc(100% + ${2 * BUTTON_BLEED + 2}px)`,
        }}
      />
      <span ref={textRef} className={hide}>
        {label}
      </span>
      <span ref={arrowRef} className={`flex ${hide}`}>
        <ArrowRight size={16} />
      </span>
      {/* "NEW!"-style sticker hanging off the button's lower edge, in the
          same gold as the button. Out of flow, so the row's gap-y-6 leaves
          room for it when the links wrap on narrow screens. */}
      <span
        className={`pointer-events-none absolute right-4 -bottom-3 z-10 inline-flex -rotate-3 items-center gap-1 rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[9.5px] leading-4 font-bold tracking-[0.12em] whitespace-nowrap text-[#1a1300] uppercase transition-transform duration-300 group-hover:-rotate-6 ${
          sticker.painted ? "" : "bg-[#ffc547]"
        }`}
      >
        <canvas
          ref={sticker.ref}
          aria-hidden="true"
          className="pointer-events-none absolute max-w-none"
          style={{
            left: -BADGE_BLEED,
            top: -BADGE_BLEED,
            width: `calc(100% + ${2 * BADGE_BLEED}px)`,
            height: `calc(100% + ${2 * BADGE_BLEED}px)`,
          }}
        />
        <span
          ref={glintRef}
          aria-hidden="true"
          className={`size-2 rounded-full ${sticker.painted ? "opacity-0" : "bg-[#1a1300]"}`}
        />
        <span ref={badgeTextRef} className={sticker.painted ? "opacity-0" : ""}>
          {badge}
        </span>
      </span>
    </Link>
  );
}
