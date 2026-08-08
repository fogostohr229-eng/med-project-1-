/**
 * Catalogue settings.
 *
 * Currency and price formatting are NOT here — they live in `src/lib/i18n.ts`,
 * because how a price reads depends on the language the page is in. This file
 * once carried its own copy fixed to Irish English; it was removed rather than
 * left lying around, since a second formatter is exactly how German pages end
 * up quietly showing English prices.
 */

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
