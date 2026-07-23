"use client";

import { useState } from "react";
import { useCvModal } from "./CvModalContext";
import { useLanguage } from "./LanguageContext";

const closeAnimationMs = 180;

interface NavItem {
  href?: string;
  icon: string;
  label: string;
  isCv?: boolean;
}

export function FloatingNav() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const { openCvModal } = useCvModal();

  const navItems: NavItem[] = [
    { href: "#about", icon: "home", label: t.nav.home },
    { href: "#skills", icon: "bolt", label: t.nav.skills },
    { href: "#experience", icon: "work", label: t.nav.experience },
    { href: "#projects", icon: "code", label: t.nav.projects },
    {
      icon: "download",
      label: t.nav.downloadCv,
      isCv: true,
    },
    { href: "#contact", icon: "mail", label: t.nav.contact },
  ];

  function closeMenu() {
    if (!isOpen || isClosing) {
      return;
    }

    setIsClosing(true);
    window.setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, closeAnimationMs);
  }

  function toggleMenu() {
    if (isOpen) {
      closeMenu();
      return;
    }

    setIsOpen(true);
  }

  return (
    <div
      className={`floating-nav ${isOpen ? "is-open" : ""} ${
        isClosing ? "is-closing" : ""
      }`}
    >
      <button
        className="floating-nav__trigger"
        type="button"
        aria-expanded={isOpen && !isClosing}
        aria-label={isOpen ? "Close quick navigation" : "Open quick navigation"}
        onClick={toggleMenu}
      >
        <span className="material-symbols floating-nav__open-icon" aria-hidden="true">
          apps
        </span>
        <span className="floating-nav__close-icon" aria-hidden="true">
          x
        </span>
      </button>
      {isOpen ? (
        <nav className="floating-nav__menu" aria-label="Quick navigation">
          {navItems.map((item) => {
            if (item.isCv) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    closeMenu();
                    openCvModal();
                  }}
                >
                  <span className="material-symbols" aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              );
            }
            return (
              <a
                href={item.href}
                key={item.label}
                onClick={closeMenu}
              >
                <span className="material-symbols" aria-hidden="true">
                  {item.icon}
                </span>
                {item.label}
              </a>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}
