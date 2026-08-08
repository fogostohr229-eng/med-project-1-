"use client";

import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import {
  addToCart,
  getCartSnapshot,
  getCartServerSnapshot,
  removeFromCart,
  subscribeCart,
} from "@/lib/cart";
import { getDictionary } from "@/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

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
  locale,
  showBuyNow = true,
  size = "full",
}: {
  slug: string;
  locale: Locale;
  showBuyNow?: boolean;
  /** "full" on a product page, "compact" inside a card in a grid. */
  size?: "full" | "compact";
}) {
  const list = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot,
  );
  const dict = getDictionary(locale);
  const router = useRouter();
  const added = list.includes(slug);

  function buyNow() {
    addToCart(slug);
    router.push(localePath(locale, "/cart"));
  }

  const compact = size === "compact";

  return (
    <div className={`flex ${compact ? "flex-col" : "flex-wrap"} gap-2.5`}>
      <button
        type="button"
        onClick={() => (added ? removeFromCart(slug) : addToCart(slug))}
        aria-pressed={added}
        aria-label={added ? dict.product.removeFromCart : dict.product.addToCart}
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
            {dict.product.inCart}
          </>
        ) : (
          dict.product.addToCart
        )}
      </button>

      {showBuyNow ? (
        <button
          type="button"
          onClick={buyNow}
          className={`btn ${added ? "btn-primary" : "btn-secondary"} ${compact ? "w-full" : ""}`}
        >
          {dict.product.buyNow}
        </button>
      ) : null}
    </div>
  );
}
