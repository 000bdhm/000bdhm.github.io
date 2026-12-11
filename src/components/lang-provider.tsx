"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { LANG_KEY, detectLang, dictionary, type Lang } from "@/lib/copy";

type Dict = (typeof dictionary)["en"];
type Ctx = { lang: Lang; setLang: (lang: Lang) => void; t: Dict };

const LangContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: dictionary.en,
});

export function LangProvider({ children }: { children: ReactNode }) {
  // Always start in English (matches the static HTML), then switch after mount.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    setLangState(detectLang());
  }, []);

  useEffect(() => {
    const t = dictionary[lang];
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.meta.description);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {}
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang, t: dictionary[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

/** Inline translated text for server components, e.g. <Tr path="about.title" />. */
export function Tr({ path }: { path: string }) {
  const { t } = useLang();
  const value = path
    .split(".")
    .reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], t);
  return <>{typeof value === "string" ? value : ""}</>;
}
