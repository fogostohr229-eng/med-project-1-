import { isTodo, siteFacts } from "@/lib/site-facts";
import { copy } from "@/dictionaries";

/**
 * The pharmacy's regulated credentials, and the slot for the EU common logo.
 *
 * This is the block a cautious customer actually reads before ordering
 * medicine from a site they have not used before, so it is built to be checked
 * rather than to look reassuring. Every row is gated on `site-facts`: an
 * unconfirmed credential produces no row at all, because a claim of regulatory
 * status is the one thing on this site that must never be approximated.
 *
 * ── WHY THE LOGO IS NOT DRAWN HERE ───────────────────────────────────────────
 *
 * The EU common logo is not decoration and it is not ours to draw. It is issued
 * per member state, carries that state's flag, and its entire meaning is that
 * clicking it lands you on a government register that lists this exact site.
 * Rendered without a working link to a real entry it is a counterfeit trust
 * mark — the precise thing illegal pharmacies copy, and the precise thing this
 * block exists to let a customer verify.
 *
 * So until `registerEntryUrl` is real, this renders an empty, honestly-labelled
 * slot at the right size and position. You can judge the layout; you cannot
 * accidentally ship a fake credential.
 */
export function PharmacyCredentials() {
  const p = siteFacts.pharmacy;
  const t = copy.pharmacy;

  const row = (label: string, value: string) =>
    isTodo(value) ? [] : [{ label, value }];

  const rows = [
    ...row(t.licenceLabel, p.licenceNumber),
    ...row(t.authorityLabel, p.licenceAuthority),
    ...row(t.pharmacistLabel, p.pharmacistName),
    ...row(t.registrationLabel, p.pharmacistRegistrationNumber),
    ...row(t.chamberLabel, p.chamberOfCommerceNumber),
    ...row(t.vatLabel, p.vatNumber),
  ];

  const registered = !isTodo(p.registerEntryUrl);

  // Nothing confirmed at all means nothing to show. An empty bordered box
  // claiming "Registered pharmacy" would be worse than no block.
  if (rows.length === 0 && !registered) return null;

  return (
    <section
      className="rounded-[var(--radius-lg)] border p-6 sm:p-8"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
      aria-labelledby="pharmacy-credentials"
    >
      <h2 id="pharmacy-credentials" className="text-xl">
        {t.heading}
      </h2>

      <p
        className="prose-measure mt-3 text-sm"
        style={{ color: "var(--text-muted)" }}
      >
        {t.registerExplainer}
      </p>

      <div className="mt-7 flex flex-col gap-8 sm:flex-row sm:items-start">
        {/* The logo slot. Fixed size either way, so the layout you review now
            is the layout you get once the real mark drops in. */}
        <div className="shrink-0">
          {registered ? (
            <a
              href={p.registerEntryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet inline-flex flex-col gap-2"
            >
              {/* The official artwork is supplied by the issuing authority and
                  dropped in at public/eu-common-logo.svg. It is intentionally
                  not drawn in code — see the note at the top of this file. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/eu-common-logo.svg"
                alt={t.registerLinkText}
                width={90}
                height={51}
              />
              <span className="text-sm">{t.registerLinkText}</span>
            </a>
          ) : (
            <div
              className="flex items-center justify-center rounded-[var(--radius)] border border-dashed p-3 text-center"
              style={{
                width: 90,
                height: 51,
                borderColor: "var(--border-strong)",
                color: "var(--text-subtle)",
                fontSize: "0.6875rem",
                lineHeight: 1.2,
              }}
            >
              EU logo
            </div>
          )}
        </div>

        {rows.length > 0 ? (
          <dl className="grid min-w-0 flex-1 gap-x-6 gap-y-4 sm:grid-cols-2">
            {rows.map((r) => (
              <div key={r.label} className="min-w-0">
                <dt
                  className="text-xs font-semibold tracking-wide uppercase"
                  style={{ color: "var(--text-subtle)" }}
                >
                  {r.label}
                </dt>
                <dd
                  className="mt-1 hyphens-auto break-words text-sm"
                  style={{ color: "var(--text)" }}
                >
                  {r.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>

      {!registered ? (
        <p className="notice mt-7">{t.logoSlotPending}</p>
      ) : null}
    </section>
  );
}
