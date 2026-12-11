"use client";

import { LanguageSwitch } from "@/components/language-switch";
import { useLang } from "@/components/lang-provider";
import { site } from "@/lib/site";

export function SiteHeader() {
  const { t } = useLang();
  const labels: Record<string, string> = {
    "#about": t.nav.about,
    "#projects": t.nav.projects,
    "#contact": t.nav.contact,
  };
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-black/55 p-1.5 ring-1 ring-white/10 backdrop-blur-xl">
        <a
          href="#top"
          className="px-4 font-display text-base font-bold tracking-tight"
        >
          uğur
        </a>
        <nav className="flex items-center">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
            >
              {labels[item.href] ?? item.label}
            </a>
          ))}
        </nav>
        <LanguageSwitch />
      </div>
    </header>
  );
}
