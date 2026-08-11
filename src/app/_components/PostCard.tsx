import Link from "next/link";
import type { Post } from "../_data/posts";
import { PostArt } from "./PostArt";
import { formatDate } from "@/lib/format";
import { copy, fill } from "@/dictionaries";

/**
 * One article in the grid.
 *
 * Built like `ProductCard` and for the same reason: the blog index, the "more
 * in this section" row at the foot of a post, and anywhere articles appear
 * later all render this, so an article cannot start looking different depending
 * on which page you found it on.
 *
 * The whole card is NOT one link. The picture and the title are each links to
 * the article and the arrow is part of the title's link, which gives a phone
 * two large targets and keeps the markup valid.
 */
export function PostCard({ post }: { post: Post }) {
  const href = `/blog/${post.slug}`;

  return (
    <article className="card photo-card">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="photo-card-media"
      >
        <PostArt slug={post.slug} category={post.category} />
      </Link>

      <div className="photo-card-body">
        <p className="post-tag">{copy.postCategories[post.category]}</p>

        <h3 className="mt-2 text-base">
          <Link
            href={href}
            className="link-quiet"
            style={{ color: "var(--text)" }}
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
          {post.excerpt}
        </p>

        {/* Pinned to the bottom so a row of cards lines its dates up, however
            long the titles above them run. */}
        <div
          className="photo-card-foot border-t"
          style={{ borderColor: "var(--border)", paddingTop: "1rem" }}
        >
          {/* text-xs, not text-sm: at three columns the date plus the reading
              time wrapped onto a second line beside the arrow, which left every
              card in the row a different height in a way that read as sloppy
              rather than deliberate. min-w-0 lets it shrink instead of
              pushing. */}
          <p className="min-w-0 text-xs" style={{ color: "var(--text-subtle)" }}>
            <time dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>
            {" · "}
            {fill(copy.blog.readingTime, { count: post.readingMinutes })}
          </p>

          <Link
            href={href}
            className="link-quiet shrink-0"
            aria-label={post.title}
            style={{ color: "var(--accent)" }}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
