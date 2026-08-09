/**
 * Order submission.
 *
 * Same shape and the same rule as `notify.ts`: a webhook URL reaches any
 * destination — an order management system, a CRM, a Zapier or Make scenario,
 * or a plain inbox — and an unset URL means the feature is OFF and says so,
 * rather than accepting an order it cannot deliver.
 *
 * ⚠️ THIS DOES NOT TAKE PAYMENT and must not be extended to. The customer picks
 * a method at checkout and a payment link follows with the confirmation. Card
 * details never touch this server, which is what keeps it out of PCI scope
 * entirely — the correct answer for a site that is not a payment processor.
 */

const WEBHOOK_URL = process.env.ORDER_WEBHOOK_URL ?? "";
const WEBHOOK_TOKEN = process.env.ORDER_WEBHOOK_TOKEN ?? "";

/** Fails closed, exactly like SITE_INDEXING and NOTIFY_WEBHOOK_URL. */
export function isOrderConfigured(): boolean {
  return WEBHOOK_URL.trim().length > 0;
}

/** Throws on a non-2xx so the route can answer honestly. */
export async function sendOrder(order: unknown): Promise<void> {
  if (!isOrderConfigured()) {
    throw new Error("ORDER_WEBHOOK_URL is not set");
  }

  const response = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(WEBHOOK_TOKEN ? { Authorization: `Bearer ${WEBHOOK_TOKEN}` } : {}),
    },
    body: JSON.stringify({
      ...(order as Record<string, unknown>),
      source: "website",
      receivedAt: new Date().toISOString(),
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Order destination returned ${response.status}`);
  }
}
