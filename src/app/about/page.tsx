import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { CategoryIcon } from "../_components/CategoryIcon";
import { isTodo, siteFacts } from "@/lib/site-facts";
import { catalogueCategories } from "../_data/catalogue";
import { copy, fill } from "@/dictionaries";

export const metadata: Metadata = {
  title: copy.about.title,
  description: copy.about.metaDescription,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const categories = catalogueCategories();

  const registrationRows = [
    {
      label: copy.about.registrationLabels.companyRegistrationNumber,
      value: siteFacts.business.companyRegistrationNumber,
    },
    {
      label: copy.about.registrationLabels.gstNumber,
      value: siteFacts.business.gstNumber,
    },
    {
      label: copy.about.registrationLabels.foundedYear,
      value: siteFacts.business.foundedYear,
    },
  ].filter((row) => !isTodo(row.value));

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: copy.nav.home },
          { label: copy.nav.about },
        ]}
        eyebrow={copy.about.eyebrow}
        title={copy.about.title}
        lead={copy.about.lead}
      />

      <div className="container-page flex flex-col gap-16 pt-8 pb-20 sm:pt-12">
        <section>
          <h2 className="text-2xl">{copy.about.howItWorks}</h2>

          <ul className="mt-7 grid gap-5 sm:grid-cols-2">
            {copy.about.propositions.map((point) => (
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
            <h2 className="text-2xl">{copy.about.whatWeCarry}</h2>
            <p
              className="prose-measure mt-2"
              style={{ color: "var(--text-muted)" }}
            >
              {fill(copy.about.whatWeCarryLead, { count: categories.length })}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {categories.map((key) => (
                <li key={key} className="pill">
                  <CategoryIcon category={key} size={18} />
                  {copy.categories[key]}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {registrationRows.length > 0 ? (
          <section>
            <h2 className="text-2xl">{copy.about.companyDetails}</h2>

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
