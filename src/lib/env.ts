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
 * Fills the regulated pharmacy credentials with obviously-fake demo values, so
 * the finished design can be reviewed before the real registration exists.
 * FAIL CLOSED, exactly like SITE_INDEXING — only the literal string "true".
 *
 * What it fills in is deliberately unmistakable: every value reads DEMO, and a
 * banner sits at the top of every page while it is on. It is not a way to ship
 * a pharmacy site that merely looks registered. A licence number or a BIG
 * number that could pass for real is a false claim of regulatory status, which
 * is why the demo values are ugly on purpose.
 *
 * ⚠️ This must never be set on a production deployment. The two switches are
 * mutually exclusive and the build refuses to run with both on — see below.
 */
export const DEMO_CREDENTIALS = process.env.SITE_DEMO_CREDENTIALS === "true";

/**
 * Demo credentials on a publicly indexable site would be a site presenting
 * fake regulatory status to the open web. Fail the build rather than let one
 * environment mistake produce that.
 */
if (INDEXING_ENABLED && DEMO_CREDENTIALS) {
  throw new Error(
    "SITE_INDEXING and SITE_DEMO_CREDENTIALS are both 'true'. Demo credentials " +
      "are fake regulatory details and must never be indexable. Unset one.",
  );
}

/**
 * The site's public origin, used for canonical URLs, Open Graph images and the
 * sitemap. Falls back to localhost so development never emits a fake domain.
 */
export const SITE_URL = (
  process.env.SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

/** True when SITE_URL is still the development fallback. */
export const SITE_URL_IS_PLACEHOLDER = !process.env.SITE_URL;
