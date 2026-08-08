"use client";

import { useEffect, useId, useState } from "react";
import { NavLinks } from "./NavLinks";
import { LanguageSwitch } from "./LanguageSwitch";
import { getDictionary } from "@/dictionaries";
import { localeNames, type Locale } from "@/lib/i18n";

/**
 * The menu button and panel for narrow screens.
 *
 * This exists because the inline nav does not fit on a phone in German. English
 * gets away with it — "Home Products About Blog Contact" fits at 390px — but
 * "Startseite Produkte Über uns Ratgeber Kontakt" does not, and the row scrolled
 * sideways with Kontakt hidden off the edge. That is the contact page, the one
 * page a visitor most needs to reach, effectively invisible.
 *
 * The panel is always in the DOM and toggled with `hidden`, so `aria-controls`
 * always points at something real. `hidden` also takes it out of the
 * accessibility tree and out of the tab order, so nothing behind the button can
 * be reached by keyboard while it is shut.
 *
 * Closing is handled by the link's own onClick and by Escape — deliberately NOT
 * by watching the pathname in an effect, which would mean calling setState from
 * an effect body, the pattern this project's lint rules reject.
 */
export function MobileNav({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const dict = getDictionary(locale);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      // setState inside a listener callback, not in the effect body.
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? dict.common.closeMenu : dict.common.openMenu}
        className="link-quiet inline-flex items-center justify-center rounded-[var(--radius)] border lg:hidden"
        style={{
          minHeight: "2.75rem",
          minWidth: "2.75rem",
          borderColor: "var(--border)",
          backgroundColor: "var(--surface-raised)",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          aria-hidden="true"
          focusable="false"
        >
          {open ? (
            <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />
          ) : (
            <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />
          )}
        </svg>
      </button>

      {/* Sits directly under the header bar and spans the full width. The header
          is `relative`, which is what this anchors to. */}
      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full right-0 left-0 border-b lg:hidden"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--bg)",
          boxShadow: "var(--shadow-lift)",
          maxHeight: "calc(100dvh - 4rem)",
          overflowY: "auto",
        }}
      >
        <div className="container-page py-3">
          <nav aria-label={dict.common.mainNav}>
            <NavLinks
              locale={locale}
              variant="mobile"
              onNavigate={() => setOpen(false)}
            />
          </nav>

          {/* The language switch lives in here rather than in the bar: on a
              360px phone the bar has no room for a fourth control. */}
          <div
            className="mt-3 flex items-center justify-between gap-3 border-t pt-4"
            style={{ borderColor: "var(--border)" }}
          >
            <span className="text-sm" style={{ color: "var(--text-muted)" }}>
              {localeNames[locale]}
            </span>
            <LanguageSwitch locale={locale} />
          </div>
        </div>
      </div>
    </>
  );
}
