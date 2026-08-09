/**
 * JSON-LD structured data.
 *
 * This is the machine-readable description of what each page IS, and it is what
 * produces rich results — the star ratings, breadcrumb trails and price lines
 * that appear under a search result rather than a bare blue link.
 *
 * Two rules hold everything here honest:
 *
 * 1. Structured data must describe what is actually on the page. Claiming a
 *    rating or an offer the page does not show is exactly what earns a manual
 *    penalty, so every builder below takes its values from the same data the
 *    page renders.
 * 2. Nothing unconfirmed is emitted. An unset business fact is omitted rather
 *    than guessed, the same rule the visible pages follow.
 */

import type { Product } from "@/app/_data/products";
import { isTodo, siteFacts } from "./site-facts";
import { stockAvailability } from "./stock";
import { SITE_URL } from "./env";
import { CURRENCY, LOCALE_TAG } from "./format";
import type { Crumb } from "@/app/_components/Breadcrumbs";

/** Absolute URL for an in-site path. Schema.org wants absolute, never relative. */
function url(path: string): string {
  return `${SITE_URL}${path}`;
}

/** Drops keys whose value is undefined, so no empty fields reach the output. */
function compact<T extends Record<string, unknown>>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined),
  ) as T;
}

/**
 * The organisation behind the site, and the site itself.
 *
 * Emitted once from the layout, with `@id` values the other blocks point at, so
 * the whole site describes one organisation rather than repeating a different
 * copy on every page.
 */
export function organisationSchema() {
  const email = siteFacts.contact.email;
  const phone = siteFacts.contact.phone;
  const legalName = siteFacts.legalName;

  const contactPoint =
    !isTodo(email) || !isTodo(phone)
      ? compact({
          "@type": "ContactPoint",
          contactType: "customer support",
          email: isTodo(email) ? undefined : email,
          telephone: isTodo(phone) ? undefined : phone,
        })
      : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      compact({
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: siteFacts.name,
        legalName: isTodo(legalName) ? undefined : legalName,
        description: siteFacts.tagline,
        url: SITE_URL,
        contactPoint,
      }),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: siteFacts.name,
        url: url("/"),
        inLanguage: LOCALE_TAG,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

/** The trail, from the same array the visible breadcrumbs are built from. */
export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      // The last crumb is the current page and has no href of its own.
      item: crumb.href ? url(crumb.href) : undefined,
    })),
  };
}

/**
 * One product.
 *
 * `availability` is deliberately absent. We do not track stock, and claiming
 * InStock for something we cannot confirm is a false statement to a search
 * engine. Same reasoning for `aggregateRating`: the site has no per-product
 * reviews, so it must not claim any.
 */
export function productSchema(product: Product) {
  const offer =
    product.priceMinor !== undefined
      ? compact({
          "@type": "Offer",
          price: (product.priceMinor / 100).toFixed(2),
          priceCurrency: CURRENCY,
          url: url(`/products/${product.slug}`),
          // Only when a stock state has actually been reported. An absent
          // `availability` is read as unknown; a guessed `InStock` is a fact
          // Google republishes under the client's name.
          availability: product.stock
            ? stockAvailability(product.stock)
            : undefined,
        })
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url(`/products/${product.slug}`)}#product`,
    name: product.name,
    ...compact({
      // Both candidates are rendered on the page, so this describes what is
      // actually there. `metaDescription` is deliberately not used: it is
      // written for the search result and never appears on the page itself.
      description: product.content?.overview?.[0] ?? product.usage,
      // The article number is shown in the specification table, so declaring it
      // describes the page rather than adding to it.
      sku: product.sku,
      offers: offer,
    }),
    brand: { "@type": "Brand", name: product.company },
    url: url(`/products/${product.slug}`),
    // Whether a prescription is needed is a real, checkable property, so it is
    // safe to state — and it is the single most useful thing to state here.
    additionalProperty: {
      "@type": "PropertyValue",
      name: "prescriptionRequired",
      value: product.prescriptionRequired,
    },
    isRelatedTo: { "@id": `${SITE_URL}/#organization` },
  };
}

/**
 * The FAQ page.
 *
 * Google will show these answers directly in a search result, which is exactly
 * why `_data/faq.ts` carries no question about delivery, payment or returns —
 * a plausible-sounding answer there would become a promise published under our
 * name. Every answer must be true of the site as built.
 */
export function faqSchema(
  items: { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** The catalogue listing, as an ordered list of the products it links to. */
export function productListSchema(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: products.length,
    itemListElement: products.map((product, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: product.name,
      url: url(`/products/${product.slug}`),
    })),
  };
}
