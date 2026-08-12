"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { EmptyState } from "./EmptyState";
import type { CategoryKey, Product } from "../_data/products";
import { copy, fill } from "@/dictionaries";
import styles from "./ProductBrowser.module.css";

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
 * ── WHY THERE IS NO AVAILABILITY FILTER ──────────────────────────────────────
 *
 * It existed and was removed deliberately. A filter that hides sold-out
 * lines hides the fact that the shop stocks them at all — the visitor concludes
 * the product is not sold here and leaves, rather than seeing it, seeing that
 * it is temporarily out, and leaving an address. The "email me when it's back"
 * button only earns its keep if the sold-out product is visible in the first
 * place.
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
  const [company, setCompany] = useState("all");
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);
  const pageSize = 16;
  const filtering = query.trim() !== "" || category !== "all" || company !== "all";

  const companies = useMemo(
    () => Array.from(new Set(products.map((product) => product.company).filter(Boolean) as string[])).sort(),
    [products],
  );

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
    const needle = normalise(query.trim());

    const filtered = products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (company !== "all" && product.company !== company) return false;
      if (needle && !(haystacks.get(product.slug) ?? "").includes(needle)) {
        return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      if (sort === "price-low") return (a.priceMinor ?? Infinity) - (b.priceMinor ?? Infinity);
      if (sort === "price-high") return (b.priceMinor ?? -1) - (a.priceMinor ?? -1);
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });
  }, [products, query, category, company, sort, haystacks]);

  function clear() {
    setQuery("");
    setCategory("all");
    setCompany("all");
    setPage(1);
  }

  const pageCount = Math.ceil(matches.length / pageSize);
  const currentPage = Math.min(page, Math.max(pageCount, 1));

  function goToPage(nextPage: number) {
    setPage(Math.min(Math.max(nextPage, 1), pageCount));
    document.getElementById("products-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className={styles.browser}>
      <aside className={styles.filters}>
        <div className={styles.filterHeading}>
          <h2>Filters</h2>
          {filtering ? <button type="button" onClick={clear}>Clear all</button> : null}
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="product-search">Search products</label>
          <div className={styles.search}>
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
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              placeholder={copy.products.searchPlaceholder}
              autoComplete="off"
            />
          </div>
        </div>

        <fieldset className={styles.filterGroup}>
          <legend>Categories</legend>
          <label className={styles.check}><input type="radio" name="category" checked={category === "all"} onChange={() => { setCategory("all"); setPage(1); }} />All medicines <span>{products.length}</span></label>
          {categories.map((key) => {
            const count = products.filter((product) => product.category === key).length;
            return <label id={key} className={styles.check} key={key}><input type="radio" name="category" checked={category === key} onChange={() => { setCategory(key); setPage(1); }} />{copy.categories[key]} <span>{count}</span></label>;
          })}
        </fieldset>

        <fieldset className={styles.filterGroup}>
          <legend>Company</legend>
          <label className={styles.check}><input type="radio" name="company" checked={company === "all"} onChange={() => { setCompany("all"); setPage(1); }} />All companies</label>
          {companies.slice(0, 6).map((name) => <label className={styles.check} key={name}><input type="radio" name="company" checked={company === name} onChange={() => { setCompany(name); setPage(1); }} />{name}</label>)}
        </fieldset>

        <button type="button" className={styles.apply} onClick={() => document.getElementById("products-results")?.scrollIntoView({ behavior: "smooth", block: "start" })}>Apply filters</button>
      </aside>

      <section id="products-results" className={styles.results}>
        <div className={styles.toolbar}>
          <p aria-live="polite">
            {matches.length === 1 ? copy.products.resultOne : fill(copy.products.resultCount, { count: matches.length })}
          </p>
          <label>Sort by:
            <select value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="name">Name</option>
            </select>
          </label>
        </div>

        {matches.length === 0 ? (
          <div className={styles.empty}>
            <EmptyState
              title={copy.products.noResultsTitle}
              body={copy.products.noResultsBody}
            />
            <button type="button" onClick={clear} className="btn btn-primary">{copy.products.clearFilters}</button>
          </div>
        ) : (
          <>
          <ul className={styles.grid}>
            {matches.slice((currentPage - 1) * pageSize, currentPage * pageSize).map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
          {pageCount > 1 ? (
            <nav className={styles.pagination} aria-label="Product pages">
              <button type="button" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous page">‹</button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                <button
                  type="button"
                  key={pageNumber}
                  className={pageNumber === currentPage ? styles.activePage : undefined}
                  onClick={() => goToPage(pageNumber)}
                  aria-label={`Page ${pageNumber}`}
                  aria-current={pageNumber === currentPage ? "page" : undefined}
                >
                  {pageNumber}
                </button>
              ))}
              <button type="button" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === pageCount} aria-label="Next page">›</button>
            </nav>
          ) : null}
          </>
        )}
      </section>
    </div>
  );
}
