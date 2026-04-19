"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { Lang } from "@/lib/i18n";

interface LangContextValue {
  lang: Lang;
  toggleLang: () => void;
}

const LangContext = createContext<LangContextValue>({ lang: "en", toggleLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  function toggleLang() {
    setLang((l) => (l === "en" ? "ar" : "en"));
  }
  return (
    <LangContext.Provider value={{ lang, toggleLang }}>
      <div dir={lang === "ar" ? "rtl" : "ltr"} lang={lang} className="transition-all">
        {children}
      </div>
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
