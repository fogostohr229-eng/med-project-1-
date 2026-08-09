import type { BasketTotals } from "@/lib/pricing";
import { formatPrice } from "@/lib/format";
import { copy, fill } from "@/dictionaries";

/**
 * The money column, shared by the basket and the checkout.
 *
 * One component so the two can never show different totals — a checkout that
 * disagrees with the basket by a euro is the single fastest way to lose an
 * order, and the second fastest way to look untrustworthy.
 *
 * Delivery is deliberately NOT given a price when the order is below the free
 * threshold. Nobody has set delivery rates, so it says it is calculated at
 * confirmation rather than inventing a figure (§2, §14). Free delivery, by
 * contrast, is a confirmed term and can be stated outright.
 */
export function OrderSummary({ totals }: { totals: BasketTotals }) {
  return (
    <div className="card">
      <h2 className="text-lg">{copy.cart.summaryHeading}</h2>

      <dl className="mt-5 flex flex-col gap-3 text-sm">
        <div className="flex items-baseline justify-between gap-4">
          <dt style={{ color: "var(--text-muted)" }}>{copy.cart.subtotal}</dt>
          <dd className="font-medium">{formatPrice(totals.subtotalMinor)}</dd>
        </div>

        {/* Only when something actually qualified. A permanent "−€0.00" row
            advertises a discount the customer is not getting. */}
        {totals.discountMinor > 0 ? (
          <div className="flex items-baseline justify-between gap-4">
            <dt style={{ color: "var(--accent)" }}>
              {copy.cart.multibuyDiscount}
            </dt>
            <dd className="font-medium" style={{ color: "var(--accent)" }}>
              −{formatPrice(totals.discountMinor)}
            </dd>
          </div>
        ) : null}

        <div className="flex items-baseline justify-between gap-4">
          <dt style={{ color: "var(--text-muted)" }}>{copy.cart.delivery}</dt>
          <dd className="font-medium">
            {totals.qualifiesForFreeDelivery
              ? copy.cart.deliveryFree
              : copy.cart.deliveryCalculated}
          </dd>
        </div>

        <div
          className="mt-2 flex items-baseline justify-between gap-4 border-t pt-4"
          style={{ borderColor: "var(--border)" }}
        >
          <dt className="text-base font-semibold">{copy.cart.total}</dt>
          <dd className="text-lg font-semibold">
            {formatPrice(totals.totalMinor)}
          </dd>
        </div>
      </dl>

      {/* The nudge, and the confirmation. Both are arithmetic, not marketing. */}
      <p
        className="mt-4 text-sm"
        style={{
          color: totals.qualifiesForFreeDelivery
            ? "var(--accent)"
            : "var(--text-subtle)",
        }}
      >
        {totals.qualifiesForFreeDelivery
          ? copy.cart.freeDeliveryReached
          : fill(copy.cart.freeDeliveryProgress, {
              amount: formatPrice(totals.freeDeliveryShortfallMinor),
            })}
      </p>
    </div>
  );
}
