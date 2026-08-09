import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, type Crumb } from "../../_components/Breadcrumbs";
import { PostArt } from "../../_components/PostArt";
import { PostCard } from "../../_components/PostCard";
import { PostCategoryIcon } from "../../_components/PostCategoryIcon";
import { JsonLd } from "../../_components/JsonLd";
import { blogIndex, postBySlug, relatedPosts } from "../../_data/blog";
import { posts as realPosts } from "../../_data/posts";
import { breadcrumbSchema } from "@/lib/structured-data";
import { formatDate } from "@/lib/format";
import { copy, fill } from "@/dictionaries";

type Params = { slug: string };

/**
 * Every article is built at compile time, the same as every product — so each
 * one is its own indexable URL with its own title, description and share card
 * rather than a fragment of one long page.
 */
export function generateStaticParams(): Params[] {
  return blogIndex().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    // Placeholder articles are never indexable, for the same reason the index
    // is not: invented copy on a site selling medicine must not be servable by
    // a search engine. Flips itself when real posts land in `posts.ts`.
    robots:
      realPosts.length === 0
        ? { index: false, follow: true }
        : { index: true, follow: true },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();

  const related = relatedPosts(post);
  const isPlaceholder = realPosts.length === 0;

  const crumbs: Crumb[] = [
    { href: "/", label: copy.nav.home },
    { href: "/blog", label: copy.nav.blog },
    { label: post.title },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          author: { "@type": "Organization", name: post.author },
          articleSection: copy.postCategories[post.category],
        }}
      />

      <div className="hero-wash">
        <div className="container-page pt-6 pb-10 sm:pb-14">
          <Breadcrumbs crumbs={crumbs} label={copy.common.breadcrumb} />

          <div className="post-head mt-8">
            <Link
              href={`/blog/category/${post.category}`}
              className="pill pill-accent self-start"
            >
              <PostCategoryIcon category={post.category} size={18} />
              {copy.postCategories[post.category]}
            </Link>

            <h1 className="mt-5 text-3xl sm:text-4xl">{post.title}</h1>

            <p className="mt-4 text-sm" style={{ color: "var(--text-subtle)" }}>
              <time dateTime={post.publishedAt}>
                {formatDate(post.publishedAt)}
              </time>
              {" · "}
              {fill(copy.blog.readingTime, { count: post.readingMinutes })}
              {" · "}
              {post.author}
            </p>
          </div>
        </div>
      </div>

      <article className="container-page pt-10 pb-20">
        <div className="post-body">
          <PostArt slug={post.slug} category={post.category} />

          <p
            className="mt-8 text-lg"
            style={{ color: "var(--text-muted)" }}
          >
            {post.excerpt}
          </p>

          <div className="mt-6 flex flex-col gap-5">
            {post.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          {post.reviewedBy ? (
            <p className="mt-8 text-sm" style={{ color: "var(--text-subtle)" }}>
              {copy.blog.reviewedBy} {post.reviewedBy}
            </p>
          ) : null}

          {/* Labels itself while the real articles do not exist, and removes
              itself the moment they do — §3, applied to the blog. */}
          {isPlaceholder ? (
            <p className="notice mt-10">{copy.blog.placeholderNotice}</p>
          ) : null}

          <div className="mt-10">
            <Link href="/blog" className="link text-sm font-medium">
              ← {copy.blog.backToBlog}
            </Link>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-16">
            <h2 className="text-2xl">{copy.blog.relatedHeading}</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <PostCard post={item} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </>
  );
}
