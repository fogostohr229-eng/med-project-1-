"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, pathWithoutLocale, type Locale } from "@/lib/i18n";

const DISMISS_KEY = "language-prompt-dismissed";

/**
 * Whether this visitor has already waved the prompt away lives in localStorage,
 * outside React, so React subscribes to it rather than copying it into state in
 * an effect.
 */
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Dismissing it in one tab should settle it in every open tab.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot(): boolean {
  try {
    return window.localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    // Private browsing can throw on localStorage. Showing the prompt is the
    // safe fallback — worst case someone dismisses it twice.
    return false;
  }
}

/**
 * Treated as dismissed on the server, so nothing is rendered there and nothing
 * is rendered during hydration either. The server cannot know whether this
 * visitor has already dismissed it, and rendering it then hiding it would make
 * the page jump.
 */
function getServerSnapshot(): boolean {
  return true;
}

/**
 * A small prompt offering the German version, shown to visitors on the English
 * site. One tap switches; dismissing it is remembered so it never nags.
 *
 * It sits bottom-LEFT deliberately: the WhatsApp and Signal buttons are
 * bottom-right, and two floating things in the same corner would overlap.
 */
export function LanguagePrompt({ locale }: { locale: Locale }) {
  const dismissed = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const pathname = usePathname();

  const visible = locale === "en" && !dismissed;

  // Escape closes it, like any other dismissible overlay.
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  if (!visible) return null;

  const target = localePath("de", pathWithoutLocale(pathname));

  return (
    <div
      role="dialog"
      aria-label="Choose a language"
      /*
       * A full-width sheet at the bottom on a phone, a small card bottom-left on
       * anything wider. Floating a 20rem card in the middle-left of a phone
       * screen covered whichever product card happened to be behind it and read
       * as a rendering fault rather than a deliberate prompt.
       */
      className="fixed bottom-0 left-0 z-40 w-full rounded-t-[var(--radius-lg)] border-t p-4 sm:bottom-6 sm:left-6 sm:w-[20rem] sm:rounded-[var(--radius-lg)] sm:border"
      style={{
        backgroundColor: "var(--surface-raised)",
        borderColor: "var(--border-strong)",
        boxShadow: "var(--shadow-lift)",
        paddingBottom: "calc(1rem + env(safe-area-inset-bottom))",
      }}
    >
      <p className="text-sm font-semibold" lang="de">
        Diese Seite gibt es auch auf Deutsch
      </p>
      <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
        This page is also available in German.
      </p>

      {/* Stacked, not side by side. Both labels together are wider than this
          box, so a row made the German button wrap onto two lines. */}
      <div className="mt-4 flex flex-col gap-2">
        <Link
          href={target}
          hrefLang="de"
          lang="de"
          className="btn btn-primary"
          onClick={dismiss}
        >
          Auf Deutsch lesen
        </Link>

        <button type="button" onClick={dismiss} className="btn btn-ghost">
          Stay in English
        </button>
      </div>
    </div>
  );
}

function dismiss() {
  try {
    window.localStorage.setItem(DISMISS_KEY, "1");
  } catch {
    // Nothing to do — it will simply appear again next visit.
  }
  // localStorage does not notify the tab that wrote it, so say so ourselves.
  emit();
}
