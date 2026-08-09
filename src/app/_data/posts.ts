import type { Dictionary } from "@/dictionaries";

/**
 * Blog posts — content as data.
 *
 * ⚠️ Health content carries the same rule as the product catalogue: nothing
 * invented. A post on a site that lists medicines reads as advice whether or
 * not it is labelled as such, so copy must come from swiss, ideally reviewed by
 * a pharmacist, and be run through Originality before it ships.
 *
 * The array is deliberately empty until real posts exist. While it is empty,
 * `placeholder-posts.ts` fills the page so the design can be shown — the same
 * arrangement as the catalogue, and the two never mix.
 */

/** Category keys. The display name for each lives in the dictionaries. */
export type PostCategoryKey = keyof Dictionary["postCategories"];

export type Post = {
  slug: string;
  /** Keep under 60 characters so it works as a page title too. */
  title: string;
  excerpt: string;
  /** ISO date, e.g. "2026-08-07". */
  publishedAt: string;
  /** Health content should name a real, accountable author. */
  author: string;
  /** Who checked it for accuracy, shown on the post. */
  reviewedBy?: string;
  category: PostCategoryKey;
  /**
   * Reading time in minutes.
   *
   * Stored rather than computed from the body length: a computed figure changes
   * every time a sentence is edited, and the number on the card would stop
   * matching the number in a share card generated an hour earlier.
   */
  readingMinutes: number;
  /** Paragraphs. Rendered in order on the post page. */
  body: string[];
};

export const posts: Post[] = [];

/** Newest first. */
export function sortedPosts(): Post[] {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
