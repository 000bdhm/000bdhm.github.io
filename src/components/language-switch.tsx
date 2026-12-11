"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/lang-provider";
import type { Lang } from "@/lib/copy";

// Inline SVG flags: emoji flags do not render on Windows.
function UKFlag() {
  return (
    <svg viewBox="0 0 60 40" className="size-full" aria-hidden>
      <clipPath id="uk-s"><path d="M0,0 v40 h60 v-40 z" /></clipPath>
      <clipPath id="uk-t"><path d="M30,20 h30 v20 z v20 h-30 z h-30 v-20 z v-20 h30 z" /></clipPath>
      <g clipPath="url(#uk-s)">
        <path d="M0,0 v40 h60 v-40 z" fill="#012169" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="8" />
        <path d="M0,0 L60,40 M60,0 L0,40" clipPath="url(#uk-t)" stroke="#C8102E" strokeWidth="5" />
        <path d="M30,0 v40 M0,20 h60" stroke="#fff" strokeWidth="12" />
        <path d="M30,0 v40 M0,20 h60" stroke="#C8102E" strokeWidth="7" />
      </g>
    </svg>
  );
}

function TRFlag() {
  return (
    <svg viewBox="0 0 30 20" className="size-full" aria-hidden>
      <rect width="30" height="20" fill="#E30A17" />
      <circle cx="11" cy="10" r="5" fill="#fff" />
      <circle cx="12.4" cy="10" r="4" fill="#E30A17" />
      <polygon points="18.80,10.00 17.05,10.62 17.00,12.47 15.88,11.00 14.10,11.53 15.15,10.00 14.10,8.47 15.88,9.00 17.00,7.53 17.05,9.38" fill="#fff" />
    </svg>
  );
}

const options: { lang: Lang; code: string; label: string; Flag: () => React.JSX.Element }[] = [
  { lang: "en", code: "EN", label: "English", Flag: UKFlag },
  { lang: "tr", code: "TR", label: "Türkçe", Flag: TRFlag },
];

export function LanguageSwitch() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.lang === lang) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative ml-1">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.label}`}
        className="flex h-9 items-center gap-2 rounded-full bg-white/[0.07] pl-3 pr-2.5 text-sm transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        <span className="block h-4 w-6 overflow-hidden rounded-[3px]">
          <current.Flag />
        </span>
        <span className="font-medium">{current.code}</span>
        <ChevronDown
          className={`size-3.5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute right-0 top-[calc(100%+0.5rem)] min-w-40 overflow-hidden rounded-2xl bg-black/80 p-1.5 ring-1 ring-white/10 backdrop-blur-xl"
        >
          {options.map(({ lang: code, code: short, label, Flag }) => {
            const active = lang === code;
            return (
              <li key={code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    setLang(code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-white/10 ${
                    active ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <span className="block h-4 w-6 overflow-hidden rounded-[3px]">
                    <Flag />
                  </span>
                  <span className="font-medium">{short}</span>
                  <span className="flex-1 text-xs opacity-70">{label}</span>
                  {active && <Check className="size-3.5" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
