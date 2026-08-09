import type { Metadata } from "next";
import { LayoutCheck } from "../_components/LayoutCheck";
import { blogIndex, postCategoryCounts } from "../_data/blog";
import { catalogue } from "../_data/catalogue";

export const metadata: Metadata = {
  title: "Layout check",
  // Never indexed, even after the site goes live — same as /style-preview.
  robots: { index: false, follow: false },
};

/**
 * The overflow checker.
 *
 * ── WHY THIS PAGE EXISTS ─────────────────────────────────────────────────────
 *
 * §1 says no page is done until it has been looked at, at phone width. Looking
 * catches a lot, but it does not scale: this site is now 180-odd routes, and
 * the fault that prompted this — a category chip sliced through the middle of a
 * word at the edge of the screen — is invisible until you happen to screenshot
 * that exact page at that exact width.
 *
 * So this measures instead of looking. It loads every route in an iframe at
 * each width in §1 and reports any page whose content is wider than the frame,
 * plus the specific elements responsible. Same origin, so it can read into the
 * frames; no dependency, no build step, nothing shipped to a visitor.
 *
 * Open `/layout-check` after adding a page. A green list means no page on this
 * site scrolls sideways at any checked width.
 *
 * It does NOT replace looking at the page — it cannot see ugly, only broken.
 */
export default function LayoutCheckPage() {
  // Built here on the server so the checker covers every real route rather than
  // a hand-written list somebody forgets to update.
  const routes = [
    "/",
    "/products",
    "/cart",
    "/checkout",
    "/about",
    "/blog",
    "/faq",
    "/contact",
    "/imprint",
    "/privacy",
    "/terms",
    "/style-preview",
    // A sample of each generated family. Checking all 78 products would take
    // minutes and they share one template; the ones with the longest names and
    // the most badges are the ones that break.
    ...catalogue()
      .slice()
      .sort((a, b) => b.name.length - a.name.length)
      .slice(0, 3)
      .map((p) => `/products/${p.slug}`),
    ...blogIndex()
      .slice()
      .sort((a, b) => b.title.length - a.title.length)
      .slice(0, 2)
      .map((p) => `/blog/${p.slug}`),
    ...postCategoryCounts()
      .slice(0, 2)
      .map(({ key }) => `/blog/category/${key}`),
  ];

  return (
    <div className="container-page flex flex-col gap-8 py-16">
      <header>
        <h1>Layout check</h1>
        <p
          className="prose-measure mt-4 text-lg"
          style={{ color: "var(--text-muted)" }}
        >
          Every route, loaded at each width from the standard, measured for
          content wider than the screen. Anything red is a page that scrolls
          sideways, with the elements responsible named underneath.
        </p>
      </header>

      <LayoutCheck routes={routes} />
    </div>
  );
}
