"use client";

import { useRef } from "react";

const base =
  "block select-none text-[clamp(5rem,27vw,20rem)] font-semibold leading-[0.82] tracking-[-0.04em]";

export function HeroTitle({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div ref={ref} onPointerMove={move} className="spot relative w-full">
      <h1 className={`${base} text-transparent [-webkit-text-stroke:2px_#fff]`}>
        {name}
      </h1>
      <span
        aria-hidden
        className={`${base} spot-fill pointer-events-none absolute inset-0 text-signal`}
      >
        {name}
      </span>
    </div>
  );
}
