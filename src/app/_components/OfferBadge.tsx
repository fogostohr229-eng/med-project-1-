import { copy } from "@/dictionaries";

/**
 * "4 + 1 FREE".
 *
 * Rendered only where `hasMultibuy(slug)` is true, which reads the list in
 * `_data/offers.ts`. That list is empty until swiss names the products, so
 * today this appears nowhere — an offer badge on a product the basket does not
 * actually discount is a promise the checkout then breaks.
 *
 * It is the accent pill rather than a fifth badge shape (§6), and it sits
 * alongside the price where the decision is made.
 */
export function OfferBadge() {
  return <p className="pill pill-accent">{copy.common.multibuyBadge}</p>;
}
