import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Fade-up on scroll, done with CSS only. Content is visible by default, so the
 * page still shows when JavaScript or the animation is not available.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const style = {
    "--reveal-delay": `${Math.round(delay * 60)}%`,
  } as CSSProperties;

  return (
    <div className={cn("reveal", className)} style={style}>
      {children}
    </div>
  );
}
