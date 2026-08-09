import type { StockState } from "@/app/_data/products";
import { copy } from "@/dictionaries";

/**
 * How an availability state is written and coloured.
 *
 * One place, because the same state is shown in three: the badge on a card, the
 * specification row on a product page, and the `availability` value in the
 * structured data a search engine reads. Those three disagreeing is how a
 * product ends up in stock on the grid and out of stock in Google.
 *
 * There is no "in stock" default. A record whose stock has never been reported
 * says so — inventing availability is inventing a fact (§2), and it is the one
 * a customer acts on soonest.
 */
export function stockLabel(state: StockState): string {
  switch (state) {
    case "in":
      return copy.common.stockIn;
    case "low":
      return copy.common.stockLow;
    case "out":
      return copy.common.stockOut;
    case "unknown":
      return copy.common.stockUnknown;
  }
}

/** The modifier class carrying the dot's colour. */
export function stockToneClass(state: StockState): string {
  return `stock-${state}`;
}

/**
 * schema.org availability.
 *
 * `unknown` maps to nothing rather than to `InStock`: omitting the property is
 * honest, and a wrong value here is republished by Google as a fact.
 */
export function stockAvailability(state: StockState): string | undefined {
  switch (state) {
    case "in":
      return "https://schema.org/InStock";
    case "low":
      return "https://schema.org/LimitedAvailability";
    case "out":
      return "https://schema.org/OutOfStock";
    case "unknown":
      return undefined;
  }
}
