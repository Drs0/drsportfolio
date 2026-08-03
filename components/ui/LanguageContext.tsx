"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { translations, type Language, type Translations } from "@/lib/translations";

const STORAGE_KEY = "portfolio-lang";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    }
  };

  useEffect(() => {
    // Read saved language preference after hydration to avoid SSR/hydration mismatches
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
    const initialLang = saved && (saved === "en" || saved === "fr" || saved === "ar") ? saved : "en";
    
    if (initialLang !== "en") {
      setLanguageState(initialLang);
    }
    
    document.documentElement.lang = initialLang;
    document.documentElement.dir = initialLang === "ar" ? "rtl" : "ltr";
  }, []);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    isRtl: language === "ar",
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
