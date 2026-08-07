/**
 * Blog posts — content as data.
 *
 * ⚠️ Health content carries the same rule as the product catalogue: nothing
 * invented. A blog post on a medicine store's domain reads as medical advice
 * whether or not it is labelled as such. Copy must come from swiss, ideally
 * reviewed by a pharmacist, and be run through Originality before it ships.
 *
 * The array is deliberately empty until real posts exist.
 */

export type Post = {
  /** URL segment, lowercase and hyphenated. */
  slug: string;

  /** Post title. Keep under 60 characters so it works as a page title too. */
  title: string;

  /** One-sentence summary, used on the listing and as the meta description. */
  excerpt: string;

  /** ISO date, e.g. "2026-08-07". */
  publishedAt: string;

  /** Who wrote it. Health content should name a real, accountable author. */
  author: string;

  /**
   * Who reviewed it for medical accuracy, if anyone. Shown on the post so
   * readers can see the content was checked.
   */
  reviewedBy?: string;

  /** Post body as Markdown. */
  body: string;
};

export const posts: Post[] = [];

/** Newest first. */
export function sortedPosts(): Post[] {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
