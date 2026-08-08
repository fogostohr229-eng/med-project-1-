"use client";

import { useSyncExternalStore } from "react";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";

export const THEME_KEY = "theme";

type Theme = "light" | "dark";

const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * The theme lives outside React — in localStorage and on <html> — so React
 * subscribes to it rather than owning it. That is what useSyncExternalStore is
 * for, and it avoids reading storage in an effect and then calling setState,
 * which triggers a second render of every page for no reason.
 */
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  // A stored choice is deliberate and outranks the system setting, but when
  // there is none the system setting is what we follow — including when the
  // visitor changes it while the page is open.
  const media = window.matchMedia(DARK_QUERY);
  media.addEventListener("change", listener);

  // Fires when another tab switches theme, so all open tabs stay in step.
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot(): Theme {
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Private browsing can throw on localStorage. Fall through to the system
    // setting, which is the same thing a first-time visitor gets.
  }
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

/**
 * The server has no way to know this visitor's theme. Returning null renders a
 * blank placeholder of the right size, so the header never shifts and no icon
 * flashes and then corrects itself. React uses this value for hydration too,
 * so server and client agree on the first render.
 */
function getServerSnapshot(): null {
  return null;
}

/**
 * Light/dark switch.
 *
 * The visitor's system setting is the starting point. Once they press this,
 * their choice wins and is remembered — a stored choice is a deliberate one and
 * should not be overridden by the operating system.
 *
 * Setting `data-theme` is the whole mechanism: `globals.css` maps it to
 * `color-scheme`, and every colour token follows from there.
 */
export function ThemeToggle({ locale }: { locale: Locale }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const dict = getDictionary(locale);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Private browsing — the choice just will not persist.
    }
    // localStorage does not notify the tab that wrote it, so say so ourselves.
    emit();
  }

  const isDark = theme === "dark";
  const label = isDark ? dict.common.themeToLight : dict.common.themeToDark;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className="link-quiet inline-flex items-center justify-center rounded-[var(--radius)] border"
      style={{
        minHeight: "2.75rem",
        minWidth: "2.75rem",
        borderColor: "var(--border)",
        backgroundColor: "var(--surface-raised)",
      }}
    >
      {theme === null ? (
        <span style={{ width: 20, height: 20 }} aria-hidden="true" />
      ) : isDark ? (
        // Sun — pressing it returns to light
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.4 4.4l2.1 2.1M17.5 17.5l2.1 2.1M19.6 4.4l-2.1 2.1M6.5 17.5l-2.1 2.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ) : (
        // Moon — pressing it switches to dark
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
          <path d="M20.5 14.3A8.8 8.8 0 0 1 9.7 3.5a8.8 8.8 0 1 0 10.8 10.8z" />
        </svg>
      )}
    </button>
  );
}
