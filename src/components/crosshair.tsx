"use client";

import { useEffect, useRef } from "react";

export function Crosshair() {
  const v = useRef<HTMLDivElement>(null);
  const h = useRef<HTMLDivElement>(null);
  const r = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ok = matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!ok) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!v.current || !h.current || !r.current) return;
        v.current.style.transform = `translateX(${e.clientX}px)`;
        h.current.style.transform = `translateY(${e.clientY}px)`;
        const pad = (n: number) => String(Math.round(n)).padStart(4, "0");
        r.current.textContent = `x ${pad(e.clientX)}  y ${pad(e.clientY + window.scrollY)}`;
        r.current.style.opacity = "1";
      });
    };
    addEventListener("pointermove", move);
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 hidden [@media(pointer:fine)]:block">
      <div ref={v} className="absolute left-0 top-0 h-full w-px bg-signal/30" />
      <div ref={h} className="absolute left-0 top-0 h-px w-full bg-signal/30" />
      <div ref={r} className="absolute bottom-4 right-5 bg-background px-2 py-1 font-mono text-[11px] text-signal opacity-0 transition-opacity" />
    </div>
  );
}
