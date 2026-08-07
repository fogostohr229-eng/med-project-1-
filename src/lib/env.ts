/**
 * Environment-driven switches.
 *
 * Nothing in here is ever changed by editing code to go live — the values come
 * from the host (Vercel/Netlify project settings). That is deliberate: it keeps
 * the decision to publish in swiss's hands, not in a commit.
 */

/**
 * Search-engine indexing kill switch. FAIL CLOSED.
 *
 * Indexing is allowed only when the host sets SITE_INDEXING to the exact
 * string "true". Unset, empty, "1", "yes", "TRUE", or a typo all leave the
 * site noindex. A misconfigured deploy therefore cannot be indexed by accident
 * — the worst case is a live site that search engines ignore, which is
 * recoverable. The reverse is not.
 *
 * Deliberately NOT a NEXT_PUBLIC_ variable: it is only read on the server when
 * metadata, robots.txt and the sitemap are generated.
 */
export const INDEXING_ENABLED = process.env.SITE_INDEXING === "true";

/**
 * The site's public origin, used for canonical URLs, Open Graph images and the
 * sitemap. Falls back to localhost so development never emits a fake domain.
 */
export const SITE_URL = (
  process.env.SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

/** True when SITE_URL is still the development fallback. */
export const SITE_URL_IS_PLACEHOLDER = !process.env.SITE_URL;
