import type { StockState } from "../_data/products";
import { stockLabel, stockToneClass } from "@/lib/stock";

/**
 * Availability, as a pill.
 *
 * One component so the badge on a card and the badge on a product page cannot
 * drift apart — and so the wording only ever comes from the copy file.
 *
 * The colour is on a dot beside the words, never on the words themselves. The
 * label is the information; the dot is what makes it findable at a glance in a
 * grid of seventy-eight.
 */
export function StockBadge({ stock }: { stock: StockState }) {
  return (
    <p className={`pill ${stockToneClass(stock)}`}>
      <span className="stock-dot" aria-hidden="true" />
      {stockLabel(stock)}
    </p>
  );
}
