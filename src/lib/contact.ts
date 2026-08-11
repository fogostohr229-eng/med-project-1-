/**
 * Messages sent from the contact form.
 *
 * Same arrangement as `notify.ts` and `order.ts`, for the same reason: a
 * webhook URL reaches any destination — a shared inbox, a helpdesk, a CRM, a
 * Zapier or Make scenario — and an unset URL means the feature is OFF and says
 * so, rather than accepting a message it cannot deliver.
 *
 * ── WHY THIS IS ITS OWN VARIABLE ─────────────────────────────────────────────
 *
 * It would be less to configure if a contact message went to the same place as
 * a stock alert, and it would be wrong. A stock alert belongs in a mailing
 * tool; a customer's question belongs in front of a person, today. They also
 * fail separately: a marketing tool being down must not silence the one route
 * a customer has for a problem with an order. Separate variables let the client
 * point them at separate places and see, in the form itself, which of the two
 * is connected.
 *
 * ── WHAT IT IS ALLOWED TO CARRY ──────────────────────────────────────────────
 *
 * Name, email, an optional phone number, a subject and a message. Nothing is
 * stored here — there is no database on this site — and nothing is added to a
 * mailing list by sending one, which is what the privacy page says and must
 * stay true (§14a).
 */

import { isWebhookConfigured, postToWebhook } from "./webhook";

const WEBHOOK_URL = process.env.CONTACT_WEBHOOK_URL ?? "";
const WEBHOOK_TOKEN = process.env.CONTACT_WEBHOOK_TOKEN ?? "";

/** Fails closed, exactly like SITE_INDEXING and the other two webhooks. */
export function isContactConfigured(): boolean {
  return isWebhookConfigured(WEBHOOK_URL);
}

/**
 * The subjects the form offers.
 *
 * A fixed list rather than free text, so the destination can route messages
 * without reading them — and so the form cannot be turned into an open relay
 * for arbitrary strings in a mail subject line.
 *
 * These mirror the "what we can help with" list on the contact page. Keep the
 * two in step: a subject nobody can be helped with is a promise the site
 * cannot keep (§14).
 */
export const CONTACT_SUBJECTS = [
  "product",
  "order",
  "other",
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number];

export function isContactSubject(value: unknown): value is ContactSubject {
  return (
    typeof value === "string" &&
    (CONTACT_SUBJECTS as readonly string[]).includes(value)
  );
}

export type ContactMessage = {
  name: string;
  email: string;
  /** Optional. Some people would rather be rung than written to. */
  phone?: string;
  subject: ContactSubject;
  message: string;
};

/** Throws on a non-2xx so the route can answer honestly. */
export async function sendContactMessage(
  contact: ContactMessage,
): Promise<void> {
  await postToWebhook({
    url: WEBHOOK_URL,
    token: WEBHOOK_TOKEN,
    variableName: "CONTACT_WEBHOOK_URL",
    payload: {
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      subject: contact.subject,
      message: contact.message,
      source: "website-contact-form",
      receivedAt: new Date().toISOString(),
    },
  });
}
