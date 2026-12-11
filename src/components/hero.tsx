"use client";

import { ArrowDown } from "lucide-react";
import { Contributions } from "@/components/contributions";
import { LocalTime } from "@/components/live";
import { useLang } from "@/components/lang-provider";
import { site } from "@/lib/site";

const pill =
  "rounded-full bg-black/30 px-4 py-2 text-sm text-foreground/80 ring-1 ring-white/10 backdrop-blur";

export function Hero() {
  const { t } = useLang();
  const headline = t.hero.headline(site.name);
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      <Contributions />

      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-6 pb-6 pt-24 md:px-10 md:pt-28">
        <div className="flex flex-1 flex-col justify-center gap-8 py-6">
          <div className="hero-copy">
          <h1
            aria-label={headline}
            className="max-w-[9.5em] text-balance font-display text-4xl font-medium leading-[1.04] tracking-[-0.025em] text-foreground md:text-6xl lg:text-[4rem]"
          >
            {headline.split(" ").map((word, i) => (
              <span key={i} aria-hidden>
                <span
                  className="hero-letter inline-block"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  {word}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[34ch] text-pretty text-lg leading-relaxed text-foreground/80 md:text-xl">
            {t.hero.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              {t.hero.cta}
              <ArrowDown className="size-4" />
            </a>
          </div>
          </div>

        </div>

        <ul className="flex flex-wrap gap-2">
          <li className={pill}>
            {site.location}, <LocalTime />
          </li>
        </ul>
      </div>
    </section>
  );
}
