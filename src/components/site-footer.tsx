"use client";

import { useLang } from "@/components/lang-provider";

export function SiteFooter() {
  const { t } = useLang();
  return (
    <footer>
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-end gap-4 px-6 py-8 text-sm text-muted-foreground md:px-10">
        <a
          href="#top"
          className="rounded-full px-4 py-2 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-foreground"
        >
          {t.footer.top}
        </a>
      </div>
    </footer>
  );
}
