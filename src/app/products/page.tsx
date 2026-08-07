import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { EmptyState } from "../_components/EmptyState";
import { ProductCard } from "../_components/ProductCard";
import {
  catalogue,
  catalogueCategories,
  categorySlug,
  productsInCategory,
} from "../_data/catalogue";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse medicines and health products from trusted companies — pain relief, cold and flu, allergy, vitamins and more, all in one place.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const all = catalogue();
  const categories = catalogueCategories();

  return (
    <>
      <PageHeader
        eyebrow="Browse"
        title="Products"
        lead="Medicines and health products from the companies we work with, in one place — so you can find what you need without a trip to the pharmacy."
      />

      <div className="container-page pb-20">
        {all.length === 0 ? (
          <EmptyState
            title="No products listed yet"
            body="Send me the list and I will build the catalogue out."
            needed={[
              "Product name and company, exactly as printed on the pack",
              "Strength, pack size and price",
              "Which items need a prescription",
              "Category, so customers can filter the list",
              "The manufacturer's product description",
              "A photograph of each pack",
            ]}
          />
        ) : (
          <>
            {/* Jump links — real anchors to sections further down the page */}
            <nav aria-label="Categories" className="scroll-x -mx-1 pb-2">
              <ul className="flex gap-2">
                {categories.map((category) => (
                  <li key={category}>
                    <a
                      href={`#${categorySlug(category)}`}
                      className="link-quiet inline-flex items-center rounded-[var(--radius)] border px-3.5 text-sm whitespace-nowrap"
                      style={{
                        minHeight: "2.75rem",
                        borderColor: "var(--border)",
                        backgroundColor: "var(--surface-raised)",
                      }}
                    >
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-12 flex flex-col gap-14">
              {categories.map((category) => {
                const inCategory = productsInCategory(category);

                return (
                  <section
                    key={category}
                    id={categorySlug(category)}
                    className="scroll-mt-28"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="text-2xl">{category}</h2>
                      <p
                        className="shrink-0 text-sm"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        {inCategory.length}{" "}
                        {inCategory.length === 1 ? "product" : "products"}
                      </p>
                    </div>

                    <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {inCategory.map((product) => (
                        <li key={product.slug}>
                          <ProductCard product={product} />
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </>
        )}
      </div>
    </>
  );
}
