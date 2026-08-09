"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { CategoryIcon } from "./CategoryIcon";
import { EmptyState } from "./EmptyState";
import type { CategoryKey, Product } from "../_data/products";
import { copy, fill } from "@/dictionaries";

/**
 * Search and category browsing over the catalogue.
 *
 * With nothing typed and no category chosen it renders the ORIGINAL grouped
 * view — a section per category, each with its `id` anchor. That matters for
 * two reasons: it is what a search engine and a first-time visitor see, and the
 * homepage category tiles link straight to those anchors. Replacing the grouped
 * view with a filter UI would have broken every one of those links.
 *
 * Only once a search or category is active does it switch to a flat list.
 *
 * ── WHY THERE IS NO PRESCRIPTION OR AVAILABILITY FILTER ──────────────────────
 *
 * Both existed and were removed deliberately. A filter that hides sold-out
 * lines hides the fact that the shop stocks them at all — the visitor concludes
 * the product is not sold here and leaves, rather than seeing it, seeing that
 * it is temporarily out, and leaving an address. The "email me when it's back"
 * button only earns its keep if the sold-out product is visible in the first
 * place. Same for prescription items: hiding them loses the customer who came
 * looking for exactly that.
 *
 * The badges stay. Labelling what something is helps; removing it from view
 * does not.
 *
 * All of it happens in the browser over a list the server already rendered, so
 * there is no request per keystroke, nothing to rate-limit, and the unfiltered
 * HTML still contains every product and every link to it.
 */

/**
 * Lowercases and strips accents, so a search typed without them still matches —
 * "Munchen" finds "München", "creme" finds "crème". Someone searching on a
 * phone keyboard rarely reaches for the accented key.
 */
function normalise(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    // The combining-marks block, written as escapes rather than literal marks —
    // a bare combining character in source is invisible and gets mangled by any
    // tool that touches the file.
    .replace(/[\u0300-\u036f]/g, "");
}

export function ProductBrowser({
  products,
  categories,
}: {
  products: Product[];
  categories: CategoryKey[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryKey | "all">("all");
  const filtering = query.trim() !== "" || category !== "all";

  // Each product's searchable text, built once rather than on every keystroke.
  const haystacks = useMemo(() => {
    const map = new Map<string, string>();
    for (const product of products) {
      map.set(
        product.slug,
        normalise(
          [
            product.name,
            product.company,
            product.strength,
            product.packSize,
            product.usage,
            product.category ? copy.categories[product.category] : "",
          ].join(" "),
        ),
      );
    }
    return map;
  }, [products]);

  const matches = useMemo(() => {
    if (!filtering) return products;
    const needle = normalise(query.trim());

    return products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (needle && !(haystacks.get(product.slug) ?? "").includes(needle)) {
        return false;
      }
      return true;
    });
  }, [products, filtering, query, category, haystacks]);

  function clear() {
    setQuery("");
    setCategory("all");
  }

  return (
    <>
      <div className="flex flex-col gap-5">
        <div>
          <label className="field-label" htmlFor="product-search">
            {copy.products.searchLabel}
          </label>
          <div className="field-shell">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
              style={{ color: "var(--text-subtle)" }}
            >
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4.5 4.5" />
            </svg>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.products.searchPlaceholder}
              autoComplete="off"
            />
          </div>
        </div>

        {/*
          Category chips. These filter; the anchor links to each section still
          exist in the grouped view below.

          They WRAP rather than scroll sideways. As a `.scroll-x` row the last
          chip was sliced through the middle of a word at the edge of the
          screen, which reads as a broken layout rather than as "there is more
          this way" — and with eleven sections there was always a sliced one.
          Wrapping costs two rows on a phone and clips nothing. This is the same
          lesson §1 already records about the navigation.
        */}
        <div>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={copy.products.categoriesNav}
          >
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={category === "all"}
              className={category === "all" ? "pill pill-accent" : "pill"}
            >
              {copy.products.filterAll}
            </button>

            {categories.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                aria-pressed={category === key}
                className={category === key ? "pill pill-accent" : "pill"}
              >
                <CategoryIcon category={key} size={18} />
                {copy.categories[key]}
              </button>
            ))}
          </div>
        </div>

        {filtering ? (
          <div>
            <button type="button" onClick={clear} className="btn btn-ghost">
              {copy.products.clearFilters}
            </button>
          </div>
        ) : null}
      </div>

      {/* A live region: typing changes the count, and someone using a screen
          reader needs to hear that without hunting for it. */}
      <p
        className="mt-6 text-sm"
        style={{ color: "var(--text-subtle)" }}
        aria-live="polite"
      >
        {matches.length === 1
          ? copy.products.resultOne
          : fill(copy.products.resultCount, { count: matches.length })}
      </p>

      {filtering ? (
        matches.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title={copy.products.noResultsTitle}
              body={copy.products.noResultsBody}
            />
            <div className="mt-8">
              <button type="button" onClick={clear} className="btn btn-primary">
                {copy.products.clearFilters}
              </button>
            </div>
          </div>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        )
      ) : (
        <div className="mt-10 flex flex-col gap-16">
          {categories.map((key) => {
            const inCategory = products.filter((p) => p.category === key);
            if (inCategory.length === 0) return null;

            return (
              <section key={key} id={key} className="reveal scroll-mt-28">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="icon-badge shrink-0">
                      <CategoryIcon category={key} />
                    </span>
                    <h2 className="min-w-0 hyphens-auto break-words text-2xl">
                      {copy.categories[key]}
                    </h2>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <p
                      className="hidden text-sm sm:block"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      {inCategory.length}{" "}
                      {inCategory.length === 1
                        ? copy.common.product
                        : copy.common.products}
                    </p>

                    {/* A real route, not a filter state. A section someone can
                        link to and a search engine can rank is worth more than
                        a chip that only exists once JavaScript has run (§13). */}
                    <Link
                      href={`/products/category/${key}`}
                      className="btn btn-secondary btn-small"
                    >
                      {copy.products.viewAllInCategory}
                    </Link>
                  </div>
                </div>

                <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {inCategory.map((product) => (
                    <li key={product.slug}>
                      <ProductCard product={product} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}
