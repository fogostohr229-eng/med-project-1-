import type { Product } from "@/app/_data/products";
import {
  FREE_DELIVERY_THRESHOLD_MINOR,
  MULTIBUY,
  hasMultibuy,
} from "@/app/_data/offers";

/**
 * What a basket costs.
 *
 * All arithmetic in MINOR units (cents), integers only. Money in floating point
 * is how a €500.00 basket becomes €499.99999999 and misses a free-delivery
 * threshold by a rounding error nobody can reproduce.
 *
 * This is the ONLY place a total is worked out. The cart page, the checkout and
 * any future confirmation email all call it, so a discount cannot be shown in
 * one place and forgotten in another.
 */

export type BasketLine = {
  product: Product;
  quantity: number;
  /** Units given free by the multibuy offer. Zero when it does not apply. */
  freeQuantity: number;
  /** What the customer pays for this line, after any free units. */
  lineTotalMinor: number;
};

export type BasketTotals = {
  lines: BasketLine[];
  /** Every unit at full price, before offers. */
  subtotalMinor: number;
  /** Value of the free units. Zero when nothing qualifies. */
  discountMinor: number;
  /** subtotal − discount. */
  totalMinor: number;
  /** How much more is needed for free delivery. Zero once reached. */
  freeDeliveryShortfallMinor: number;
  qualifiesForFreeDelivery: boolean;
};

/**
 * Free units earned on a line.
 *
 * Buy 4 get 1 free means every GROUP of 4 earns 1 — eight units earn two, not
 * one. Deliberately not "5 for the price of 4": a customer with exactly 4 in
 * the basket has earned the free one and the basket says so, rather than
 * silently requiring them to have added 5.
 */
export function freeUnitsFor(slug: string, quantity: number): number {
  if (!hasMultibuy(slug)) return 0;
  return Math.floor(quantity / MULTIBUY.buyQuantity) * MULTIBUY.freeQuantity;
}

export function calculateBasket(
  entries: { product: Product; quantity: number }[],
): BasketTotals {
  let subtotalMinor = 0;
  let discountMinor = 0;

  const lines = entries.map(({ product, quantity }) => {
    const unit = product.priceMinor ?? 0;
    const gross = unit * quantity;
    const freeQuantity = freeUnitsFor(product.slug, quantity);
    const lineDiscount = unit * freeQuantity;

    subtotalMinor += gross;
    discountMinor += lineDiscount;

    return {
      product,
      quantity,
      freeQuantity,
      lineTotalMinor: gross - lineDiscount,
    };
  });

  const totalMinor = subtotalMinor - discountMinor;
  const shortfall = FREE_DELIVERY_THRESHOLD_MINOR - totalMinor;

  return {
    lines,
    subtotalMinor,
    discountMinor,
    totalMinor,
    // Measured on what is actually paid, not on the pre-discount subtotal —
    // charging delivery on a total the customer never pays would be the kind
    // of small dishonesty people notice and remember.
    freeDeliveryShortfallMinor: shortfall > 0 ? shortfall : 0,
    qualifiesForFreeDelivery: shortfall <= 0,
  };
}
