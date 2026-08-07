import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { EmptyState } from "../_components/EmptyState";
import { sortedPosts } from "../_data/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Health and product notes to help you choose what you need, with sources cited.",
  alternates: { canonical: "/blog" },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  const posts = sortedPosts();

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Blog"
        lead="Health and product notes, written to help you choose what you need."
      />

      <div className="container-page pb-20">
        {posts.length === 0 ? (
          <EmptyState
            title="No posts yet"
            body="Nothing is published here yet, and there is no sample post pretending otherwise. Once you pick the topics I can draft them — but a health post on a site that sells medicines reads as medical advice, so every claim needs a source I can cite."
            needed={[
              "The topics you want to rank for (Keyword Planner output works)",
              "A named author for each post",
              "A source for any health or product claim",
              "Whether a pharmacist will review the health posts",
            ]}
          />
        ) : (
          <ul className="flex flex-col gap-5">
            {posts.map((post) => (
              <li key={post.slug}>
                <article className="card">
                  <p
                    className="text-sm"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    <time dateTime={post.publishedAt}>
                      {formatDate(post.publishedAt)}
                    </time>
                    {" · "}
                    {post.author}
                  </p>

                  <h2 className="mt-2 text-lg">{post.title}</h2>

                  <p
                    className="prose-measure mt-2 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {post.excerpt}
                  </p>

                  {post.reviewedBy ? (
                    <p
                      className="mt-3 text-xs"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      Reviewed by {post.reviewedBy}
                    </p>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
