import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { EmptyState } from "../_components/EmptyState";
import { isTodo, siteFacts } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who we are, how the marketplace works, and the companies whose ranges we carry.",
  alternates: { canonical: "/about" },
};

/** Company registrations a B2B partner checks before signing. */
const registrationRows: { label: string; value: string }[] = [
  {
    label: "Company registration no.",
    value: siteFacts.business.companyRegistrationNumber,
  },
  { label: "GST no.", value: siteFacts.business.gstNumber },
  { label: "Trading since", value: siteFacts.business.foundedYear },
];

export default function AboutPage() {
  const allOutstanding = registrationRows.every((row) => isTodo(row.value));

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="About us"
        lead="We bring the ranges of many medicine companies together in one place, so customers can find what they need without a trip to the pharmacy."
      />

      <div className="container-page flex flex-col gap-14 pb-20">
        <section>
          <h2 className="text-2xl">Who we are</h2>
          <div className="mt-5">
            <EmptyState
              title="This section is waiting on your words"
              body="An About page is a trust page — for a site selling medicines it is often the thing a customer checks before ordering anything. Writing it from imagination would put invented history and an invented track record in front of them."
              needed={[
                "How long you have been operating, and from where",
                "Who runs the business",
                "How the marketplace works — who fulfils and delivers an order",
                "Which companies' ranges you carry",
                "Anything genuinely distinctive — do not pad it",
              ]}
            />
          </div>
        </section>

        <section>
          <h2 className="text-2xl">Company details</h2>
          <p
            className="prose-measure mt-2 text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            Straight from your registration documents. Nothing here is filled in
            from guesswork.
          </p>

          <div
            className="scroll-x mt-6 rounded-[var(--radius-lg)] border"
            style={{ borderColor: "var(--border)" }}
          >
            <table className="w-full min-w-[34rem] text-sm">
              <tbody>
                {registrationRows.map((row, i) => (
                  <tr
                    key={row.label}
                    className={i === 0 ? "" : "border-t"}
                    style={{ borderColor: "var(--border)" }}
                  >
                    <th
                      scope="row"
                      className="w-1/2 px-4 py-3 text-left font-medium"
                      style={{ color: "var(--text)" }}
                    >
                      {row.label}
                    </th>
                    <td
                      className="px-4 py-3"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {isTodo(row.value) ? (
                        <span
                          className="rounded-[var(--radius-sm)] border border-dashed px-1.5 py-0.5"
                          style={{
                            borderColor: "var(--border-strong)",
                            color: "var(--text-subtle)",
                          }}
                        >
                          Not supplied yet
                        </span>
                      ) : (
                        row.value
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {allOutstanding ? (
            <p className="notice mt-5">
              None of these have been supplied yet. Fill them in before this
              page goes public — a blank credentials table reads worse than no
              table at all.
            </p>
          ) : null}
        </section>
      </div>
    </>
  );
}
