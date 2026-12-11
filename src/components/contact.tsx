"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { useLang } from "@/components/lang-provider";
import { site } from "@/lib/site";

const action =
  "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <div className="border-t border-white/10 pt-10">
      <a
        href={`mailto:${site.email}`}
        className="block break-words font-display text-[clamp(2rem,7.5vw,6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] transition-colors hover:text-muted-foreground focus-visible:text-muted-foreground focus-visible:outline-none"
      >
        {site.email}
      </a>

      <div className="mt-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={copy}
            className={`${action} bg-foreground text-background hover:bg-foreground/85`}
          >
            {copied ? (
              <Check className="size-4" />
            ) : (
              <Copy className="size-4" />
            )}
            <span aria-live="polite">
              {copied ? t.contact.copied : t.contact.copy}
            </span>
          </button>

          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className={`${action} text-muted-foreground ring-1 ring-white/15 hover:bg-white/10 hover:text-foreground`}
            >
              {social.label}
              <ArrowUpRight className="size-3.5" />
            </a>
          ))}
      </div>
    </div>
  );
}
