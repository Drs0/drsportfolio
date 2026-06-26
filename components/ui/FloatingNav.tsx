"use client";

import { useState } from "react";

const closeAnimationMs = 180;

const navItems = [
  { href: "#about", icon: "home", label: "Home" },
  { href: "#skills", icon: "bolt", label: "Skills" },
  { href: "#experience", icon: "work", label: "Experience" },
  { href: "#projects", icon: "code", label: "Projects" },
  {
    href: "/abderrahman-ait-taleb-cv.pdf",
    icon: "download",
    label: "Download CV",
    download: true,
  },
  { href: "#contact", icon: "mail", label: "Contact" },
];

export function FloatingNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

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
          {navItems.map((item) => (
            <a
              href={item.href}
              key={item.label}
              download={item.download}
              onClick={item.download ? undefined : closeMenu}
            >
              <span className="material-symbols" aria-hidden="true">
                {item.icon}
              </span>
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
