"use client";

import Link from "next/link";
import { useState } from "react";
import { PostCard } from "./PostCard";
import type { Post } from "../_data/posts";
import { copy } from "@/dictionaries";

/**
 * The article grid, with "Load more".
 *
 * ── WHY EVERY ARTICLE IS IN THE HTML ─────────────────────────────────────────
 *
 * The usual "load more" fetches the next page from the server on click. Here
 * the whole list is rendered by the server and this component only decides how
 * much of it is *shown* — so every article and every link to it is in the HTML
 * whether or not JavaScript has run, and a crawler sees the complete index
 * rather than the first six.
 *
 * The hidden ones are hidden with `hidden`, not removed, for the same reason:
 * they stay in the document, in order, findable by the browser's own find-in-
 * page. When the list is long enough to be worth paginating properly, that
 * becomes real routes at `/blog/page/2` — not an infinite scroll, which is a
 * dead end for search engines and for anyone trying to get back to where they
 * were.
 */

const PAGE = 6;

export function BlogIndex({ posts }: { posts: Post[] }) {
  const [shown, setShown] = useState(PAGE);
  const hasMore = shown < posts.length;

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {posts.map((post, index) => (
          <li key={post.slug} hidden={index >= shown}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>

      <div className="mt-10 flex justify-center">
        {hasMore ? (
          <button
            type="button"
            onClick={() => setShown((n) => n + PAGE)}
            className="btn btn-secondary"
          >
            {copy.blog.loadMore}
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        ) : (
          <p className="text-sm" style={{ color: "var(--text-subtle)" }}>
            {copy.blog.allLoaded}
          </p>
        )}
      </div>

      {/* A plain link out, for anyone who would rather browse than press a
          button — and a crawlable route to the catalogue from a page that is
          otherwise all article links. */}
      <div className="mt-6 flex justify-center">
        <Link href="/products" className="link text-sm font-medium">
          {copy.products.title}
        </Link>
      </div>
    </>
  );
}
