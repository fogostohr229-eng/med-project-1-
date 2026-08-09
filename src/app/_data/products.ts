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


/**
 * The written content for one product — the part a stock system does not hold.
 *
 * A backend stores facts: name, price, pack size, SKU. It almost never stores
 * the description a search engine ranks, the use cases a customer searches for,
 * or the questions they ask before buying. That copy has to be written, so it
 * lives here, keyed by slug, and is merged onto the product automatically.
 *
 * That split is the point: connect a backend and it supplies the facts, while
 * this file keeps supplying the words. Neither overwrites the other.
 */
export type ProductContent = {
  /** 150–160 characters. What Google shows under the title. */
  metaDescription?: string;

  /** Two or three paragraphs. The main body of the product page. */
  overview?: string[];

  /** What it is used for, as a list. Often the exact phrase people search. */
  useCases?: string[];

  /** Directions, in the manufacturer's approved wording. */
  howToUse?: string;

  /** Questions this product gets asked, rendered with FAQ structured data. */
  faq?: { question: string; answer: string }[];
};

/** Category keys. The display name for each lives in the dictionaries. */
export type CategoryKey = keyof Dictionary["categories"];

/**
 * Availability, as a stock system reports it.
 *
 * Three states rather than a number on purpose. A count is a promise that goes
 * stale between the page being built and the customer reading it; "low" stays
 * true for longer and cannot be read as a guarantee that four of something are
 * sitting on a shelf. `unknown` exists so a record whose stock has never been
 * reported renders honestly instead of defaulting to "in stock" — §2 applies to
 * availability exactly as it applies to a phone number.
 */
export type StockState = "in" | "low" | "out" | "unknown";

export type Product = {
  /** URL segment, lowercase and hyphenated. */
  slug: string;

  /** Exactly as it appears on the pack. Brand names are not translated. */
  name: string;

  /** The company whose product this is. */
  company: string;

  /** Strength and form as printed on the pack, e.g. "500 mg Tablette". */
  strength: string;

  /** Units per pack. */
  packSize?: string;

  /**
   * The warehouse's own article number.
   *
   * This is the one field a stock system owns outright. It is also the field
   * that identifies a product no matter what the name on the card says — two
   * listings with different names and the same SKU are the same item — so a
   * SKU is only ever copied from the system that issued it, never carried over
   * from somebody else's catalogue.
   */
  sku?: string;

  /** Availability, as reported. Absent means never reported. */
  stock?: StockState;

  /** Price in cents, to avoid floating-point errors. */
  priceMinor?: number;

  /** Whether a valid prescription is required. */
  prescriptionRequired: boolean;

  /** What the product is for, in the manufacturer's approved wording. */
  usage?: string;

  /** Category key — resolved to a display name through the dictionary. */
  category?: CategoryKey;

  /** Product photograph. Real image only. */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };

  /** Set false to hide from the listing without deleting the record. */
  listed: boolean;

  /**
   * Written content, merged in from `product-content.ts` by `catalogue()`.
   * Never set this by hand on a product record — a backend cannot supply it,
   * and keeping the two apart is what lets each be replaced independently.
   */
  content?: ProductContent;
};

export const products: Product[] = [];
