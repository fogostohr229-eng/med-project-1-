import { copy } from "@/dictionaries";

/**
 * The ways to pay.
 *
 * ── WHY THESE ARE NOT LOGOS ──────────────────────────────────────────────────
 *
 * The iDEAL, Bancontact, Google Pay and card-scheme marks are trademarks. Each
 * scheme licenses them to merchants who have been accepted, and each publishes
 * brand rules covering size, clear space and colour. Drawing lookalikes in code
 * would put a trust mark on a site not entitled to it — the same counterfeit
 * problem as the EU common pharmacy logo, and §8's one standing exception
 * exists precisely for that reason.
 *
 * So each method is its NAME, set in type, inside the site's own pill. That is
 * honest today and costs nothing: when the merchant accounts exist, every
 * scheme hands over official SVGs and they drop in here, in one file, without
 * the layout changing.
 *
 * The crypto entry names the majors and says "400+ more" rather than drawing
 * coin logos, which have exactly the same trademark position.
 */

const methods = [
  { key: "ideal", label: copy.payments.ideal },
  { key: "bancontact", label: copy.payments.bancontact },
  { key: "card", label: copy.payments.card, note: copy.payments.cardNote },
  { key: "google-pay", label: copy.payments.googlePay },
  { key: "crypto", label: copy.payments.crypto, note: copy.payments.cryptoNote },
] as const;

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
        {methods.map((method) => (
          <li key={method.key} className="pill">
            <span className="font-semibold">{method.label}</span>
            {"note" in method && method.note ? (
              <span style={{ color: "var(--text-subtle)" }}>{method.note}</span>
            ) : null}
          </li>
        ))}
      </ul>

      {/* Says what the row does NOT mean. Without it, a strip of payment badges
          reads as "you can pay here", and this site takes no payment. */}
      <p className="mt-4 text-sm" style={{ color: "var(--text-subtle)" }}>
        {copy.payments.footnote}
      </p>
    </section>
  );
}
