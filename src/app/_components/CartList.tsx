"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  clearCart,
  getCartSnapshot,
  getCartServerSnapshot,
  removeFromCart,
  subscribeCart,
} from "@/lib/cart";
import { EmptyState } from "./EmptyState";
import { CategoryIcon } from "./CategoryIcon";
import { QuantityStepper } from "./QuantityStepper";
import { OrderSummary } from "./OrderSummary";
import { OfferBadge } from "./OfferBadge";
import { PaymentMethods } from "./PaymentMethods";
import type { Product } from "../_data/products";
import { hasMultibuy } from "../_data/offers";
import { calculateBasket } from "@/lib/pricing";
import { recommendedForBasket } from "@/lib/recommend";
import { ProductCard } from "./ProductCard";
import { copy, fill } from "@/dictionaries";
import { formatPrice } from "@/lib/format";

/**
 * The basket.
 *
 * The whole catalogue is passed in from the server rather than imported here, so
 * this component holds no data of its own — it only resolves the slugs the
 * visitor has stored into the products the server already knows about. A slug no
 * longer in the catalogue simply disappears from the list rather than rendering
 * as a blank row.
 *
 * Totals come from `calculateBasket`, the same function the checkout calls, so
 * the two pages cannot disagree about what the order costs.
 *
 * The two direct send routes are kept alongside the checkout button on purpose.
 * They need no backend, nothing is transmitted until the visitor presses send in
 * their own app, and for a returning trade customer who just wants the list in a
 * message they are faster than any form.
 */
export function CartList({
  catalogue,
  email,
  whatsapp,
}: {
  catalogue: Product[];
  /** Undefined when the fact is still unconfirmed in site-facts. */
  email?: string;
  whatsapp?: string;
}) {
  const entries = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot,
  );

  const resolved = entries
    .map((entry) => {
      const product = catalogue.find((p) => p.slug === entry.slug);
      return product ? { product, quantity: entry.quantity } : undefined;
    })
    .filter((row): row is { product: Product; quantity: number } => !!row);

  /*
   * What to show underneath. Derived from what is in the basket, and shown on
   * an empty basket too — an empty page with one button on it is a dead end,
   * and the products are the reason somebody came.
   */
  const recommendations = recommendedForBasket(
    catalogue,
    resolved.map((row) => row.product.slug),
  );

  if (resolved.length === 0) {
    return (
      <>
        <EmptyState title={copy.cart.emptyTitle} body={copy.cart.emptyBody} />
        <div className="mt-8">
          <Link href="/products" className="btn btn-primary">
            {copy.cart.browseProducts}
          </Link>
        </div>

        <Recommendations
          products={recommendations}
          heading={copy.cart.recommendedEmptyHeading}
        />
      </>
    );
  }

  const totals = calculateBasket(resolved);

  // One plain-text block, reused by both send routes so the two cannot drift.
  const lines = totals.lines.map((line) => {
    const parts = [
      `${line.quantity}×`,
      line.product.name,
      line.product.company,
      line.product.strength,
      line.product.packSize,
    ].filter(Boolean);
    const free =
      line.freeQuantity > 0
        ? ` (+${line.freeQuantity} ${copy.common.multibuyBadge})`
        : "";
    return `• ${parts.join(" · ")}${free}`;
  });

  const body = `${copy.cart.messageIntro}\n\n${lines.join("\n")}\n\n${
    copy.cart.total
  }: ${formatPrice(totals.totalMinor)}`;

  const mailHref = email
    ? `mailto:${email}?subject=${encodeURIComponent(copy.cart.subject)}&body=${encodeURIComponent(body)}`
    : undefined;
  const waHref = whatsapp
    ? `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(body)}`
    : undefined;

  return (
    <>
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl">{copy.cart.itemsHeading}</h2>
          <button type="button" onClick={clearCart} className="btn btn-ghost">
            {copy.cart.clearAll}
          </button>
        </div>

        <ul className="mt-6 flex flex-col gap-4">
          {totals.lines.map((line) => (
            <li key={line.product.slug}>
              <div className="card flex flex-wrap items-start gap-4 sm:flex-nowrap">
                {line.product.category ? (
                  <span className="icon-badge shrink-0">
                    <CategoryIcon category={line.product.category} />
                  </span>
                ) : null}

                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${line.product.slug}`}
                    className="link font-semibold"
                  >
                    {line.product.name}
                  </Link>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    {[
                      line.product.company,
                      line.product.strength,
                      line.product.packSize,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {hasMultibuy(line.product.slug) ? <OfferBadge /> : null}

                    {/* Only once it has actually been earned. */}
                    {line.freeQuantity > 0 ? (
                      <p className="pill" style={{ color: "var(--accent)" }}>
                        {fill(copy.cart.freeUnits, {
                          count: line.freeQuantity,
                        })}
                      </p>
                    ) : null}

                    {line.product.prescriptionRequired ? (
                      <p className="pill">
                        {copy.common.prescriptionRequired}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-4">
                    <QuantityStepper
                      slug={line.product.slug}
                      name={line.product.name}
                      quantity={line.quantity}
                    />
                  </div>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-2">
                  <p className="font-semibold whitespace-nowrap">
                    {formatPrice(line.lineTotalMinor)}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(line.product.slug)}
                    className="link-quiet text-sm"
                  >
                    {copy.cart.remove}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link href="/products" className="link text-sm font-medium">
            {copy.cart.keepShopping}
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <OrderSummary totals={totals} />

        <div>
          <h2 className="text-2xl">{copy.cart.sendHeading}</h2>

          {/* Said at the checkout, where every other site stops you and asks
              you to register. It renders whether or not a contact route is
              configured, because it is true of the site either way. */}
          <p className="mt-3 font-medium">{copy.cart.noAccountNeeded}</p>

          <div className="mt-6 flex flex-col gap-3">
            <Link href="/checkout" className="btn btn-primary">
              {copy.cart.goToCheckout}
            </Link>

            {mailHref ? (
              <a href={mailHref} className="btn btn-secondary">
                {copy.cart.sendByEmail}
              </a>
            ) : null}
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {copy.cart.sendByWhatsApp}
              </a>
            ) : null}
          </div>

          {!mailHref && !waHref ? (
            <p className="notice mt-4">{copy.cart.noChannel}</p>
          ) : (
            <p className="mt-4 text-sm" style={{ color: "var(--text-muted)" }}>
              {copy.cart.sendLead}
            </p>
          )}

          <p className="mt-6 text-sm" style={{ color: "var(--text-subtle)" }}>
            {copy.cart.notAnOrder}
          </p>
        </div>

        <PaymentMethods heading={false} />
      </section>
      </div>

      <Recommendations
        products={recommendations}
        heading={copy.cart.recommendedHeading}
      />
    </>
  );
}

/**
 * The row of suggestions under the basket.
 *
 * Renders nothing at all when there is nothing to suggest — an empty catalogue,
 * or a basket that already holds everything left in stock. A heading over a
 * blank strip is worse than no section.
 *
 * It uses `ProductCard`, the same card as the catalogue and the product page,
 * so a suggestion carries the same picture, price and Add to cart as anywhere
 * else, and adding one from here does not send anybody away from their basket
 * (§6).
 */
function Recommendations({
  products,
  heading,
}: {
  products: Product[];
  heading: string;
}) {
  if (products.length === 0) return null;

  return (
    <section className="mt-16 border-t pt-12" style={{ borderColor: "var(--border)" }}>
      <h2 className="text-2xl">{heading}</h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
