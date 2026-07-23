"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageContext";
import type { Language } from "@/lib/translations";

const languages: { code: Language; label: string; nativeName: string }[] = [
  { code: "en", label: "EN", nativeName: "English" },
  { code: "fr", label: "FR", nativeName: "Français" },
  { code: "ar", label: "AR", nativeName: "العربية" },
];

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLangObj = languages.find((l) => l.code === language) || languages[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="language-toggle" ref={containerRef}>
      <button
        type="button"
        className="language-toggle__btn"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Select language"
        title="Select language"
      >
        <span className="material-symbols" aria-hidden="true">
          translate
        </span>
        <span className="language-toggle__code">{currentLangObj.label}</span>
        <span className="material-symbols language-toggle__chevron" aria-hidden="true">
          expand_more
        </span>
      </button>

      {isOpen && (
        <div className="language-toggle__dropdown" role="menu">
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              className={`language-toggle__option ${
                language === lang.code ? "is-active" : ""
              }`}
              onClick={() => {
                setLanguage(lang.code);
                setIsOpen(false);
              }}
              role="menuitem"
            >
              <span className="language-toggle__option-code">{lang.label}</span>
              <span className="language-toggle__option-name">{lang.nativeName}</span>
              {language === lang.code && (
                <span className="material-symbols language-toggle__check" aria-hidden="true">
                  check
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
