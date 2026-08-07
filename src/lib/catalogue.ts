/**
 * Catalogue settings.
 *
 * Currency and locale live here so a price format change is one edit, not a
 * hunt through components.
 */
export const CURRENCY = "EUR";
export const LOCALE = "en-IE";

/**
 * While `products.ts` is empty the site falls back to the placeholder
 * catalogue in `_data/placeholder-products.ts` so every page presents as
 * finished. The moment real listings are added they take over completely —
 * the two sets never mix.
 *
 * Set CATALOGUE_STRICT=true in the host environment to switch the fallback
 * off and show the empty state instead.
 */
export const USE_PLACEHOLDER_CATALOGUE = process.env.CATALOGUE_STRICT !== "true";

/** Formats a price from its minor units (cents). */
export function formatPrice(
  priceMinor: number,
  currency: string = CURRENCY,
): string {
  return new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency,
  }).format(priceMinor / 100);
}
