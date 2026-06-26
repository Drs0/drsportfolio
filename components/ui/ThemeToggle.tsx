"use client";

type Theme = "light" | "dark";

const storageKey = "portfolio-theme";

function getCurrentTheme(): Theme {
  if (typeof document === "undefined") {
    return "light";
  }

  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  localStorage.setItem(storageKey, theme);
}

export function ThemeToggle() {
  function toggleTheme() {
    const theme = getCurrentTheme();
    const nextTheme = theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label="Toggle color theme"
      title="Toggle color theme"
      onClick={toggleTheme}
    >
      <span className="material-symbols theme-toggle__sun" aria-hidden="true">
        light_mode
      </span>
      <span className="material-symbols theme-toggle__moon" aria-hidden="true">
        dark_mode
      </span>
    </button>
  );
}
