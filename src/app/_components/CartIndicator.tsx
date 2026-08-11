"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  cartCount,
  getCartSnapshot,
  getCartServerSnapshot,
  subscribeCart,
} from "@/lib/cart";
import { copy, fill } from "@/dictionaries";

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
export function CartIndicator() {
  const list = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot,
  );
  // Units, not lines: four boxes of one product is a cart of four, which is
  // also what "buy 4, get 1 free" counts.
  const count = cartCount(list);

  const label =
    count === 0
      ? copy.cart.headerLabelEmpty
      : count === 1
        ? copy.cart.headerLabelOne
        : fill(copy.cart.headerLabel, { count });

  const active = count > 0;

  return (
    <Link
      href="/cart"
      aria-label={label}
      title={label}
      className="header-action"
      data-active={active ? "true" : undefined}
    >
      {/*
       * The badge hangs off the ICON, not off the control.
       *
       * Anchored to the control it sat on the far top-right corner, which once
       * the label appeared put it a whole word away from the basket and hard up
       * against the Checkout button beside it — it read as Checkout's badge.
       * On the icon it means the same thing at every width.
       */}
      <span className="header-action-icon">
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
          // aria-hidden: the count is already in the link's accessible name
          // above, so announcing the bare number as well just repeats it.
          <span aria-hidden="true" className="header-action-badge">
            {count}
          </span>
        ) : null}
      </span>

      {/* The word, from `sm` up. Below that the header is carrying a wordmark,
          a menu and a theme button as well, and a basket glyph is the one icon
          here that everybody already reads without help. */}
      <span className="header-action-label" aria-hidden="true">
        {copy.cart.headerCart}
      </span>
    </Link>
  );
}
