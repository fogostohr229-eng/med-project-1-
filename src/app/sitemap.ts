import type { MetadataRoute } from "next";
import { INDEXING_ENABLED, SITE_URL } from "@/lib/env";
import { defaultLocale, locales } from "@/lib/i18n";
import { catalogue } from "./_data/catalogue";

/**
 * Pages that exist in every language.
 *
 * `/style-preview` is excluded because it is internal, and `/enquiry` because it
 * shows whatever one visitor happened to add — there is nothing there to index.
 */
const staticPaths = [
  "",
  "/products",
  "/about",
  "/blog",
  "/faq",
  "/contact",
  "/imprint",
  "/privacy",
  "/terms",
];

/** Priority for a path. The homepage leads; product pages matter more than prose. */
function priorityFor(path: string): number {
  if (path === "") return 1;
  if (path === "/products") return 0.9;
  if (path.startsWith("/products/")) return 0.8;
  // Legal pages must be reachable and indexable, but they are not what anyone
  // is searching for.
  if (["/imprint", "/privacy", "/terms"].includes(path)) return 0.3;
  return 0.7;
}

/**
 * The sitemap stays empty until indexing is switched on.
 *
 * Every URL lists its translations under `alternates.languages`, which is how
 * Google is told the German and English pages are the same content rather than
 * duplicates competing with each other.
 *
 * Product pages are generated from the catalogue rather than listed by hand, so
 * a new product cannot be added and then quietly left out of the sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!INDEXING_ENABLED) return [];

  const now = new Date();

  const paths = [
    ...staticPaths,
    ...catalogue().map((product) => `/products/${product.slug}`),
  ];

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: priorityFor(path),
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((l) => [l, `${SITE_URL}/${l}${path}`]),
          ),
          "x-default": `${SITE_URL}/${defaultLocale}${path}`,
        },
      },
    })),
  );
}
