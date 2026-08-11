import { copy } from "@/dictionaries";
import { PAYMENT_METHODS } from "../_data/payment-methods";
import { PaymentIcon } from "./PaymentIcon";

/**
 * The ways to pay.
 *
 * ── WHAT THE PICTURES ARE ────────────────────────────────────────────────────
 *
 * Each pill carries a glyph we drew of the KIND of payment, and the scheme's
 * name in text beside it. It is not the scheme's logo, and `PaymentIcon`
 * carries the full reason: those marks are licensed to merchants who hold an
 * account, and each scheme issues the official file at that point. Until then a
 * lookalike would be a certification nobody granted (§8a).
 *
 * ── WHY BANK TRANSFER AND WHATSAPP ARE IN THE ROW ────────────────────────────
 *
 * Both are ways somebody actually pays a wholesaler, and neither needs a
 * merchant account to exist — a transfer needs an IBAN and a conversation needs
 * a phone number. They are the two entries here that are true today, which is
 * also why they sit at the end rather than being buried under the schemes.
 *
 * WhatsApp means arranging payment in the chat — sending the details, agreeing
 * the total. It is deliberately NOT called WhatsApp Pay: that is a specific
 * product, it does not operate in this market, and naming it would be a claim
 * about a service nobody here provides (§2).
 */


export function PaymentMethods({
  heading = true,
}: {
  /** Off inside the checkout, where the section already has its own heading. */
  heading?: boolean;
}) {
  return (
    <section>
      {heading ? (
        <>
          <h2 className="text-2xl">{copy.payments.heading}</h2>
          <p
            className="prose-measure mt-2 text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            {copy.payments.lead}
          </p>
        </>
      ) : null}

      <ul className={`flex flex-wrap gap-2 ${heading ? "mt-6" : ""}`}>
        {PAYMENT_METHODS.map((method) => (
          <li key={method.key} className="pill">
            {/* The glyph is decoration: the name sits right beside it in real
                text, so announcing it a second time only slows a screen reader
                down. `shrink-0` because a pill that wraps must lose the words
                before it loses the picture. */}
            <span
              className="grid shrink-0 place-items-center"
              aria-hidden="true"
              style={{
                color:
                  method.glyph === "chat"
                    ? "var(--brand-whatsapp)"
                    : "var(--accent)",
              }}
            >
              <PaymentIcon glyph={method.glyph} />
            </span>
            <span className="font-semibold">{method.label}</span>
            {method.note ? (
              <span style={{ color: "var(--text-subtle)" }}>{method.note}</span>
            ) : null}
          </li>
        ))}
      </ul>

      {/* Says WHEN payment happens. Without a line here a strip of methods
          reads as "type your card in below" (§8a) — but it says it forward,
          not as a disclaimer about what the site cannot do. */}
      <p className="mt-4 text-sm" style={{ color: "var(--text-subtle)" }}>
        {copy.payments.footnote}
      </p>
    </section>
  );
}
