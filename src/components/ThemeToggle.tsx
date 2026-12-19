"use client";

import type { Lang } from "@/lib/format";

function toggleTheme() {
  const current =
    document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Ignore storage errors (private mode, etc.)
  }
}

export function ThemeToggle({ lang }: { lang: Lang }) {
  const label =
    lang === "fa"
      ? "تغییر بین حالت روشن و تاریک"
      : "Switch between light and dark mode";
  const title =
    lang === "fa" ? "تغییر حالت روشن / تاریک" : "Toggle light / dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={title}
      className="theme-toggle flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="theme-icon-sun size-4.5"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="theme-icon-moon size-4.5"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
      </svg>
    </button>
  );
}
