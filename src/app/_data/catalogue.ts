import type { CategoryKey, Product } from "./products";
import { products } from "./products";
import { placeholderProducts } from "./placeholder-products";
import { productContent } from "./product-content";
import { USE_PLACEHOLDER_CATALOGUE } from "@/lib/catalogue";
import { copy } from "@/dictionaries";

/**
 * The single way pages read the catalogue.
 *
 * Real listings in `products.ts` always win. The placeholder set only fills in
 * while that file is empty, so the site presents as finished. The two never
 * mix, and no page needs to know which one it is showing.
 *
 * Written copy from `product-content.ts` is merged on here, in one place, so
 * every page gets it without asking for it — and so a product with no copy
 * written yet simply renders without it rather than breaking.
 */
export function catalogue(): Product[] {
  const real = products.filter((p) => p.listed);
  const listed = real.length > 0
    ? real
    : USE_PLACEHOLDER_CATALOGUE
      ? placeholderProducts
      : [];
  return listed.map((product) => {
    const content = productContent[product.slug];
    return content ? { ...product, content } : product;
  });
}

/** Category keys present in the catalogue, in the order the copy lists them. */
export function catalogueCategories(): CategoryKey[] {
  const present = new Set(
    catalogue().flatMap((p) => (p.category ? [p.category] : [])),
  );
  // Ordered by the copy file rather than alphabetically, so the sequence is a
  // deliberate merchandising decision rather than an accident of naming.
  return (Object.keys(copy.categories) as CategoryKey[]).filter((key) =>
    present.has(key),
  );
}

/** Products in one category, in catalogue order. */
export function productsInCategory(category: CategoryKey): Product[] {
  return catalogue().filter((p) => p.category === category);
}

/** Anchor id for a category section. The key itself, so the URL never moves. */
export function categorySlug(category: CategoryKey): string {
  return category;
}

/** One product by its URL segment, or undefined if no such product is listed. */
export function productBySlug(slug: string): Product | undefined {
  return catalogue().find((p) => p.slug === slug);
}

/**
 * Other products worth showing beneath one product page.
 *
 * Same category first, because that is what someone comparing options wants.
 * Topped up from the rest of the catalogue so the row is never half empty on a
 * category that holds only one item — a gap-toothed row reads as a broken page.
 */
export function relatedProducts(product: Product, limit = 3): Product[] {
  const all = catalogue().filter((p) => p.slug !== product.slug);
  const sameCategory = all.filter((p) => p.category === product.category);
  const rest = all.filter((p) => p.category !== product.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
