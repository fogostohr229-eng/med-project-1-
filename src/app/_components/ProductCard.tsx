import Link from "next/link";
import type { Product } from "../_data/products";
import { ProductMedia } from "./ProductMedia";
import { CartButton } from "./CartButton";
import { StockBadge } from "./StockBadge";
import { OfferBadge } from "./OfferBadge";
import { hasMultibuy } from "../_data/offers";
import { formatPrice } from "@/lib/format";
import { copy } from "@/dictionaries";

/**
 * The one product card. The homepage, the catalogue, the category pages and the
 * related row on a product page all render this, so a change to how a product
 * looks happens in a single place.
 *
 * ── THE PICTURE COMES FIRST, WHOLE ───────────────────────────────────────────
 *
 * The photograph runs the full width of the card, in a frame shaped like the
 * photograph, and everything else sits under it.
 *
 * It used to be a row: a picture down the left in about a third of the width,
 * text beside it. The argument was that the picture is the least informative
 * thing on a card of medicines and should not take the most space. That
 * argument held only while the picture was a drawing — a drawing can be
 * authored to fit whatever slot it is given. A photograph cannot: cropped to a
 * tall third-width slot it showed a piece of a bottle cap and no product at
 * all, which reads as a fault rather than a design. A card a buyer calls
 * unprofessional has failed at the only job a demo has.
 *
 * ── THE CARD IS NOT ONE LINK ─────────────────────────────────────────────────
 *
 * It carries its own buttons, and a button inside a link is invalid HTML that
 * behaves differently in every browser — a tap can fire the button, follow the
 * link, or both. So the picture and the title are each links, and the buttons
 * sit outside them. Two links to the same place is fine for a search engine and
 * gives a phone two large, separate targets.
 */

/**
 * The short form of a pack size, for the chip.
 *
 * "3 strips × 10 tabs = 30 tabs" becomes "30 tabs" — the total is the number
 * people compare, and the full breakdown is on the product page. Anything
 * without a total ("Single bottle 100 ml") is already short and passes through
 * untouched.
 */
function shortPack(packSize?: string): string | undefined {
  if (!packSize) return undefined;
  const total = packSize.split("=").pop()?.trim();
  return total && total.length > 0 ? total : packSize;
}

export function ProductCard({
  product,
  headingLevel = "h3",
}: {
  product: Product;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const href = `/products/${product.slug}`;
  const pack = shortPack(product.packSize);

  return (
    <article className="card photo-card">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="photo-card-media"
      >
        <ProductMedia product={product} />
      </Link>

      <div className="photo-card-body">
        {/* The manufacturer, above the name and in the accent — it is the first
            thing a returning customer scans for, and it is the one line that
            says this catalogue carries many companies. */}
        <p className="product-brand">{product.company}</p>

        <Heading className="mt-1 text-base leading-snug">
          <Link href={href} className="link-quiet" style={{ color: "var(--text)" }}>
            {product.name}
          </Link>
        </Heading>

        <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
          {product.usage || copy.common.manufacturerInfo}
        </p>

        {/* The facts, as chips: what is in the box and how strong it is. Two
            things somebody compares between two listings, made scannable. */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {pack ? <span className="chip">{pack}</span> : null}
          {product.strength ? (
            <span className="chip">{product.strength}</span>
          ) : null}
        </div>

        {/* Anything that changes what you can DO with the product, rather than
            what it is. Kept apart from the fact chips above on purpose. */}
        {hasMultibuy(product.slug) ||
        product.stock === "out" ||
        product.prescriptionRequired ? (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {hasMultibuy(product.slug) ? <OfferBadge /> : null}
            {product.stock === "out" ? <StockBadge stock="out" /> : null}
            {product.prescriptionRequired ? (
              <p className="pill">{copy.common.prescriptionRequired}</p>
            ) : null}
          </div>
        ) : null}

        <div className="photo-card-foot">
          {product.priceMinor !== undefined ? (
            <p className="product-price">{formatPrice(product.priceMinor)}</p>
          ) : (
            <span />
          )}

          {/* Sold out swaps the buy actions for the one thing still worth
              doing. The form itself lives on the product page — seventy-eight
              email fields in a grid would be seventy-eight duplicate forms. */}
          {product.stock === "out" ? (
            <Link href={`${href}#notify`} className="btn btn-secondary btn-small">
              {copy.product.notify.cardCta}
            </Link>
          ) : (
            <CartButton slug={product.slug} showBuyNow={false} />
          )}
        </div>
      </div>
    </article>
  );
}
