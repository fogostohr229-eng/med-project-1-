import type { Product } from "../_data/products";
import { formatPrice } from "@/lib/catalogue";

/**
 * The one product card. The homepage and the products page both render this,
 * so a change to how a product looks happens in a single place.
 */
export function ProductCard({
  product,
  headingLevel = "h3",
}: {
  product: Product;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <article className="card flex h-full flex-col">
      <Heading className="text-base">{product.name}</Heading>

      <p className="mt-1 text-sm" style={{ color: "var(--text-subtle)" }}>
        {[product.company, product.strength, product.packSize]
          .filter(Boolean)
          .join(" · ")}
      </p>

      {product.usage ? (
        <p className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>
          {product.usage}
        </p>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-5">
        {product.priceMinor !== undefined ? (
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
  );
}
