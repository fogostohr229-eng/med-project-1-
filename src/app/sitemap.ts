import type { MetadataRoute } from "next";
import { INDEXING_ENABLED, SITE_URL } from "@/lib/env";
import { catalogue } from "./_data/catalogue";
import { sortedPosts } from "./_data/posts";

/**
 * Every fixed page on the site.
 *
 * `/style-preview` is excluded because it is internal, and `/cart` because it
 * shows whatever one visitor happened to add — there is nothing there to index.
 */
const staticPaths = [
  "",
  "/products",
  "/about",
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
 * There is no `alternates.languages` block: the site serves one language, so no
 * URL here has a translation to declare. A second market gets its own site on
 * its own domain, with its own sitemap.
 *
 * Product pages are generated from the catalogue rather than listed by hand, so
 * a new product cannot be added and then quietly left out of the sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!INDEXING_ENABLED) return [];

  const now = new Date();

  const paths = [
    ...staticPaths,
    // Listed only once it has posts. A sitemap that points at an empty page is
    // an instruction to go and index nothing. Matches the `noindex` the blog
    // page sets on itself while `posts` is empty.
    ...(sortedPosts().length > 0 ? ["/blog"] : []),
    ...catalogue().map((product) => `/products/${product.slug}`),
  ];

  return paths.map((path) => ({
    url: `${SITE_URL}${path || "/"}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: priorityFor(path),
  }));
}
