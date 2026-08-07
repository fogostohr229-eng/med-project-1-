import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "./_components/ProductCard";
import { ReviewCarousel } from "./_components/ReviewCarousel";
import {
  catalogue,
  catalogueCategories,
  categorySlug,
} from "./_data/catalogue";

export const metadata: Metadata = {
  description:
    "Medicines and health products from trusted companies, brought together in one place so you can find what you need without a trip to the pharmacy.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const featured = catalogue().slice(0, 6);
  const categories = catalogueCategories();

  return (
    <>
      {/* Hero */}
      <section className="container-page pt-16 pb-14 sm:pt-24 sm:pb-20">
        <h1 className="prose-measure">Everything you need, in one place</h1>

        <p
          className="prose-measure mt-5 text-lg"
          style={{ color: "var(--text-muted)" }}
        >
          We bring the ranges of the medicine companies we work with together on
          one site, so you can find what you need without going to a pharmacy in
          person.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/products" className="btn btn-primary">
            Browse products
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Ask a question
          </Link>
        </div>
      </section>

      {/* Categories — real links into the catalogue, not decorative tiles */}
      {categories.length > 0 ? (
        <section
          className="border-t"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
          }}
        >
          <div className="container-page py-14">
            <h2 className="text-2xl">Shop by category</h2>

            <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/products#${categorySlug(category)}`}
                    className="card card-interactive flex min-h-[5.5rem] items-center text-base font-semibold"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Featured products */}
      {featured.length > 0 ? (
        <section className="container-page py-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-2xl">Popular right now</h2>
            <Link href="/products" className="link text-sm font-medium">
              See all products
            </Link>
          </div>

          <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <ReviewCarousel />
    </>
  );
}
