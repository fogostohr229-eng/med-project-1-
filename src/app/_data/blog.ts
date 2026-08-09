import type { Post, PostCategoryKey } from "./posts";
import { posts } from "./posts";
import { placeholderPosts } from "./placeholder-posts";
import { USE_PLACEHOLDER_CATALOGUE } from "@/lib/catalogue";
import { copy } from "@/dictionaries";

/**
 * The single way pages read the blog — the mirror of `catalogue()`.
 *
 * Real posts in `posts.ts` always win. The placeholder set only fills in while
 * that file is empty, so the page presents as finished. The two never mix, and
 * no page needs to know which one it is showing.
 *
 * It shares `USE_PLACEHOLDER_CATALOGUE` on purpose: one switch turns all
 * invented content off at once, and a deployment with a real catalogue and a
 * placeholder blog would be a strange half-state nobody asked for.
 */
export function blogIndex(): Post[] {
  const listed = posts.length > 0
    ? posts
    : USE_PLACEHOLDER_CATALOGUE
      ? placeholderPosts
      : [];

  return [...listed].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
}

export function postBySlug(slug: string): Post | undefined {
  return blogIndex().find((post) => post.slug === slug);
}

/**
 * Categories present in the blog, with how many posts each holds.
 *
 * Ordered by the copy file rather than by count, so the sidebar reads the same
 * way every time rather than reshuffling itself whenever something is
 * published.
 */
export function postCategoryCounts(): { key: PostCategoryKey; count: number }[] {
  const all = blogIndex();
  return (Object.keys(copy.postCategories) as PostCategoryKey[])
    .map((key) => ({
      key,
      count: all.filter((post) => post.category === key).length,
    }))
    .filter((row) => row.count > 0);
}

/** The most recent posts in the same category, for the foot of a post page. */
export function relatedPosts(post: Post, limit = 3): Post[] {
  return blogIndex()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, limit);
}
