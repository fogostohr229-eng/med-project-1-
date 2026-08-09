import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "../../../_components/PageHeader";
import { ProductCard } from "../../../_components/ProductCard";
import { CategoryIcon } from "../../../_components/CategoryIcon";
import { JsonLd } from "../../../_components/JsonLd";
import { catalogue, catalogueCategories } from "../../../_data/catalogue";
import type { CategoryKey } from "../../../_data/products";
import { productListSchema } from "@/lib/structured-data";
import { copy, fill } from "@/dictionaries";

type Params = { category: string };

/**
 * One page per section of the catalogue.
 *
 * The catalogue page already groups by section and each group has an anchor,
 * which is good for a reader scrolling. It is not enough for a search engine:
 * an anchor is a position on one page, so eleven sections compete as one
 * result. Eleven routes are eleven results, each able to rank for what that
 * section is actually about, and each a link somebody can send.
 *
 * This is the same reasoning that gave every product its own page — applied one
 * level up.
 */
export function generateStaticParams(): Params[] {
  return catalogueCategories().map((key) => ({ category: key }));
}

function isKnown(value: string): value is CategoryKey {
  return Object.prototype.hasOwnProperty.call(copy.categories, value);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!isKnown(category)) return {};

  const name = copy.categories[category];
  const count = catalogue().filter((p) => p.category === category).length;

  return {
    title: name,
    // Built from what is actually on the page — the section name and how many
    // products are in it — rather than a template with keywords in it.
    description: fill(copy.products.categoryMetaDescription, {
      category: name.toLowerCase(),
      count,
    }),
    alternates: { canonical: `/products/category/${category}` },
  };
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category } = await params;
  if (!isKnown(category)) notFound();

  const products = catalogue().filter((p) => p.category === category);
  if (products.length === 0) notFound();

  const name = copy.categories[category];

  return (
    <>
      <JsonLd data={productListSchema(products)} />

      <PageHeader
        crumbs={[
          { href: "/", label: copy.nav.home },
          { href: "/products", label: copy.nav.products },
          { label: name },
        ]}
        eyebrow={copy.products.eyebrow}
        title={name}
        lead={fill(copy.products.categoryLead, {
          category: name.toLowerCase(),
          count: products.length,
        })}
      />

      <div className="container-page pt-8 pb-20 sm:pt-12">
        <div className="flex items-center gap-3.5">
          <span className="icon-badge shrink-0">
            <CategoryIcon category={category} />
          </span>
          <p className="text-sm" style={{ color: "var(--text-subtle)" }}>
            {products.length}{" "}
            {products.length === 1 ? copy.common.product : copy.common.products}
          </p>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} headingLevel="h2" />
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Link href="/products" className="link text-sm font-medium">
            ← {copy.products.title}
          </Link>
        </div>
      </div>
    </>
  );
}
