"use client";

import { setQuantity } from "@/lib/cart";
import { copy, fill } from "@/dictionaries";

/**
 * Minus, a number, plus.
 *
 * Both buttons are 44px targets, and each carries the product name in its
 * accessible label — a page of identical "Increase" buttons is unusable with a
 * screen reader.
 *
 * The number is a real `input` rather than plain text so a customer ordering
 * twelve can type it instead of pressing plus eleven times. It is clamped in
 * `setQuantity`, not here, so typing into the field and pressing the button
 * cannot disagree about the limit.
 */
export function QuantityStepper({
  slug,
  name,
  quantity,
}: {
  slug: string;
  name: string;
  quantity: number;
}) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => setQuantity(slug, quantity - 1)}
        aria-label={fill(copy.cart.decrease, { name })}
        className="btn btn-ghost"
        style={{ minWidth: "2.75rem", padding: "0 0.75rem" }}
      >
        −
      </button>

      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={99}
        value={quantity}
        onChange={(e) => setQuantity(slug, Number(e.target.value))}
        aria-label={fill(copy.cart.quantityLabel, { name })}
        className="field-shell text-center"
        style={{ width: "3.5rem", padding: "0 0.25rem", fontSize: "1rem" }}
      />

      <button
        type="button"
        onClick={() => setQuantity(slug, quantity + 1)}
        aria-label={fill(copy.cart.increase, { name })}
        className="btn btn-ghost"
        style={{ minWidth: "2.75rem", padding: "0 0.75rem" }}
      >
        +
      </button>
    </div>
  );
}
