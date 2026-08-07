import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { EmptyState } from "../_components/EmptyState";
import { formatPrice, products } from "../_data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse medicines and health products from trusted companies, all in one place.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const listed = products.filter((p) => p.listed);

  return (
    <>
      <PageHeader
        eyebrow="Browse"
        title="Products"
        lead="Medicines and health products from the companies we work with, in one place — so you can find what you need without a trip to the pharmacy."
      />

      <div className="container-page pb-20">
        {listed.length === 0 ? (
          <EmptyState
            title="No products listed yet"
            body="The catalogue is empty on purpose. Send me the list and I will build it out — but what each medicine is for, and whether it needs a prescription, has to come from the manufacturer's own wording rather than from me."
            needed={[
              "Product name and company, exactly as printed on the pack",
              "Strength, pack size and price",
              "Which items need a prescription",
              "Category, so customers can filter the list",
              "The approved usage text, or the pack insert to copy it from",
              "A real photograph of each pack",
            ]}
          />
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {listed.map((product) => (
              <li key={product.slug}>
                <article className="card flex h-full flex-col">
                  <h2 className="text-base">{product.name}</h2>

                  <p
                    className="mt-1 text-sm"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    {[product.company, product.strength, product.packSize]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>

                  {product.usage ? (
                    <p
                      className="mt-3 text-sm"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {product.usage}
                    </p>
                  ) : null}

                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                    {product.priceMinor !== undefined && product.currency ? (
                      <p className="font-semibold">
                        {formatPrice(product.priceMinor, product.currency)}
                      </p>
                    ) : null}

                    {product.prescriptionRequired ? (
                      <p
                        className="rounded-[var(--radius-sm)] border px-2 py-1 text-xs font-medium"
                        style={{
                          borderColor: "var(--border-strong)",
                          color: "var(--text-muted)",
                        }}
                      >
                        Prescription required
                      </p>
                    ) : null}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
