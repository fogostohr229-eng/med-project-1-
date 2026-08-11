import Link from "next/link";
import { copy } from "@/dictionaries";

/**
 * The direct route to checkout, beside the basket in the header.
 *
 * ── WHY IT EXISTS ────────────────────────────────────────────────────────────
 *
 * Until this, the only way to reach checkout was to open the basket and press
 * the button at the bottom of it. That is one screen of scrolling in the way of
 * a returning customer who knows exactly what they want, and swiss's reference
 * puts the two side by side for that reason: the basket is where you go to
 * change your mind, checkout is where you go when you have not.
 *
 * ── WHY IT IS NOT A CLIENT COMPONENT ─────────────────────────────────────────
 *
 * It shows unconditionally, so it never reads the cart and never hydrates.
 * Hiding it on an empty basket would mean shipping the cart store into the
 * header for the sake of removing a link — and it would flicker in a moment
 * after every page load, because the server always renders an empty cart (§10).
 * An empty checkout is not a broken page either: it shows the same "your basket
 * is empty" state the basket does, with the way back to the catalogue.
 */
export function CheckoutLink() {
  return (
    <Link
      href="/checkout"
      className="header-action header-action-primary"
      aria-label={copy.cart.headerCheckout}
      title={copy.cart.headerCheckout}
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
        {/*
          An arrow in a circle: go on to the next step.

          ── WHY IT IS NOT THE RECEIPT IT WAS ──────────────────────────────

          It was a receipt with a tick inside it. Drawn large the idea was
          fine; at the 20px it is actually rendered at, a 12-unit-wide body
          with a torn edge and a tick inside it collapses into a narrow scrap
          with something illegible in the middle. swiss called it out, and
          blown up beside the alternatives the reason was plain: it is two
          nested shapes plus serrations in a box the size of a word's
          x-height.

          A circle with an arrow is one shape and one stroke. It stays crisp
          at 20px, it is symmetrical so it sits centred in a round pill
          instead of leaning, and it is the only candidate whose meaning is
          right — the tick versions all say "done", and nothing is done: the
          button takes you to checkout, where the order has not been placed
          yet. Saying "complete" on the way in is the kind of small untruth
          §14b is about.

          Same 24-unit box, same 1.75 stroke and same round caps as the
          basket beside it, so the pair reads as one set.
        */}
        <circle cx="12" cy="12" r="8.4" />
        <path d="M9.2 12h5.9" />
        <path d="M12.7 9.4 15.3 12l-2.6 2.6" />
      </svg>

      {/* The word, from `sm` up — the same breakpoint as the basket's, so the
          pair is either both worded or both bare and never one of each.

          Below it the header is already carrying a wordmark, a basket, a theme
          button and a menu across 360px, and two words would put it over the
          edge — which §1a would catch, but as a sideways scroll rather than as
          the crowding it actually is. `aria-label` covers the bare state: an
          arrow in a circle says "onwards", not "onwards to what", so the icon
          is genuinely not self-explanatory and is never left to speak alone to
          anyone using a screen reader. */}
      <span className="header-action-label" aria-hidden="true">
        {copy.cart.headerCheckout}
      </span>
    </Link>
  );
}
