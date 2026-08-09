import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "../../../_components/PageHeader";
import { PostCard } from "../../../_components/PostCard";
import { blogIndex, postCategoryCounts } from "../../../_data/blog";
import { posts as realPosts } from "../../../_data/posts";
import type { PostCategoryKey } from "../../../_data/posts";
import { copy } from "@/dictionaries";

type Params = { category: string };

/**
 * One page per blog section.
 *
 * Built rather than made a client-side filter for the reason in §13: every
 * meaningful thing gets its own URL. "Product guide" as a filter state is one
 * page a search engine sees once; as a route it is a page that can rank for
 * what that section is about, and a link somebody can send.
 *
 * Only sections that actually hold posts get a page — an empty section route
 * would be a thin page, and thin pages drag down the ones around them.
 */
export function generateStaticParams(): Params[] {
  return postCategoryCounts().map(({ key }) => ({ category: key }));
}

function isKnown(value: string): value is PostCategoryKey {
  return Object.prototype.hasOwnProperty.call(copy.postCategories, value);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!isKnown(category)) return {};

  const name = copy.postCategories[category];

  return {
    title: name,
    // Written per section rather than generated from a template, so two
    // sections cannot end up with descriptions that read as the same page.
    description: `Articles filed under ${name.toLowerCase()} — part of the ${copy.blog.title.toLowerCase()}.`,
    alternates: { canonical: `/blog/category/${category}` },
    robots:
      realPosts.length === 0
        ? { index: false, follow: true }
        : { index: true, follow: true },
  };
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category } = await params;
  if (!isKnown(category)) notFound();

  const posts = blogIndex().filter((post) => post.category === category);
  if (posts.length === 0) notFound();

  const name = copy.postCategories[category];

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: copy.nav.home },
          { href: "/blog", label: copy.nav.blog },
          { label: name },
        ]}
        eyebrow={copy.blog.categoriesHeading}
        title={name}
        lead={copy.blog.lead}
      />

      <div className="container-page pt-8 pb-20 sm:pt-12">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Link href="/blog" className="link text-sm font-medium">
            ← {copy.blog.backToBlog}
          </Link>
        </div>
      </div>
    </>
  );
}
