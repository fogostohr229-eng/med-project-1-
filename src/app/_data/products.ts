import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

/**
 * Product catalogue — content as data, never hardcoded into a page.
 *
 * ⚠️ NOTHING IN THIS FILE MAY BE INVENTED — especially `usage` and
 * `prescriptionRequired`.
 *
 * Indications, strengths and warnings must be copied from the manufacturer's
 * approved source and may be tidied for readability — never originated or
 * filled in from general knowledge. `prescriptionRequired` decides what a
 * customer is allowed to order, so it must be right for every item.
 */

/** A string that exists in every language the site serves. */
export type Localized = Record<Locale, string>;

/** Category keys. The display name for each lives in the dictionaries. */
export type CategoryKey = keyof Dictionary["categories"];

export type Product = {
  /** URL segment, lowercase and hyphenated. */
  slug: string;

  /** Exactly as it appears on the pack. Brand names are not translated. */
  name: string;

  /** The company whose product this is. */
  company: string;

  /** Strength and form as printed on the pack, e.g. "500 mg Tablette". */
  strength: Localized;

  /** Units per pack. */
  packSize?: Localized;

  /** Price in cents, to avoid floating-point errors. */
  priceMinor?: number;

  /** Whether a valid prescription is required. */
  prescriptionRequired: boolean;

  /** What the product is for, in the manufacturer's approved wording. */
  usage?: Localized;

  /** Category key — resolved to a display name through the dictionary. */
  category?: CategoryKey;

  /** Product photograph. Real image only. */
  image?: {
    src: string;
    alt: Localized;
    width: number;
    height: number;
  };

  /** Set false to hide from the listing without deleting the record. */
  listed: boolean;
};

export const products: Product[] = [];

/** Picks the right language out of a localized field. */
export function t(value: Localized | undefined, locale: Locale): string {
  return value ? value[locale] : "";
}
