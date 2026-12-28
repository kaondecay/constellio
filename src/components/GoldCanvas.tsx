/**
 * The gold accents (sun, hero badge and button) are painted on canvases:
 * Samsung Internet's forced dark mode turns CSS gold red-brown, but leaves
 * canvas pixels alone.
 */
import { useCallback, useEffect, useRef, useState } from "react";

export type Paint = (
  ctx: CanvasRenderingContext2D,
  /** CSS size of the canvas, and device pixels per CSS pixel (for shadows). */
  size: { w: number; h: number; scale: number; canvas: HTMLCanvasElement },
) => void;

/** Largest backing-store side, so a supersampled canvas stays cheap. */
const MAX_SIDE = 2048;

/**
 * Keeps a canvas painted at device resolution: on mount, on resize or zoom,
 * once web fonts arrive, and whenever `draw` changes. `supersample` adds
 * resolution for canvases that are scaled up by a transform.
 */
export function useCanvasPaint(draw: Paint, supersample = 1) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  const [painted, setPainted] = useState(false);

  const paint = useCallback(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    // Layout size: unaffected by transforms.
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    if (!w || !h) return;
    const dpr = window.devicePixelRatio || 1;
    const scale = Math.max(dpr, Math.min(dpr * supersample, MAX_SIDE / Math.max(w, h)));
    const bw = Math.round(w * scale);
    const bh = Math.round(h * scale);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, bw, bh);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    drawRef.current(ctx, { w, h, scale, canvas });
    setPainted(true);
  }, [supersample]);

  useEffect(() => {
    drawRef.current = draw;
    paint();
  }, [draw, paint]);

  useEffect(() => {
    const observer = new ResizeObserver(paint);
    if (ref.current) observer.observe(ref.current);
    window.addEventListener("resize", paint);
    void document.fonts.ready.then(paint);
    document.fonts.addEventListener("loadingdone", paint);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", paint);
      document.fonts.removeEventListener("loadingdone", paint);
    };
  }, [paint]);

  return { ref, paint, painted };
}

/** A pill (fully rounded rectangle) path. */
export function pill(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const r = h / 2;
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** An element's text as drawn: its own font, spacing and case, centred on its box. */
export function paintText(
  ctx: CanvasRenderingContext2D,
  el: HTMLElement,
  dx: number,
  dy: number,
  color: string,
) {
  const style = getComputedStyle(el);
  let text = el.textContent ?? "";
  if (style.textTransform === "uppercase") {
    text = text.toLocaleUpperCase(document.documentElement.lang || undefined);
  }
  ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  if ("letterSpacing" in ctx) {
    ctx.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
  }
  ctx.fillStyle = color;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  const m = ctx.measureText(text);
  const ascent = m.fontBoundingBoxAscent;
  const descent = m.fontBoundingBoxDescent;
  ctx.fillText(
    text,
    dx + el.offsetLeft,
    dy + el.offsetTop + (el.offsetHeight - ascent - descent) / 2 + ascent,
  );
}
