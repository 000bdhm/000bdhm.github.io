"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Props = {
  seed?: number;
  cell?: number;
  focus?: [number, number];
  /** Focus point used below 768px wide. */
  focusSm?: [number, number];
  radiusSm?: number;
  radius?: number;
  /** Largest dot radius as a fraction of the cell. Above ~0.5 neighbouring dots merge into a solid mass. */
  dot?: number;
  /** "always" animates while on screen; "hover" only wakes when the parent is touched. */
  mode?: "always" | "hover";
  className?: string;
};

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

export function Halftone({
  seed = 0,
  cell = 12,
  focus = [0.5, 0.5],
  focusSm,
  radiusSm,
  radius = 0.6,
  dot = 0.52,
  mode = "always",
  className,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const host = (mode === "hover" ? canvas.parentElement : window) as EventTarget;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const fx = small && focusSm ? focusSm[0] : focus[0];
    const fy = small && focusSm ? focusSm[1] : focus[1];
    const rad0 = small && radiusSm ? radiusSm : radius;
    const s = seed * 7.13;
    let w = 0, h = 0, t = seed * 9, raf = 0, last = 0;
    let visible = true, inside = false, strength = 0, mx = 0, my = 0;

    const draw = () => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ecece8";
      ctx.beginPath();
      const aspect = w / h;
      for (let r = 0; r * cell < h + cell; r++) {
        for (let c = 0; c * cell < w + cell; c++) {
          const x = (c + 0.5 + (r & 1) * 0.5) * cell;
          const y = (r + 0.5) * cell;
          const u = (x / w) * 3.2, v = (y / h) * 3.2;
          const n =
            (Math.sin(u * 1.7 + t * 0.5 + s) +
              Math.sin(v * 2.1 - t * 0.4 + s * 1.3) +
              Math.sin((u + v) * 1.3 + t * 0.3) +
              Math.sin(Math.hypot(u - 1.6, v - 1.6) * 2.4 - t * 0.6 + s) +
              4) / 8;
          const d = Math.hypot((x / w - fx) * aspect, y / h - fy);
          let f = n * clamp(1 - d / rad0) ** 0.8;
          if (strength > 0.01) f += strength * clamp(1 - Math.hypot(x - mx, y - my) / 170) ** 2 * 0.9;
          const rad = cell * dot * clamp((f - 0.06) * 2.4);
          if (rad > 0.4) {
            ctx.moveTo(x + rad, y);
            ctx.arc(x, y, rad, 0, Math.PI * 2);
          }
        }
      }
      ctx.fill();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      strength += ((inside ? 1 : 0) - strength) * Math.min(1, dt * 6);
      t += dt * (mode === "always" ? 0.9 : 0.2 + strength * 1.4);
      draw();
      const keep = mode === "always" ? visible : inside || strength > 0.01;
      raf = keep ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => {
      if (raf || reduce) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      const b = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = b.width;
      h = b.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const move = (e: Event) => {
      const p = e as PointerEvent;
      const b = canvas.getBoundingClientRect();
      mx = p.clientX - b.left;
      my = p.clientY - b.top;
      inside = mx >= 0 && my >= 0 && mx <= b.width && my <= b.height;
      if (inside) kick();
    };
    const leave = () => {
      inside = false;
      kick();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && mode === "always") kick();
    });
    io.observe(canvas);
    host.addEventListener("pointermove", move);
    if (mode === "hover") host.addEventListener("pointerleave", leave);
    resize();
    if (mode === "always") kick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [seed, cell, focus[0], focus[1], focusSm?.[0], focusSm?.[1], radius, radiusSm, dot, mode]);

  return <canvas ref={ref} aria-hidden className={cn("absolute inset-0 size-full", className)} />;
}
