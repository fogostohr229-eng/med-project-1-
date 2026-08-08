import type { Metadata } from "next";
import { PageHeader } from "../../_components/PageHeader";
import { EmptyState } from "../../_components/EmptyState";
import { sortedPosts } from "../../_data/posts";
import { getDictionary } from "@/dictionaries";
import { defaultLocale, formatDate, isLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  return {
    title: dict.blog.title,
    description: dict.blog.metaDescription,
    alternates: {
      canonical: `/${locale}/blog`,
      languages: {
        de: "/de/blog",
        en: "/en/blog",
        "x-default": `/${defaultLocale}/blog`,
      },
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);
  const posts = sortedPosts();

  return (
    <>
      <PageHeader
        eyebrow={dict.blog.eyebrow}
        title={dict.blog.title}
        lead={dict.blog.lead}
      />

      <div className="container-page pt-10 pb-20 sm:pt-12">
        {posts.length === 0 ? (
          <EmptyState
            locale={locale}
            title={dict.blog.emptyTitle}
            body={dict.blog.emptyBody}
          />
        ) : (
          <ul className="flex flex-col gap-5">
            {posts.map((post) => (
              <li key={post.slug}>
                <article className="card">
                  <p className="text-sm" style={{ color: "var(--text-subtle)" }}>
                    <time dateTime={post.publishedAt}>
                      {formatDate(post.publishedAt, locale)}
                    </time>
                    {" · "}
                    {post.author}
                  </p>

                  <h2 className="mt-2 text-lg">{post.title[locale]}</h2>

                  <p
                    className="prose-measure mt-2 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {post.excerpt[locale]}
                  </p>

                  {post.reviewedBy ? (
                    <p
                      className="mt-3 text-xs"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      {dict.blog.reviewedBy} {post.reviewedBy}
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
