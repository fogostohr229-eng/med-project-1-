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
   * "full" on a product page, "compact" for a stacked pair, "icon" for the
   * single square button on a catalogue card.
   */
  size?: "full" | "compact" | "icon";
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

  /*
   * The icon variant: one square button, no visible label.
   *
   * It carries `aria-label` and `title` so the action is announced and shown on
   * hover — an icon-only control with neither is unusable and fails WCAG. The
   * tick replaces the basket once the item is in, and pressing it again takes
   * it out, so one button reports and changes its own state rather than
   * sitting beside a separate "remove".
   *
   * "Buy now" is deliberately not here. At 44px there is room for one honest
   * target, and the product page carries both actions in full.
   */
  if (size === "icon") {
    const label = added ? copy.product.removeFromCart : copy.product.addToCart;
    return (
      <button
        type="button"
        onClick={() => (added ? removeFromCart(slug) : addToCart(slug))}
        aria-pressed={added}
        aria-label={label}
        title={label}
        className={`btn-icon ${added ? "btn-icon-on" : ""}`}
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          {added ? (
            <path d="M4.5 12.5l5 5 10-11" />
          ) : (
            <>
              <path d="M4 7h16l-1.3 11.2a2 2 0 0 1-2 1.8H7.3a2 2 0 0 1-2-1.8z" />
              <path d="M9 7V5.5a3 3 0 0 1 6 0V7" />
            </>
          )}
        </svg>
      </button>
    );
  }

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
          copy.product.addToCart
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
