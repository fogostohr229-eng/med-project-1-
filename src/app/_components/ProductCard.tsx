import Link from "next/link";
import { t, type Product } from "../_data/products";
import { ProductMedia } from "./ProductMedia";
import { CartButton } from "./CartButton";
import { formatPrice, localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";

/**
 * The one product card. The homepage, the products page and the related row on a
 * product page all render this, so a change to how a product looks happens in a
 * single place.
 *
 * The card is NOT one big link any more. It now carries its own buttons, and a
 * button inside a link is invalid HTML that behaves differently in every
 * browser — a tap can fire the button, follow the link, or both.
 *
 * Instead the picture and the title are each links to the product page, and the
 * buttons sit outside them. Two links to the same place is fine for search
 * engines and gives a phone two large, separate targets.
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
  const href = localePath(locale, `/products/${product.slug}`);

  const meta = [
    product.company,
    t(product.strength, locale),
    t(product.packSize, locale),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="card flex h-full flex-col">
      <Link href={href} tabIndex={-1} aria-hidden="true">
        <ProductMedia product={product} locale={locale} />
      </Link>

      <Heading className="mt-5 text-base">
        {/* The one link that carries the product's name for a screen reader and
            for a search engine. The picture above repeats it, which is why that
            one is hidden from both rather than announced twice. */}
        <Link href={href} className="link-quiet" style={{ color: "var(--text)" }}>
          {product.name}
        </Link>
      </Heading>

      <p className="mt-1 text-sm" style={{ color: "var(--text-subtle)" }}>
        {meta}
      </p>

      <p className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>
        {t(product.usage, locale) || dict.common.manufacturerInfo}
      </p>

      <div className="mt-auto pt-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {product.priceMinor !== undefined ? (
            <p className="text-lg font-semibold tracking-tight">
              {formatPrice(product.priceMinor, locale)}
            </p>
          ) : null}

          {product.prescriptionRequired ? (
            <p className="pill">{dict.common.prescriptionRequired}</p>
          ) : null}
        </div>

        <div className="mt-4">
          <CartButton slug={product.slug} locale={locale} size="compact" />
        </div>
      </div>
    </article>
  );
}
