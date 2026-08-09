/**
 * Formatting for this site's locale.
 *
 * This site serves ONE language. A second country gets its own site with its
 * own copy, its own domain and its own locale set here — that is a cleaner
 * search play than one site trying to serve two markets, and it means no
 * language switch, no duplicate pages and no hreflang to keep in sync.
 *
 * Changing the two constants below is most of what porting this site to
 * another market involves.
 */

/** BCP 47 tag, used for the `lang` attribute and all number/date formatting. */
export const LOCALE_TAG = "en-GB";

export const CURRENCY = "EUR";

/** Formats a price from its minor units (cents). */
export function formatPrice(priceMinor: number): string {
  return new Intl.NumberFormat(LOCALE_TAG, {
    style: "currency",
    currency: CURRENCY,
  }).format(priceMinor / 100);
}

/** Formats an ISO date, e.g. "7 August 2026". */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(LOCALE_TAG, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
