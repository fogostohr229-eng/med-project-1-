"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { CategoryIcon } from "./CategoryIcon";
import { EmptyState } from "./EmptyState";
import { t, type CategoryKey, type Product } from "../_data/products";
import { getDictionary, fill } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";

/**
 * Search and filtering over the catalogue.
 *
 * With nothing typed and no filter chosen it renders the ORIGINAL grouped view —
 * a section per category, each with its `id` anchor. That matters for two
 * reasons: it is what a search engine and a first-time visitor see, and the
 * homepage category tiles link straight to those anchors. Replacing the grouped
 * view with a filter UI would have broken every one of those links.
 *
 * Only once a filter is active does it switch to a flat list of matches.
 *
 * All of it happens in the browser over a list the server already rendered, so
 * there is no request per keystroke, nothing to rate-limit, and the unfiltered
 * HTML still contains every product and every link to it.
 */

/**
 * Lowercases and strips accents so "Erkaltung" finds "Erkältung" and "uber"
 * finds "über". Someone searching on a phone keyboard rarely types the umlaut.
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

type Script = "all" | "yes" | "no";

export function ProductBrowser({
  products,
  categories,
  locale,
}: {
  products: Product[];
  categories: CategoryKey[];
  locale: Locale;
}) {
  const dict = getDictionary(locale);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryKey | "all">("all");
  const [script, setScript] = useState<Script>("all");

  const filtering = query.trim() !== "" || category !== "all" || script !== "all";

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
            t(product.strength, locale),
            t(product.packSize, locale),
            t(product.usage, locale),
            product.category ? dict.categories[product.category] : "",
          ].join(" "),
        ),
      );
    }
    return map;
  }, [products, locale, dict]);

  const matches = useMemo(() => {
    if (!filtering) return products;
    const needle = normalise(query.trim());

    return products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (script === "yes" && !product.prescriptionRequired) return false;
      if (script === "no" && product.prescriptionRequired) return false;
      if (needle && !(haystacks.get(product.slug) ?? "").includes(needle)) {
        return false;
      }
      return true;
    });
  }, [products, filtering, query, category, script, haystacks]);

  function clear() {
    setQuery("");
    setCategory("all");
    setScript("all");
  }

  return (
    <>
      <div className="flex flex-col gap-5">
        <div>
          <label className="field-label" htmlFor="product-search">
            {dict.products.searchLabel}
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
              placeholder={dict.products.searchPlaceholder}
              autoComplete="off"
            />
          </div>
        </div>

        {/* Category chips. These filter; the anchor links to each section still
            exist in the grouped view below. */}
        <div className="scroll-x -mx-1 px-1 pb-1">
          <div
            className="flex gap-2"
            role="group"
            aria-label={dict.products.categoriesNav}
          >
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={category === "all"}
              className={category === "all" ? "pill pill-accent" : "pill"}
            >
              {dict.products.filterAll}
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
                {dict.categories[key]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ["all", dict.products.scriptAll],
              ["no", dict.products.scriptNo],
              ["yes", dict.products.scriptYes],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setScript(value)}
              aria-pressed={script === value}
              className={script === value ? "pill pill-accent" : "pill"}
            >
              {label}
            </button>
          ))}

          {filtering ? (
            <button type="button" onClick={clear} className="btn btn-ghost">
              {dict.products.clearFilters}
            </button>
          ) : null}
        </div>
      </div>

      {/* A live region: typing changes the count, and someone using a screen
          reader needs to hear that without hunting for it. */}
      <p
        className="mt-6 text-sm"
        style={{ color: "var(--text-subtle)" }}
        aria-live="polite"
      >
        {matches.length === 1
          ? dict.products.resultOne
          : fill(dict.products.resultCount, { count: matches.length })}
      </p>

      {filtering ? (
        matches.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              locale={locale}
              title={dict.products.noResultsTitle}
              body={dict.products.noResultsBody}
            />
            <div className="mt-8">
              <button type="button" onClick={clear} className="btn btn-primary">
                {dict.products.clearFilters}
              </button>
            </div>
          </div>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} locale={locale} />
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
              <section key={key} id={key} className="scroll-mt-28">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="icon-badge shrink-0">
                      <CategoryIcon category={key} />
                    </span>
                    <h2 className="min-w-0 hyphens-auto break-words text-2xl">
                      {dict.categories[key]}
                    </h2>
                  </div>
                  <p
                    className="shrink-0 text-sm"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    {inCategory.length}{" "}
                    {inCategory.length === 1
                      ? dict.common.product
                      : dict.common.products}
                  </p>
                </div>

                <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {inCategory.map((product) => (
                    <li key={product.slug}>
                      <ProductCard product={product} locale={locale} />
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
