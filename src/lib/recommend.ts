import type { Product } from "@/app/_data/products";

/**
 * What to suggest underneath a basket.
 *
 * ── WHY IT IS HERE AND NOT IN `_data/catalogue.ts` ───────────────────────────
 *
 * `relatedProducts` there does the same job for a product page, but it reaches
 * for `catalogue()` itself. The basket is a client component — the cart lives
 * in the browser's storage — so importing that module would pull all 78
 * products and their placeholder file into the JavaScript sent to a phone, to
 * pick four of them. This takes the list it is given, which the page already
 * hands over, and stays a pure function of its arguments.
 *
 * ── HOW IT CHOOSES ───────────────────────────────────────────────────────────
 *
 * Categories already in the basket first: somebody buying two painkillers is
 * more likely to want a third than a blood-glucose meter. Then the rest of the
 * catalogue, so the row is never half empty — a gap-toothed row of two reads as
 * a page that failed to load rather than as a short list.
 *
 * Anything already in the basket is excluded. Suggesting what somebody has
 * just added is the fastest way to look like nothing on the page is paying
 * attention.
 *
 * Sold-out lines are excluded too. A recommendation is an invitation to buy,
 * and inviting someone to buy what cannot be bought wastes the one row of
 * space this page can spare.
 *
 * ⚠️ NOT `Math.random()` (§9). The order is derived from the catalogue's own
 * order and the basket's contents, so the server and the browser draw the same
 * row, and it does not reshuffle under someone who is reading it.
 */
export function recommendedForBasket(
  all: readonly Product[],
  inBasket: readonly string[],
  limit = 4,
): Product[] {
  const held = new Set(inBasket);

  const available = all.filter(
    (product) => !held.has(product.slug) && product.stock !== "out",
  );

  const wantedCategories = new Set(
    all.filter((product) => held.has(product.slug)).map((p) => p.category),
  );

  const sameCategory = available.filter((p) => wantedCategories.has(p.category));
  const rest = available.filter((p) => !wantedCategories.has(p.category));

  return [...sameCategory, ...rest].slice(0, limit);
}
