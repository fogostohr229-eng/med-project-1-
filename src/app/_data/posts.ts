import type { Localized } from "./products";

/**
 * Blog posts — content as data.
 *
 * ⚠️ Health content carries the same rule as the product catalogue: nothing
 * invented. A post on a site that lists medicines reads as advice whether or
 * not it is labelled as such, so copy must come from swiss, ideally reviewed by
 * a pharmacist, and be run through Originality before it ships.
 *
 * The array is deliberately empty until real posts exist.
 */
export type Post = {
  slug: string;
  /** Keep under 60 characters so it works as a page title too. */
  title: Localized;
  excerpt: Localized;
  /** ISO date, e.g. "2026-08-07". */
  publishedAt: string;
  /** Health content should name a real, accountable author. */
  author: string;
  /** Who checked it for accuracy, shown on the post. */
  reviewedBy?: string;
  body: Localized;
};

export const posts: Post[] = [];

/** Newest first. */
export function sortedPosts(): Post[] {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
