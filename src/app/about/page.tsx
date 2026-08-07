import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { isTodo, siteFacts } from "@/lib/site-facts";
import { catalogueCategories } from "../_data/catalogue";

export const metadata: Metadata = {
  title: "About",
  description:
    "How we bring the ranges of many medicine companies together in one place for customers.",
  alternates: { canonical: "/about" },
};

/**
 * Every statement on this page describes what the service does. There is no
 * claimed history, client count or track record, because none of that is
 * confirmed — those go in once swiss supplies them.
 */
const propositions = [
  {
    title: "One place to look",
    body: "Instead of checking several suppliers, customers see the ranges of every company we work with in a single catalogue, organised by what they are actually looking for.",
  },
  {
    title: "Information from the source",
    body: "Product details come from the companies that make them — strength, pack size and description as the manufacturer publishes them, not rewritten.",
  },
  {
    title: "Clear about prescriptions",
    body: "Items that need a prescription are marked as such on the listing itself, so nobody gets to the end of an order before finding out.",
  },
  {
    title: "Built for the companies too",
    body: "For a manufacturer, listing with us means reaching customers who are already looking, without building and running a storefront of their own.",
  },
];

const registrationRows = [
  {
    label: "Company registration no.",
    value: siteFacts.business.companyRegistrationNumber,
  },
  { label: "GST no.", value: siteFacts.business.gstNumber },
  { label: "Trading since", value: siteFacts.business.foundedYear },
].filter((row) => !isTodo(row.value));

export default function AboutPage() {
  const categories = catalogueCategories();

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="About us"
        lead="We bring the ranges of many medicine companies together in one place, so customers can find what they need without a trip to the pharmacy."
      />

      <div className="container-page flex flex-col gap-16 pb-20">
        <section>
          <h2 className="text-2xl">How it works</h2>

          <ul className="mt-7 grid gap-5 sm:grid-cols-2">
            {propositions.map((point) => (
              <li key={point.title}>
                <article className="card h-full">
                  <h3 className="text-base">{point.title}</h3>
                  <p
                    className="mt-2 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {point.body}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </section>

        {categories.length > 0 ? (
          <section>
            <h2 className="text-2xl">What we carry</h2>
            <p
              className="prose-measure mt-2"
              style={{ color: "var(--text-muted)" }}
            >
              The catalogue covers {categories.length} categories, from everyday
              essentials to items that need a prescription.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {categories.map((category) => (
                <li
                  key={category}
                  className="rounded-[var(--radius)] border px-3.5 py-2 text-sm"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface-raised)",
                    color: "var(--text-muted)",
                  }}
                >
                  {category}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {registrationRows.length > 0 ? (
          <section>
            <h2 className="text-2xl">Company details</h2>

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
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}
      </div>
    </>
  );
}
