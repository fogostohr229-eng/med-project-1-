import Link from "next/link";
import { t, type Product } from "../_data/products";
import { ProductMedia } from "./ProductMedia";
import { formatPrice, localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";

/**
 * The one product card. The homepage, the products page and the related row on a
 * product page all render this, so a change to how a product looks happens in a
 * single place.
 *
 * The whole card is one link to the product's own page. Not a card with a "view"
 * link inside it: a single large target is easier to hit on a phone, and it gives
 * search engines one clear link per product rather than several competing ones.
 *
 * There is deliberately no "add to enquiry" button here. It would be a second
 * interactive control inside a link, which is invalid HTML and behaves
 * unpredictably — adding to an enquiry happens on the product's own page.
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
    <Link
      href={localePath(locale, `/products/${product.slug}`)}
      className="card card-interactive flex h-full flex-col"
    >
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
    </Link>
  );
}
