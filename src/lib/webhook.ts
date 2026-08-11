/**
 * Posting JSON to a configured destination.
 *
 * ── WHY THIS FILE EXISTS ─────────────────────────────────────────────────────
 *
 * Three features on this site hand something to an outside system: a
 * back-in-stock signup, an order, and now a contact message. All three are the
 * same shape — a URL from the environment, an optional bearer token, a JSON
 * body, a timeout, and a throw on anything that is not 2xx — and the first two
 * were written out twice, in `notify.ts` and `order.ts`, with the timeout
 * silently different between them.
 *
 * A third copy is how the pattern starts drifting: one of them grows a retry,
 * another forgets the timeout, and the difference is only discovered when a
 * destination is slow. So the fetch lives here once (§6) and each feature keeps
 * only what is genuinely its own: which variable configures it, what it sends,
 * and what it says when it is off.
 *
 * ── WHAT THIS FILE DELIBERATELY DOES NOT DO ──────────────────────────────────
 *
 * No retry, and no swallowing. Every caller answers a person who is waiting,
 * and a failure they are told about is one they can act on — sending again,
 * or using the email address on the contact page. A silent retry loop turns a
 * refusal into a wait with no end and, worse, can deliver twice.
 */

/** Every destination gets the same patience. Long enough for a cold serverless
 *  function at the other end, short enough that nobody watches a spinner. */
const TIMEOUT_MS = 10000;

/**
 * Whether a webhook variable is actually set.
 *
 * Fails closed, exactly like `SITE_INDEXING`: unset, empty or whitespace all
 * mean off, and off is stated plainly in the UI rather than discovered by a
 * customer whose message went nowhere.
 */
export function isWebhookConfigured(url: string): boolean {
  return url.trim().length > 0;
}

/**
 * POSTs `payload` as JSON.
 *
 * Throws when the destination is unset, unreachable, too slow, or answers
 * anything but 2xx — so a route can only report success when there was one.
 */
export async function postToWebhook({
  url,
  token,
  payload,
  variableName,
}: {
  url: string;
  token?: string;
  payload: unknown;
  /** Named in the error, so a misconfigured deploy says which one is missing. */
  variableName: string;
}): Promise<void> {
  if (!isWebhookConfigured(url)) {
    throw new Error(`${variableName} is not set`);
  }

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`${variableName} destination returned ${response.status}`);
  }
}
