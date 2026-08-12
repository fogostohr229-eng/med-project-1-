/**
 * Order submission.
 *
 * Same shape and the same rule as `notify.ts`: a webhook URL reaches any
 * destination — an order management system, a CRM, a Zapier or Make scenario,
 * or a plain inbox — and an unset URL means the feature is OFF and says so,
 * rather than accepting an order it cannot deliver.
 *
 * The website checkout accepts crypto only. This webhook submits the order and
 * selected crypto method; a payment provider or wallet flow remains separate.
 * Card details never touch this server.
 */

import { isWebhookConfigured, postToWebhook } from "./webhook";

const WEBHOOK_URL = process.env.ORDER_WEBHOOK_URL ?? "";
const WEBHOOK_TOKEN = process.env.ORDER_WEBHOOK_TOKEN ?? "";

/** Fails closed, exactly like SITE_INDEXING and NOTIFY_WEBHOOK_URL. */
export function isOrderConfigured(): boolean {
  return isWebhookConfigured(WEBHOOK_URL);
}

/** Throws on a non-2xx so the route can answer honestly. */
export async function sendOrder(order: unknown): Promise<void> {
  await postToWebhook({
    url: WEBHOOK_URL,
    token: WEBHOOK_TOKEN,
    variableName: "ORDER_WEBHOOK_URL",
    payload: {
      ...(order as Record<string, unknown>),
      source: "website",
      receivedAt: new Date().toISOString(),
    },
  });
}
