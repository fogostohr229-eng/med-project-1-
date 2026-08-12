import type { Dictionary } from "@/dictionaries";

/**
 * Product catalogue — content as data, never hardcoded into a page.
 *
 * ⚠️ NOTHING IN THIS FILE MAY BE INVENTED — especially `usage`.
 *
 * Indications, strengths and warnings must be copied from the manufacturer's
 * approved source and may be tidied for readability — never originated or
 * filled in from general knowledge.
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

  /** The company whose product this is, when verified. */
  company?: string;

  /** Strength and form as a separate source field, when supplied. */
  strength?: string;

  /** Units per pack. */
  packSize?: string;

  /** Physical format of the listed item, kept separate from its pack size. */
  packType?: string;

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

export const products: Product[] = [
  {
    slug: "amoxicilline-500mg",
    name: "Amoxicilline 500mg",
    packType: "Box",
    packSize: "3 strips × 15 tabs = 45 tabs",
    sku: "SKU-7843001",
    stock: "low",
    priceMinor: 4500,
    category: "antibiotics",
    listed: true,
  },
  {
    slug: "azitromycine-azeetop-500mg",
    name: "Azitromycine/Azeetop 500mg",
    packType: "Box",
    packSize: "1 strip × 5 tabs = 5 tabs",
    sku: "SKU-5219429",
    stock: "low",
    priceMinor: 4500,
    category: "antibiotics",
    listed: true,
  },
  {
    slug: "doxycycline-100mg",
    name: "Doxycycline 100mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-4680084",
    stock: "low",
    priceMinor: 4500,
    category: "antibiotics",
    listed: true,
  },
  {
    slug: "ivermectine-12mg",
    name: "Ivermectine 12mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-4626655",
    stock: "low",
    priceMinor: 2000,
    category: "antiparasitic",
    listed: true,
  },
  {
    slug: "baclofen-10mg",
    name: "Baclofen 10mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-9496909",
    stock: "out",
    priceMinor: 4000,
    category: "muscle-and-joint",
    listed: true,
  },
  {
    slug: "baclofen-25mg",
    name: "Baclofen 25mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-9319316",
    stock: "out",
    priceMinor: 4500,
    category: "muscle-and-joint",
    listed: true,
  },
  {
    slug: "baclofen-50mg",
    name: "Baclofen 50mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-7347761",
    stock: "out",
    priceMinor: 5000,
    category: "muscle-and-joint",
    listed: true,
  },
  {
    slug: "buprenorfine-8mg",
    name: "Buprenorfine 8mg",
    packType: "Box",
    packSize: "1 strip × 7 tabs = 7 tabs",
    sku: "SKU-1859097",
    stock: "out",
    priceMinor: 7000,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "buprenorfine-plaster-5mcg",
    name: "Buprenorfine Plaster 5mcg",
    packType: "Plaster",
    packSize: "—",
    sku: "SKU-3333025",
    stock: "low",
    priceMinor: 5000,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "buprenorfine-plaster-10mcg",
    name: "Buprenorfine Plaster 10mcg",
    packType: "Plaster",
    packSize: "—",
    sku: "SKU-3340150",
    stock: "low",
    priceMinor: 6000,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "buprenorfine-plaster-20mcg",
    name: "Buprenorfine Plaster 20mcg",
    packType: "Plaster",
    packSize: "—",
    sku: "SKU-3357689",
    stock: "low",
    priceMinor: 7500,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "codeine-10mg",
    name: "Codeine 10mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-1691399",
    stock: "out",
    priceMinor: 7500,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "codeine-20mg",
    name: "Codeine 20mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-6263930",
    stock: "out",
    priceMinor: 8500,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "codeine-30mg",
    name: "Codeine 30mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-6607496",
    stock: "low",
    priceMinor: 8500,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "fentanyl-aurobindo-12mcg",
    name: "Fentanyl Aurobindo 12mcg",
    packType: "Plaster",
    packSize: "—",
    sku: "SKU-9399624",
    stock: "low",
    priceMinor: 3000,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "fentanyl-aurobindo-25mcg",
    name: "Fentanyl Aurobindo 25mcg",
    packType: "Plaster",
    packSize: "—",
    sku: "SKU-4909944",
    stock: "low",
    priceMinor: 4000,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "fentanyl-aurobindo-37mcg",
    name: "Fentanyl Aurobindo 37mcg",
    packType: "Plaster",
    packSize: "—",
    sku: "SKU-9416299",
    stock: "out",
    priceMinor: 5000,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "fentanyl-aurobindo-50mcg",
    name: "Fentanyl Aurobindo 50mcg",
    packType: "Plaster",
    packSize: "—",
    sku: "SKU-9412583",
    stock: "out",
    priceMinor: 6500,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "fentanyl-aurobindo-75mcg",
    name: "Fentanyl Aurobindo 75mcg",
    packType: "Plaster",
    packSize: "—",
    sku: "SKU-9430253",
    stock: "out",
    priceMinor: 7500,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "fentanyl-aurobindo-100mcg",
    name: "Fentanyl Aurobindo 100mcg",
    packType: "Plaster",
    packSize: "—",
    sku: "SKU-9437367",
    stock: "out",
    priceMinor: 9000,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "fentanyl-zuigtablet-200mcg",
    name: "Fentanyl zuigtablet 200mcg",
    packType: "Loose tab",
    packSize: "—",
    sku: "SKU-8342928",
    stock: "in",
    priceMinor: 4000,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "oxycodon-5mg",
    name: "Oxycodon 5mg",
    packType: "Loose tab",
    packSize: "—",
    sku: "SKU-9493990",
    stock: "out",
    priceMinor: 600,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "oxycodon-10mg",
    name: "Oxycodon 10mg",
    packType: "Loose tab",
    packSize: "—",
    sku: "SKU-9480036",
    stock: "out",
    priceMinor: 800,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "oxycodon-20mg",
    name: "Oxycodon 20mg",
    packType: "Loose tab",
    packSize: "—",
    sku: "SKU-9485268",
    stock: "out",
    priceMinor: 1000,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "oxycodon-40mg",
    name: "Oxycodon 40mg",
    packType: "Loose tab",
    packSize: "—",
    sku: "SKU-9957596",
    stock: "in",
    priceMinor: 1000,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "oxycodon-80mg",
    name: "Oxycodon 80mg",
    packType: "Loose tab",
    packSize: "—",
    sku: "SKU-2294190",
    stock: "out",
    priceMinor: 1500,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "tramadol-50mg",
    name: "Tramadol 50mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-9775853",
    stock: "low",
    priceMinor: 6000,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "tramadol-100mg",
    name: "Tramadol 100mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-6595215",
    stock: "low",
    priceMinor: 6500,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "tramadol-200mg",
    name: "Tramadol 200mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-2467462",
    stock: "low",
    priceMinor: 7500,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "tramadol-225mg",
    name: "Tramadol 225mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-3379116",
    stock: "low",
    priceMinor: 7500,
    category: "pain-relief",
    listed: true,
  },
  {
    slug: "pregabaline-300mg",
    name: "Pregabaline 300mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-2044254",
    stock: "low",
    priceMinor: 6000,
    category: "nerve-pain",
    listed: true,
  },
  {
    slug: "bromazepam-6mg",
    name: "Bromazepam 6mg",
    packType: "Box",
    packSize: "1 strip × 20 tabs = 20 tabs",
    sku: "SKU-9224064",
    stock: "low",
    priceMinor: 4500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "clonazepam-2mg",
    name: "Clonazepam 2mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-7521058",
    stock: "low",
    priceMinor: 5500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "diazepam-10mg",
    name: "Diazepam 10mg",
    packType: "Box",
    packSize: "2 strips × 15 tabs = 30 tabs",
    sku: "SKU-7659093",
    stock: "low",
    priceMinor: 6000,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "dormicum-15mg",
    name: "Dormicum 15mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-3628431",
    stock: "low",
    priceMinor: 7500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "lorazepam-2-5mg",
    name: "Lorazepam 2.5mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-9103928",
    stock: "low",
    priceMinor: 6500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "lormetzepam-1mg",
    name: "Lormetzepam 1mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-4484964",
    stock: "out",
    priceMinor: 7500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "lormetzepam-2mg",
    name: "Lormetzepam 2mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-3974250",
    stock: "low",
    priceMinor: 8000,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "nitrazepam-5mg",
    name: "Nitrazepam 5mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-8302057",
    stock: "out",
    priceMinor: 7000,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "nitrazepam-10mg",
    name: "Nitrazepam 10mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-1197215",
    stock: "low",
    priceMinor: 7500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "oxazepam-10mg",
    name: "Oxazepam 10mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-9597141",
    stock: "out",
    priceMinor: 7500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "oxazepam-50mg",
    name: "Oxazepam 50mg",
    packType: "Box",
    packSize: "2 strips × 10 tabs = 20 tabs",
    sku: "SKU-8570800",
    stock: "low",
    priceMinor: 8500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "temazepam-10mg",
    name: "Temazepam 10mg",
    packType: "Box",
    packSize: "3 strips × 30 tabs = 90 tabs",
    sku: "SKU-9542881",
    stock: "out",
    priceMinor: 8000,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "temazepam-20mg",
    name: "Temazepam 20mg",
    packType: "Box",
    packSize: "2 strips × 10 tabs = 20 tabs",
    sku: "SKU-3947297",
    stock: "low",
    priceMinor: 9500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "xanax-1mg",
    name: "Xanax 1mg",
    packType: "Box",
    packSize: "2 strips × 15 tabs = 30 tabs",
    sku: "SKU-2237293",
    stock: "low",
    priceMinor: 6500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "xanax-2mg",
    name: "Xanax 2mg",
    packType: "Loose tab",
    packSize: "—",
    sku: "SKU-9553888",
    stock: "out",
    priceMinor: 7000,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "zolpidem-belbien-10mg",
    name: "Zolpidem Belbien 10mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-8835301",
    stock: "low",
    priceMinor: 6500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "zolpidem-lunata-10mg",
    name: "Zolpidem Lunata 10mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-8317265",
    stock: "low",
    priceMinor: 6500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "zolpidem-sandoz-10mg",
    name: "Zolpidem Sandoz 10mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-1715055",
    stock: "low",
    priceMinor: 6500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "zolpidem-zoltrate-10mg",
    name: "Zolpidem Zoltrate 10mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-5801199",
    stock: "low",
    priceMinor: 6000,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "zopiclon-7-5mg-blauw",
    name: "Zopiclon 7.5mg Blauw",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-3697608",
    stock: "low",
    priceMinor: 6000,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "zopiclon-7-5mg-wit",
    name: "Zopiclon 7.5mg Wit",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-6633990",
    stock: "low",
    priceMinor: 6000,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "zopiclon-10mg-blue",
    name: "Zopiclon 10mg Blue",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-3606520",
    stock: "out",
    priceMinor: 6500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "zopiclon-10mg-white",
    name: "Zopiclon 10mg White",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-8454531",
    stock: "low",
    priceMinor: 6500,
    category: "anxiety-and-sleep",
    listed: true,
  },
  {
    slug: "armodafinil-150mg",
    name: "Armodafinil 150mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-3295925",
    stock: "low",
    priceMinor: 5000,
    category: "wakefulness-and-focus",
    listed: true,
  },
  {
    slug: "modafinil-200mg",
    name: "Modafinil 200mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-6400861",
    stock: "low",
    priceMinor: 5000,
    category: "wakefulness-and-focus",
    listed: true,
  },
  {
    slug: "dexamfetamine-tentin-5mg",
    name: "Dexamfetamine Tentin 5mg",
    packType: "Box",
    packSize: "1 strip × 30 tabs = 30 tabs",
    sku: "SKU-7680587",
    stock: "low",
    priceMinor: 7500,
    category: "adhd-and-focus",
    listed: true,
  },
  {
    slug: "ritalin-10mg",
    name: "Ritalin 10mg",
    packType: "Box",
    packSize: "2 strips × 15 tabs = 30 tabs",
    sku: "SKU-8753519",
    stock: "low",
    priceMinor: 8500,
    category: "adhd-and-focus",
    listed: true,
  },
  {
    slug: "quatepine-100mg",
    name: "Quatepine 100mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-2026096",
    stock: "low",
    priceMinor: 6000,
    category: "mental-health",
    listed: true,
  },
  {
    slug: "quatepine-200mg",
    name: "Quatepine 200mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-5221618",
    stock: "low",
    priceMinor: 6500,
    category: "mental-health",
    listed: true,
  },
  {
    slug: "quatepine-300mg",
    name: "Quatepine 300mg",
    packType: "Box",
    packSize: "3 strips × 10 tabs = 30 tabs",
    sku: "SKU-2077856",
    stock: "low",
    priceMinor: 7000,
    category: "mental-health",
    listed: true,
  },
  {
    slug: "cenforce-100mg",
    name: "Cenforce 100mg",
    packType: "Box",
    packSize: "1 strip × 10 tabs = 10 tabs",
    sku: "SKU-6927430",
    stock: "out",
    priceMinor: 1495,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "cenforce-150mg",
    name: "Cenforce 150mg",
    packType: "Box",
    packSize: "1 strip × 10 tabs = 10 tabs",
    sku: "SKU-8614191",
    stock: "out",
    priceMinor: 1500,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "cenforce-200mg",
    name: "Cenforce 200mg",
    packType: "Box",
    packSize: "1 strip × 10 tabs = 10 tabs",
    sku: "SKU-9483265",
    stock: "low",
    priceMinor: 1750,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "kamagra-100mg",
    name: "Kamagra 100mg",
    packType: "Box",
    packSize: "1 strip × 4 tabs = 4 tabs",
    sku: "SKU-4326555",
    stock: "low",
    priceMinor: 1000,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "kamagra-oral-jelly-100mg",
    name: "Kamagra Oral Jelly 100mg",
    packType: "Box",
    packSize: "1 strip × 7 tabs = 7 tabs",
    sku: "SKU-5632563",
    stock: "low",
    priceMinor: 2000,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "lovegra-100mg",
    name: "Lovegra 100mg",
    packType: "Box",
    packSize: "1 strip × 4 tabs = 4 tabs",
    sku: "SKU-3531264",
    stock: "low",
    priceMinor: 995,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "sildalist-120mg",
    name: "Sildalist 120mg",
    packType: "Box",
    packSize: "1 strip × 10 tabs = 10 tabs",
    sku: "SKU-8768696",
    stock: "low",
    priceMinor: 1750,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "sildenafil-cobra-120mg",
    name: "Sildenafil Cobra 120mg",
    packType: "Box",
    packSize: "1 strip × 5 tabs = 5 tabs",
    sku: "SKU-4040032",
    stock: "low",
    priceMinor: 1500,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "super-kamagra-160mg",
    name: "Super Kamagra 160mg",
    packType: "Box",
    packSize: "1 strip × 4 tabs = 4 tabs",
    sku: "SKU-6456455",
    stock: "low",
    priceMinor: 1795,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "vidalista-20mg",
    name: "Vidalista 20mg",
    packType: "Box",
    packSize: "1 strip × 10 tabs = 10 tabs",
    sku: "SKU-6836534",
    stock: "out",
    priceMinor: 1500,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "vidalista-40mg",
    name: "Vidalista 40mg",
    packType: "Box",
    packSize: "1 strip × 10 tabs = 10 tabs",
    sku: "SKU-7040413",
    stock: "low",
    priceMinor: 1600,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "vidalista-60mg",
    name: "Vidalista 60mg",
    packType: "Box",
    packSize: "1 strip × 10 tabs = 10 tabs",
    sku: "SKU-8710703",
    stock: "out",
    priceMinor: 1700,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "vidalista-80mg",
    name: "Vidalista 80mg",
    packType: "Box",
    packSize: "1 strip × 10 tabs = 10 tabs",
    sku: "SKU partially cut off",
    stock: "unknown",
    priceMinor: 1800,
    category: "erectile-health",
    listed: true,
  },
  {
    slug: "manjaro-2-5mg",
    name: "Manjaro 2.5mg",
    packType: "—",
    packSize: "—",
    sku: "SKU-4348156",
    stock: "out",
    priceMinor: 20000,
    category: "weight-management",
    listed: true,
  },
  {
    slug: "manjaro-5mg",
    name: "Manjaro 5mg",
    packType: "—",
    packSize: "—",
    sku: "SKU-7056278",
    stock: "low",
    priceMinor: 25000,
    category: "weight-management",
    listed: true,
  },
  {
    slug: "manjaro-7-5mg",
    name: "Manjaro 7.5mg",
    packType: "—",
    packSize: "—",
    sku: "SKU-5147132",
    stock: "low",
    priceMinor: 30000,
    category: "weight-management",
    listed: true,
  },
  {
    slug: "ozempic-1mg-novo-nordisk",
    name: "Ozempic 1mg Novo Nordisk",
    packType: "Loose pen",
    packSize: "—",
    sku: "SKU-9515272",
    stock: "out",
    priceMinor: 29000,
    category: "diabetes-and-metabolic-health",
    listed: true,
  },
];
