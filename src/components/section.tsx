import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  children,
  bleed = false,
  className,
}: {
  id: string;
  title: ReactNode;
  children: ReactNode;
  /** Let the content run edge to edge; it handles its own side padding. */
  bleed?: boolean;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-16 md:py-24", className)}>
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <h2 className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-extrabold leading-[0.9] tracking-[-0.035em]">
          {title}
        </h2>
      </div>
      {bleed ? (
        <div className="mt-10 md:mt-14">{children}</div>
      ) : (
        <div className="mx-auto mt-10 w-full max-w-[1280px] px-6 md:mt-14 md:px-10">
          {children}
        </div>
      )}
    </section>
  );
}
