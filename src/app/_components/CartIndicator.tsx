"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  getCartSnapshot,
  getCartServerSnapshot,
  subscribeCart,
} from "@/lib/cart";
import { getDictionary, fill } from "@/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * The cart in the header.
 *
 * Always visible, empty or not, so the way to the cart is in the same place on
 * every page — a control that appears only once you have used it is a control
 * nobody finds the first time.
 *
 * The count badge is the part that comes and goes. The server always renders an
 * empty cart, so the badge appears a moment after the page rather than flashing
 * a wrong number and correcting itself.
 */
export function CartIndicator({ locale }: { locale: Locale }) {
  const list = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot,
  );
  const dict = getDictionary(locale);
  const count = list.length;

  const label =
    count === 0
      ? dict.cart.headerLabelEmpty
      : count === 1
        ? dict.cart.headerLabelOne
        : fill(dict.cart.headerLabel, { count });

  const active = count > 0;

  return (
    <Link
      href={localePath(locale, "/cart")}
      aria-label={label}
      title={label}
      className="link-quiet relative inline-flex items-center justify-center rounded-[var(--radius)] border"
      style={{
        minHeight: "2.75rem",
        minWidth: "2.75rem",
        borderColor: active ? "var(--accent-line)" : "var(--border)",
        backgroundColor: active ? "var(--accent-quiet)" : "var(--surface-raised)",
        color: active ? "var(--accent)" : "var(--text-muted)",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M4 7h16l-1.3 11.2a2 2 0 0 1-2 1.8H7.3a2 2 0 0 1-2-1.8z" />
        <path d="M9 7V5.5a3 3 0 0 1 6 0V7" />
      </svg>

      {count > 0 ? (
        // aria-hidden: the count is already in the link's accessible name above,
        // so announcing the bare number as well just repeats it.
        <span
          aria-hidden="true"
          className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center rounded-full text-xs font-semibold"
          style={{
            minWidth: "1.25rem",
            height: "1.25rem",
            padding: "0 0.3rem",
            backgroundColor: "var(--accent)",
            color: "var(--accent-contrast)",
            boxShadow: "0 0 0 2px var(--bg)",
          }}
        >
          {count}
        </span>
      ) : null}
    </Link>
  );
}
