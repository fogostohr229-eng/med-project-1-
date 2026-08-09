import type { ProductContent } from "./products";

/**
 * The written content for each product, keyed by slug.
 *
 * ── WHY THIS FILE EXISTS SEPARATELY ──────────────────────────────────────────
 *
 * A stock backend holds facts: name, manufacturer, pack size, price, SKU. It
 * does not hold the description a search engine ranks, the use cases customers
 * actually type into Google, or the questions they ask before buying. That copy
 * has to be written by a person.
 *
 * Keeping it here rather than in the product record means the two can be
 * replaced independently: connect a real backend tomorrow and it supplies the
 * facts while this file keeps supplying the words. Nothing has to be merged by
 * hand, and reconnecting the backend cannot wipe the copy.
 *
 * A product with no entry here still works — it simply shows the short
 * description and its specifications. Content is added product by product,
 * best-selling first, rather than all-or-nothing.
 *
 * ── ⚠️ THE RULE FOR REAL MEDICINES ───────────────────────────────────────────
 *
 * Everything below describes INVENTED products, so it is safe to write freely.
 * None of these correspond to a real medicine, so no claim is being made about
 * anything that exists.
 *
 * For a REAL product this file may only rephrase what the manufacturer has
 * already approved. What a medicine treats, who should not take it and how it
 * is taken are regulated statements. Writing a plausible-sounding indication is
 * not an SEO decision — it is publishing medical advice nobody signed off, and
 * Google holds health pages to a higher standard precisely because of it.
 *
 * ── HOW TO WRITE IT SO IT RANKS ──────────────────────────────────────────────
 *
 * - `metaDescription` — 150–160 characters, mentions the product AND what it is
 *   for. This is the sentence under the blue link; it is what earns the click.
 * - `overview` — two or three real paragraphs. Thin product pages are the single
 *   most common reason a catalogue does not rank.
 * - `useCases` — phrase these the way a customer would search, not the way a
 *   pharmacist would write. "Headache" beats "cephalalgia".
 * - `faq` — real questions. These get FAQ structured data on the product page,
 *   which is what wins the expandable answers under a search result.
 */
export const productContent: Record<string, ProductContent> = {
  "algexin-500": {
    metaDescription: "Algexin 500 mg tablets from Northwind Labs — everyday relief from headache, toothache and muscular aches. Pack of 16, no prescription needed.",

    overview: [
        "Algexin is an everyday painkiller in a 500 mg tablet, made by Northwind Labs. It is intended for the ordinary aches most people reach for something for: a headache that will not shift, a sore tooth before a dental appointment, or stiffness after a long day on your feet.",
        "Each pack holds 16 tablets, which is the size most households keep in a drawer rather than a bulk pack that sits unused past its date. No prescription is needed, so it can be ordered directly.",
        "If you are unsure whether Algexin suits you — particularly if you already take other medicines — ask a pharmacist before starting. Read the leaflet inside the pack before use.",
      ],

    useCases: [
        "Headache and tension headache",
        "Toothache and pain after dental work",
        "Muscular aches and stiffness",
        "Period pain",
        "Aches that come with a cold or fever",
      ],

    howToUse: "Adults and children over 12: one tablet with water, up to three times a day, leaving at least four hours between doses. Do not take more than three tablets in 24 hours. Do not use for more than three days in a row without asking a pharmacist or doctor.",

    faq: [
      {
        question: "Do I need a prescription for Algexin?",
        answer: "No. Algexin 500 mg is available without a prescription and is marked as such on this page. Items that do need one are labelled “Prescription required” on the listing itself.",
      },
      {
        question: "What is the difference between Algexin and Algexin Forte?",
        answer: "Algexin is 500 mg in a pack of 16. Algexin Forte is 1000 mg in a pack of 8, intended for more persistent aches. Both are made by Northwind Labs. Do not take the two together.",
      },
      {
        question: "How many can I take in a day?",
        answer: "No more than three tablets in 24 hours, with at least four hours between them. If the pain has not eased after three days, stop and speak to a pharmacist or doctor rather than continuing.",
      },
    ],
  },
};

/** The written content for one product, or undefined if none has been written. */
export function contentFor(slug: string): ProductContent | undefined {
  return productContent[slug];
}
