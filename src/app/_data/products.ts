/**
 * Product catalogue — content as data, never hardcoded into a page.
 *
 * The site is a marketplace: it lists the products of the medicine companies
 * swiss works with, so a customer can find everything in one place instead of
 * walking to a pharmacy. The companies own the products; the site presents
 * them.
 *
 * ⚠️ NOTHING IN THIS FILE MAY BE INVENTED — especially `usage` and
 * `prescriptionRequired`.
 *
 * A product name is not enough to write what a medicine is for. Indications,
 * strengths and warnings must be copied from the manufacturer's approved
 * source (pack insert, product datasheet, or the company's own published
 * listing) and may be tidied for readability — never originated, paraphrased
 * into a claim, or filled in from general knowledge.
 *
 * `prescriptionRequired` drives what a customer is allowed to order. Getting
 * it wrong on a single item is a safety problem, not a display bug.
 */

export type Product = {
  /** URL segment, e.g. "paracetamol-500mg". Lowercase, hyphenated. */
  slug: string;

  /** Exactly as it appears on the pack. */
  name: string;

  /** The company whose product this is. */
  company: string;

  /**
   * Strength and form as printed on the pack, e.g. "500 mg tablet".
   * Never abbreviate or normalise what the pack says.
   */
  strength: string;

  /** Units per pack, e.g. "Strip of 10 tablets". */
  packSize?: string;

  /** Price in the smallest currency unit (paise) to avoid float errors. */
  priceMinor?: number;

  /** ISO 4217 code, e.g. "INR". */
  currency?: string;

  /**
   * Whether a valid prescription is required. Must be correct for every item.
   */
  prescriptionRequired: boolean;

  /**
   * What the product is for, in the manufacturer's approved wording.
   * If there is no approved source to hand, leave it out — an empty field is
   * safe, a guessed one is not.
   */
  usage?: string;

  /** Category for filtering, e.g. "Pain relief". Supplied by swiss. */
  category?: string;

  /** Product photograph. Real image only — never a mocked-up pack shot. */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };

  /** Set false to hide from the listing without deleting the record. */
  listed: boolean;
};

export const products: Product[] = [];

/** Formats a price for display from its minor units. */
export function formatPrice(priceMinor: number, currency: string): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(priceMinor / 100);
}

/** Distinct categories present in the catalogue, for filtering later. */
export function categories(): string[] {
  return [
    ...new Set(products.flatMap((p) => (p.category ? [p.category] : []))),
  ].sort();
}
