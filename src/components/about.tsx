"use client";

import { DotGrid } from "@/components/dot-grid";
import { useLang } from "@/components/lang-provider";
import { Reveal } from "@/components/reveal";

export function About() {
  const { t } = useLang();
  const principles = t.about.principles;
  const { before, highlight, after } = t.about.lead;
  return (
    <div>
      <Reveal>
        <p className="max-w-[26em] text-balance font-display text-[clamp(1.5rem,3.4vw,2.6rem)] font-medium leading-[1.2] tracking-[-0.02em]">
          {before}
          <span className="text-[#39d353]">{highlight}</span>
          {after}
        </p>
      </Reveal>
      <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3">
        {principles.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.12} className="h-full">
            <div className="relative isolate h-full overflow-hidden rounded-3xl bg-card p-7 pt-[168px]">
              <DotGrid />
              <h3 className="font-display text-xl font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
