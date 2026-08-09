import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { EmptyState } from "../_components/EmptyState";
import { BlogHeroArt } from "../_components/BlogHeroArt";
import { BlogIndex } from "../_components/BlogIndex";
import { NewsletterForm } from "../_components/NewsletterForm";
import { PostCategoryIcon } from "../_components/PostCategoryIcon";
import { JsonLd } from "../_components/JsonLd";
import { blogIndex, postCategoryCounts } from "../_data/blog";
import { posts as realPosts } from "../_data/posts";
import { isNotifyConfigured } from "@/lib/notify";
import { copy } from "@/dictionaries";

export const metadata: Metadata = {
  title: copy.blog.title,
  description: copy.blog.metaDescription,
  alternates: { canonical: "/blog" },
  /*
   * Indexed only once REAL posts exist.
   *
   * This used to key off whether the page had anything on it at all. It now
   * keys off `posts.ts` specifically, because the placeholder articles fill the
   * page without being publishable: invented copy on a site that sells medicine
   * must never be something Google can serve to somebody. The page flips itself
   * the moment a real post is added, with nobody having to remember.
   */
  robots:
    realPosts.length === 0
      ? { index: false, follow: true }
      : { index: true, follow: true },
};

/**
 * The blog index.
 *
 * Laid out as a wide hero, then articles beside a sidebar — the shape a reader
 * expects from a publication rather than from a shop, which is the point: this
 * page has to look like somewhere writing happens.
 *
 * The sidebar is second in the markup and moves above the grid only on narrow
 * screens through CSS order, so a phone gets the articles first and a keyboard
 * reaches them first on every width.
 */
export default function BlogPage() {
  const posts = blogIndex();
  const categories = postCategoryCounts();

  return (
    <>
      {posts.length > 0 ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Blog",
            name: copy.blog.title,
            description: copy.blog.metaDescription,
            blogPost: posts.slice(0, 10).map((post) => ({
              "@type": "BlogPosting",
              headline: post.title,
              datePublished: post.publishedAt,
              description: post.excerpt,
            })),
          }}
        />
      ) : null}

      <section className="blog-hero">
        <div className="container-page blog-hero-grid">
          <div className="blog-hero-copy">
            <Breadcrumbs
              crumbs={[
                { href: "/", label: copy.nav.home },
                { label: copy.nav.blog },
              ]}
              label={copy.common.breadcrumb}
            />

            <p className="eyebrow mt-6">{copy.blog.eyebrow}</p>

            <h1 className="mt-3">
              {copy.blog.heroTitleA}
              <br />
              {copy.blog.heroTitleB}
            </h1>

            <div className="rule mt-6" />

            <p
              className="prose-measure mt-6"
              style={{ color: "var(--text-muted)" }}
            >
              {copy.blog.lead}
            </p>
          </div>

          <BlogHeroArt />
        </div>
      </section>

      <div className="container-page pt-12 pb-20 sm:pt-16">
        {posts.length === 0 ? (
          <EmptyState title={copy.blog.emptyTitle} body={copy.blog.emptyBody} />
        ) : (
          <div className="blog-layout">
            <main className="blog-main">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h2 className="text-2xl">{copy.blog.latestHeading}</h2>
                <Link href="#articles" className="link text-sm font-medium">
                  {copy.blog.viewAll} →
                </Link>
              </div>

              <div id="articles" className="mt-8 scroll-mt-28">
                <BlogIndex posts={posts} />
              </div>
            </main>

            <aside className="blog-aside flex flex-col gap-5">
              <section className="card">
                <h2 className="text-lg">{copy.blog.categoriesHeading}</h2>

                <ul className="mt-4 flex flex-col">
                  {categories.map(({ key, count }) => (
                    <li key={key}>
                      <Link
                        href={`/blog/category/${key}`}
                        className="link-quiet blog-cat-row"
                      >
                        <span className="blog-cat-name">
                          <PostCategoryIcon category={key} size={16} />
                          <span className="min-w-0 break-words">
                            {copy.postCategories[key]}
                          </span>
                        </span>
                        <span
                          className="shrink-0 text-sm"
                          style={{ color: "var(--text-subtle)" }}
                        >
                          {count}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="card">
                <h2 className="text-lg">{copy.newsletter.heading}</h2>
                <p
                  className="mt-2 text-sm"
                  style={{ color: "var(--text-muted)" }}
                >
                  {copy.newsletter.body}
                </p>
                <NewsletterForm configured={isNotifyConfigured()} />
              </section>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
