"use client";

import { useEffect, useId, useState } from "react";
import { NavLinks } from "./NavLinks";
import { copy } from "@/dictionaries";

/**
 * The menu button and panel for narrow screens.
 *
 * This exists because six inline nav links do not fit a phone. The alternative —
 * a row that scrolls sideways — hid Contact off the edge, which is the one page
 * a visitor most needs to reach. Verified at 768px: the links fit there, so the
 * panel is only used below that.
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
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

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
        aria-label={open ? copy.common.closeMenu : copy.common.openMenu}
        className="link-quiet inline-flex items-center justify-center rounded-[var(--radius)] border md:hidden"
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
        className="absolute top-full right-0 left-0 border-b md:hidden"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--bg)",
          boxShadow: "var(--shadow-lift)",
          maxHeight: "calc(100dvh - 4rem)",
          overflowY: "auto",
        }}
      >
        <div className="container-page py-3">
          <nav aria-label={copy.common.mainNav}>
            <NavLinks variant="mobile" onNavigate={() => setOpen(false)} />
          </nav>
        </div>
      </div>
    </>
  );
}
