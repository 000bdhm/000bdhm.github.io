"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const ROWS = 4; // rows of squares
const PAD = 28; // inner padding, px (matches the card's p-7 so dots line up with the text)
const GAP = 6; // gap between squares, px
const TARGET = 22; // preferred square size, px
const MAX_GROW = 0.15; // max extra scale on hover; small enough that neighbours never touch
const REACH = 110; // ripple radius around the cursor, px
const BASE = 0.12; // resting opacity of a square
const FADE_FROM = 0.4; // fraction of the height where the bottom fade starts
const SPOT = 560; // spotlight diameter, px

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

/**
 * Size-aware grid of squares, drawn on a single canvas so hovering stays smooth.
 * It fills its positioned parent's width with whole squares and rebuilds when the
 * parent resizes. On hover the squares ripple around the cursor (the cursor is
 * eased, not snapped) and a soft spotlight follows it.
 */
export function DotGrid({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const spot = spotRef.current;
    const card = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !spot || !card || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = window.matchMedia("(hover: hover)").matches;

    let w = 0;
    let h = 0;
    let size = 0;
    let cols = 0;
    let raf = 0;
    let last = 0;
    let inside = false;
    let strength = 0; // 0..1, eases in and out
    let px = 0; // target cursor position (relative to the card)
    let py = 0;
    let sx = 0; // eased cursor position
    let sy = 0;

    const draw = () => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < cols; c++) {
          const x = PAD + c * (size + GAP);
          const y = PAD + r * (size + GAP);
          const cx = x + size / 2;
          const cy = y + size / 2;
          const fade = 1 - clamp((cy / h - FADE_FROM) / (1 - FADE_FROM));
          const k =
            strength > 0.001
              ? strength * clamp(1 - Math.hypot(cx - sx, cy - sy) / REACH)
              : 0;
          const s = size * (1 + k * MAX_GROW);
          ctx.fillStyle = `rgba(57,211,83,${((BASE + k * 0.85) * fade).toFixed(3)})`;
          ctx.beginPath();
          if (typeof ctx.roundRect === "function") {
            ctx.roundRect(x + (size - s) / 2, y + (size - s) / 2, s, s, 3);
          } else {
            ctx.rect(x + (size - s) / 2, y + (size - s) / 2, s, s);
          }
          ctx.fill();
        }
      }
    };

    const layout = () => {
      w = card.clientWidth;
      const inner = w - PAD * 2;
      if (inner <= 0) return;
      cols = Math.max(4, Math.round((inner + GAP) / (TARGET + GAP)));
      size = (inner - (cols - 1) * GAP) / cols; // exact fit, nothing is cut off
      h = PAD * 2 + ROWS * size + (ROWS - 1) * GAP;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      strength += ((inside ? 1 : 0) - strength) * Math.min(1, dt * 10);
      const a = Math.min(1, dt * 22);
      sx += (px - sx) * a;
      sy += (py - sy) * a;
      spot.style.opacity = strength.toFixed(3);
      spot.style.transform = `translate3d(${(sx - SPOT / 2).toFixed(1)}px,${(sy - SPOT / 2).toFixed(1)}px,0)`;
      if (inside || strength > 0.01) {
        draw();
        raf = requestAnimationFrame(frame);
      } else {
        raf = 0;
        strength = 0;
        spot.style.opacity = "0";
        draw(); // settle back to the resting state
      }
    };
    const kick = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const place = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
    };
    const enter = (e: PointerEvent) => {
      place(e);
      sx = px;
      sy = py;
      inside = true;
      kick();
    };
    const move = (e: PointerEvent) => {
      place(e);
      inside = true;
      kick();
    };
    const leave = () => {
      inside = false;
      kick();
    };

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(card);

    if (canHover && !reduce) {
      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      {/* cursor spotlight: moved with a transform, so it never repaints */}
      <div
        ref={spotRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 -z-10 size-[560px] rounded-full opacity-0 will-change-transform [background:radial-gradient(closest-side,rgba(57,211,83,0.14),transparent)]"
      />
      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn("pointer-events-none absolute left-0 top-0 -z-10", className)}
      />
    </>
  );
}
