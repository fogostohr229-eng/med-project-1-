"use client";

import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import {
  addToCart,
  getCartSnapshot,
  getCartServerSnapshot,
  isInCart,
  removeFromCart,
  subscribeCart,
} from "@/lib/cart";
import { copy } from "@/dictionaries";

/**
 * The two actions on a product: add it to the cart, or go straight to the cart
 * with it in.
 *
 * "Add to cart" reports its own state rather than sitting beside a separate
 * "remove" — the label and `aria-pressed` say whether the item is already in,
 * and pressing it again takes it out.
 *
 * "Buy now" adds and navigates. It deliberately does NOT claim to take payment,
 * because this site takes none: it lands on the cart, where the checkout section
 * says so plainly. A button that implied a completed purchase would be a lie to
 * a customer, and on prescription medicines a dangerous one.
 *
 * Until it hydrates the cart reads as empty, so the button shows "Add to cart" —
 * the honest default, and the same size as the other label, so nothing shifts.
 */
export function CartButton({
  slug,
  showBuyNow = true,
  size = "full",
}: {
  slug: string;
  showBuyNow?: boolean;
  /**
   * "full" on a product page, "compact" for a stacked pair.
   *
   * There was an "icon" size too — one 44px square with a basket in it, used
   * on the catalogue card. It is gone. A control whose only label is an
   * `aria-label` is unlabelled to everyone who can see it, and on the one
   * action the whole catalogue exists to offer that is the wrong place to save
   * a few pixels. The card now carries the same written button as everywhere
   * else, which is also §6: one primitive per job.
   */
  size?: "full" | "compact";
}) {
  const list = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot,
  );
  const router = useRouter();
  const added = isInCart(list, slug);

  function buyNow() {
    addToCart(slug);
    router.push("/cart");
  }

  const compact = size === "compact";

  return (
    <div className={`flex ${compact ? "flex-col" : "flex-wrap"} gap-2.5`}>
      <button
        type="button"
        onClick={() => (added ? removeFromCart(slug) : addToCart(slug))}
        aria-pressed={added}
        aria-label={added ? copy.product.removeFromCart : copy.product.addToCart}
        className={`btn ${added ? "btn-secondary" : "btn-primary"} ${compact ? "w-full" : ""}`}
      >
        {added ? (
          <>
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M4.5 12.5l5 5 10-11" />
            </svg>
            {copy.product.inCart}
          </>
        ) : (
          <>
            {/* The basket travels with the words rather than replacing them.
                On a card this used to be the whole button — a 44px square with
                a basket in it and the label only in `aria-label`, which reads
                as an unlabelled control to anyone who is not already sure what
                it does. The icon still helps it be found at a glance; it is
                just no longer carrying the meaning on its own. */}
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M4 7h16l-1.3 11.2a2 2 0 0 1-2 1.8H7.3a2 2 0 0 1-2-1.8z" />
              <path d="M9 7V5.5a3 3 0 0 1 6 0V7" />
            </svg>
            {copy.product.addToCart}
          </>
        )}
      </button>

      {showBuyNow ? (
        <button
          type="button"
          onClick={buyNow}
          className={`btn ${added ? "btn-primary" : "btn-secondary"} ${compact ? "w-full" : ""}`}
        >
          {copy.product.buyNow}
        </button>
      ) : null}
    </div>
  );
}
