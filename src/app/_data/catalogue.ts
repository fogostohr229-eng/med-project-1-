import type { Product } from "./products";
import { products } from "./products";
import { placeholderProducts } from "./placeholder-products";
import { USE_PLACEHOLDER_CATALOGUE } from "@/lib/catalogue";

/**
 * The single way pages read the catalogue.
 *
 * Real listings in `products.ts` always win. The placeholder set only fills in
 * while that file is empty, so the site presents as finished. The two sets
 * never mix, and no page needs to know which one it is showing.
 */
export function catalogue(): Product[] {
  const real = products.filter((p) => p.listed);
  if (real.length > 0) return real;
  return USE_PLACEHOLDER_CATALOGUE ? placeholderProducts : [];
}

/** Category slug used for in-page anchors, e.g. "Cold & flu" -> "cold-flu". */
export function categorySlug(category: string): string {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Distinct categories present in the catalogue, alphabetically. */
export function catalogueCategories(): string[] {
  return [
    ...new Set(catalogue().flatMap((p) => (p.category ? [p.category] : []))),
  ].sort();
}

/** Products in one category, in catalogue order. */
export function productsInCategory(category: string): Product[] {
  return catalogue().filter((p) => p.category === category);
}
