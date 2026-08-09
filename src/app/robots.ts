import type { MetadataRoute } from "next";
import { INDEXING_ENABLED, SITE_URL } from "@/lib/env";

/**
 * robots.txt — blocks every crawler unless the host has explicitly switched
 * indexing on. See src/lib/env.ts for the switch itself.
 */
export default function robots(): MetadataRoute.Robots {
  if (!INDEXING_ENABLED) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The design system page is internal.
      disallow: "/style-preview",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
