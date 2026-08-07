import type { MetadataRoute } from "next";
import { INDEXING_ENABLED, SITE_URL } from "@/lib/env";

/**
 * The sitemap stays empty until indexing is switched on, so there is nothing
 * to submit or discover while the site is still being built.
 *
 * Add real routes here as pages become real — never list a placeholder page.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!INDEXING_ENABLED) return [];

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
