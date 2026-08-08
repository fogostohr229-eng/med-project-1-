/**
 * Locales.
 *
 * Visitors land on English: `/` sends them to `/en`. German is offered by a
 * one-tap prompt and by the switch in the header. Both languages are fully
 * static — nothing is translated in the browser, so there is no flash of the
 * wrong language and no layout shift when it settles.
 */

export const locales = ["de", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Full BCP 47 tags, used for `lang`, hreflang and Intl formatting. */
export const localeTags: Record<Locale, string> = {
  de: "de-DE",
  en: "en-GB",
};

/** What each language calls itself — never translated. */
export const localeNames: Record<Locale, string> = {
  de: "Deutsch",
  en: "English",
};

/** Short label for the switch button. */
export const localeShort: Record<Locale, string> = {
  de: "DE",
  en: "EN",
};

/** Currency is the same across locales; only the formatting differs. */
export const CURRENCY = "EUR";

/** Formats a price from its minor units (cents) for the given locale. */
export function formatPrice(priceMinor: number, locale: Locale): string {
  return new Intl.NumberFormat(localeTags[locale], {
    style: "currency",
    currency: CURRENCY,
  }).format(priceMinor / 100);
}

/** Formats an ISO date for the given locale. */
export function formatDate(iso: string, locale: Locale): string {
  return new Date(iso).toLocaleDateString(localeTags[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Builds an in-site path for a locale, e.g. ("de", "/products"). */
export function localePath(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path;
  return `/${locale}${clean}`;
}

/**
 * Strips the locale prefix from a pathname, so the language switch can send a
 * visitor to the same page in the other language rather than back to the
 * homepage.
 */
export function pathWithoutLocale(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) {
    const rest = segments.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }
  return pathname || "/";
}
