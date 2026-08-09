import type { Metadata } from "next";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ProductsHeroArt } from "../_components/ProductsHeroArt";
import { EmptyState } from "../_components/EmptyState";
import { ProductBrowser } from "../_components/ProductBrowser";
import { JsonLd } from "../_components/JsonLd";
import { productListSchema } from "@/lib/structured-data";
import { catalogue, catalogueCategories } from "../_data/catalogue";
import { copy } from "@/dictionaries";

export const metadata: Metadata = {
  title: copy.products.title,
  description: copy.products.metaDescription,
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const all = catalogue();
  const categories = catalogueCategories();

  return (
    <>
      {/* The listing as an ordered list of the products it links to, so a search
          engine can see the catalogue's shape, not just a wall of links. */}
      {all.length > 0 ? <JsonLd data={productListSchema(all)} /> : null}

      {/* The same hero band as the blog — copy left, drawn arrangement bleeding
          to the right edge. Shared CSS rather than a second copy of it, so the
          two cannot drift apart (§6). */}
      <section className="blog-hero">
        <div className="container-page blog-hero-grid">
          <div className="blog-hero-copy">
            <Breadcrumbs
              crumbs={[
                { href: "/", label: copy.nav.home },
                { label: copy.nav.products },
              ]}
              label={copy.common.breadcrumb}
            />

            <p className="eyebrow mt-6">{copy.products.eyebrow}</p>

            <h1 className="mt-3">{copy.products.title}</h1>

            <div className="rule mt-6" />

            <p
              className="prose-measure mt-6"
              style={{ color: "var(--text-muted)" }}
            >
              {copy.products.lead}
            </p>
          </div>

          <ProductsHeroArt />
        </div>
      </section>

      <div className="container-page pt-10 pb-20 sm:pt-14">
        {all.length === 0 ? (
          <EmptyState
            title={copy.products.emptyTitle}
            body={copy.products.emptyBody}
          />
        ) : (
          <ProductBrowser
            products={all}
            categories={categories}
          />
        )}
      </div>
    </>
  );
}
