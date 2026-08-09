/**
 * Promotions.
 *
 * ⚠️ EVERY OFFER HERE IS A PROMISE MADE TO A CUSTOMER, so the same rule as
 * `site-facts.ts` applies: nothing in this file may be invented. Each entry is
 * a term swiss has confirmed, and the moment one stops being true it comes out
 * of this file rather than being left to expire quietly on the homepage.
 *
 * Keeping them as data rather than as copy inside components means the hero
 * carousel, the product badges and the cart arithmetic all read the same list —
 * so a banner cannot advertise a deal the basket does not actually apply.
 */

/** The kinds of offer the site knows how to render and calculate. */
export type OfferKind = "multibuy" | "free-delivery";

export type Offer = {
  id: string;
  kind: OfferKind;
  /** Headline, as shown in the hero carousel. */
  title: string;
  /** One supporting line. Keep it to the actual terms. */
  body: string;
  /** Where the carousel slide links. */
  href: string;
};

/**
 * Buy four, get one free.
 *
 * `qualifyingSlugs` is EMPTY on purpose: swiss is choosing which products carry
 * it. While it is empty no product shows the badge and the basket applies
 * nothing — the offer is announced in the hero and nowhere else, which is the
 * honest state for a deal whose product list has not been decided.
 *
 * Adding the slugs here turns on the "4 + 1 FREE" badge on those cards, on
 * their product pages, and the discount in the basket, all at once.
 */
export const MULTIBUY = {
  /** Buy this many... */
  buyQuantity: 4,
  /** ...and receive this many extra, free. */
  freeQuantity: 1,
  /** Product slugs the offer applies to. Empty means nowhere. */
  qualifyingSlugs: [] as string[],
} as const;

/**
 * Free delivery threshold, in minor units (cents).
 *
 * The number is used by the basket to calculate, and by the copy through
 * `formatPrice`, so the banner and the arithmetic can never drift apart.
 */
export const FREE_DELIVERY_THRESHOLD_MINOR = 50000;

/**
 * The offers shown in the hero carousel, in order.
 *
 * Both are terms swiss has confirmed. The free-delivery figure is not written
 * out here as text — the carousel formats it from
 * `FREE_DELIVERY_THRESHOLD_MINOR`, so the banner and the basket arithmetic
 * cannot disagree about what the threshold is.
 */
export const heroOffers: Offer[] = [
  {
    id: "multibuy",
    kind: "multibuy",
    title: "Buy 4 boxes, get 1 free",
    body: "On selected products. The free box is added in your basket automatically.",
    href: "/products",
  },
  {
    id: "free-delivery",
    kind: "free-delivery",
    title: "Free delivery over {threshold}",
    body: "Applied to your order total once you reach it. Shown in the basket as you go.",
    href: "/products",
  },
];

/** True when this product carries the multibuy offer. */
export function hasMultibuy(slug: string): boolean {
  return (MULTIBUY.qualifyingSlugs as readonly string[]).includes(slug);
}

/** Whether any product carries it yet — gates the badge legend and the FAQ. */
export function multibuyIsLive(): boolean {
  return MULTIBUY.qualifyingSlugs.length > 0;
}
