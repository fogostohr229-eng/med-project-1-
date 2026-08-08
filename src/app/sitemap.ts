import type { MetadataRoute } from "next";
import { INDEXING_ENABLED, SITE_URL } from "@/lib/env";
import { defaultLocale, locales } from "@/lib/i18n";

/** Pages that exist in every language. `/style-preview` is excluded. */
const paths = ["", "/products", "/about", "/blog", "/contact"];

/**
 * The sitemap stays empty until indexing is switched on.
 *
 * Each URL lists its translations under `alternates.languages`, which is how
 * Google is told the German and English pages are the same content rather than
 * duplicates competing with each other.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!INDEXING_ENABLED) return [];

  const now = new Date();

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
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
