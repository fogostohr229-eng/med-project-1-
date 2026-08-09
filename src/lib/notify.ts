/**
 * Back-in-stock and new-product notifications.
 *
 * ── THE ONE RULE THIS FILE EXISTS TO ENFORCE ─────────────────────────────────
 *
 * A form that says "you're on the list" when nothing was stored is a lie told
 * to a customer at the exact moment they trusted us with their address. So
 * there is no local fallback, no in-memory list and no "pretend for the demo"
 * mode. Either a destination is configured and the address really goes there,
 * or the endpoint refuses and the form says so plainly.
 *
 * That is why `isNotifyConfigured()` is exported and read by the UI *before*
 * anyone types: the notice appears above an empty box, not after a submitted
 * one.
 *
 * ── WHY A WEBHOOK RATHER THAN AN EMAIL PROVIDER SDK ──────────────────────────
 *
 * A webhook URL reaches every one of them. Mailchimp, Brevo, Resend, Klaviyo,
 * a Zapier or Make scenario, or the client's own CRM — each accepts an HTTP
 * POST, directly or through three clicks of setup. Committing to one vendor's
 * SDK today means ripping it out when the client already pays for another,
 * and this site does not yet know which that is.
 *
 * Swap this file for a vendor SDK the moment the client names one. Nothing
 * outside it, and nothing in the UI, has to change.
 */

/** Where subscriptions are POSTed. Unset means the feature is off. */
const WEBHOOK_URL = process.env.NOTIFY_WEBHOOK_URL ?? "";

/** Optional shared secret, sent as a bearer token. */
const WEBHOOK_TOKEN = process.env.NOTIFY_WEBHOOK_TOKEN ?? "";

/**
 * Whether a destination exists.
 *
 * Fails closed, exactly like SITE_INDEXING: an unset or blank variable means
 * off, and off means the form tells the truth about it.
 */
export function isNotifyConfigured(): boolean {
  return WEBHOOK_URL.trim().length > 0;
}

export type NotifySignup = {
  email: string;
  /** The product they want back. Absent for a general list signup. */
  slug?: string;
  /** Product name at the time of signup, so the destination needs no lookup. */
  productName?: string;
  /**
   * Consent to general marketing, which is a SEPARATE permission from the
   * back-in-stock alert they asked for. Never defaulted to true.
   */
  marketingOptIn: boolean;
};

/**
 * A conservative address check.
 *
 * Deliberately not a full RFC 5322 pattern: those accept things no mail server
 * does and reject things real people have. This rejects the obvious mistakes —
 * missing @, no dot in the domain, spaces — and leaves the rest to the email
 * provider, which is the only thing that can truly say whether an address
 * exists.
 */
export function isPlausibleEmail(value: string): boolean {
  if (value.length < 6 || value.length > 254) return false;
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(value);
}

/**
 * Hands the signup to the configured destination.
 *
 * Throws on a non-2xx response so the route can answer honestly rather than
 * reporting success for a POST that was rejected.
 */
export async function sendNotifySignup(signup: NotifySignup): Promise<void> {
  if (!isNotifyConfigured()) {
    throw new Error("NOTIFY_WEBHOOK_URL is not set");
  }

  const response = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(WEBHOOK_TOKEN ? { Authorization: `Bearer ${WEBHOOK_TOKEN}` } : {}),
    },
    body: JSON.stringify({
      email: signup.email,
      slug: signup.slug,
      productName: signup.productName,
      marketingOptIn: signup.marketingOptIn,
      // The destination needs to know which of the two permissions it holds.
      // "restock" is a service message the customer asked for; "marketing" is
      // consent to be sold to, and only one of them is implied by the other.
      consent: signup.marketingOptIn ? ["restock", "marketing"] : ["restock"],
      source: "website",
      receivedAt: new Date().toISOString(),
    }),
    // A slow provider must not hold a request open indefinitely.
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Notify destination returned ${response.status}`);
  }
}
