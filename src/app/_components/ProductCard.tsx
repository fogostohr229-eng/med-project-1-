import { t, type Product } from "../_data/products";
import { ProductMedia } from "./ProductMedia";
import { formatPrice, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";

/**
 * The one product card. The homepage and the products page both render this,
 * so a change to how a product looks happens in a single place.
 *
 * The picture sits in ProductMedia, which shows a real photograph when the
 * product record has one and drawn artwork when it does not.
 */
export function ProductCard({
  product,
  locale,
  headingLevel = "h3",
}: {
  product: Product;
  locale: Locale;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const dict = getDictionary(locale);

  const meta = [
    product.company,
    t(product.strength, locale),
    t(product.packSize, locale),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="card flex h-full flex-col">
      <ProductMedia product={product} locale={locale} />

      <Heading className="mt-5 text-base">{product.name}</Heading>

      <p className="mt-1 text-sm" style={{ color: "var(--text-subtle)" }}>
        {meta}
      </p>

      <p className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>
        {t(product.usage, locale) || dict.common.manufacturerInfo}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-5">
        {product.priceMinor !== undefined ? (
          <p className="text-lg font-semibold tracking-tight">
            {formatPrice(product.priceMinor, locale)}
          </p>
        ) : null}

        {product.prescriptionRequired ? (
          <p className="pill">{dict.common.prescriptionRequired}</p>
        ) : null}
      </div>
    </article>
  );
}
