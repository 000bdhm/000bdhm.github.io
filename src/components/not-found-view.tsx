import { ArrowLeft } from "lucide-react";

/** Shared markup for the 404 page and the `/404` route. Always English. */
export function NotFoundView() {
  return (
    <main className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <h1 className="font-display text-[clamp(4rem,18vw,12rem)] font-extrabold leading-[0.85] tracking-[-0.045em]">
          404
        </h1>

        <h2 className="mt-8 max-w-[24ch] text-balance font-display text-2xl font-medium tracking-[-0.02em] md:text-4xl">
          This page does not exist.
        </h2>

        <p className="mt-4 max-w-[42ch] text-pretty text-base leading-relaxed text-foreground/70 md:text-lg">
          The link may be old, or the address has a typo.
        </p>

        <a
          href="/"
          className="mt-10 inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to the site
        </a>
      </div>
    </main>
  );
}
