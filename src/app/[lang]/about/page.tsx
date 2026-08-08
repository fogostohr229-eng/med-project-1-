import type { Metadata } from "next";
import { PageHeader } from "../../_components/PageHeader";
import { isTodo, siteFacts } from "@/lib/site-facts";
import { catalogueCategories } from "../../_data/catalogue";
import { getDictionary, fill } from "@/dictionaries";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  return {
    title: dict.about.title,
    description: dict.about.metaDescription,
    alternates: {
      canonical: `/${locale}/about`,
      languages: {
        de: "/de/about",
        en: "/en/about",
        "x-default": `/${defaultLocale}/about`,
      },
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  const categories = catalogueCategories(dict);

  const registrationRows = [
    {
      label: dict.about.registrationLabels.companyRegistrationNumber,
      value: siteFacts.business.companyRegistrationNumber,
    },
    {
      label: dict.about.registrationLabels.gstNumber,
      value: siteFacts.business.gstNumber,
    },
    {
      label: dict.about.registrationLabels.foundedYear,
      value: siteFacts.business.foundedYear,
    },
  ].filter((row) => !isTodo(row.value));

  return (
    <>
      <PageHeader
        eyebrow={dict.about.eyebrow}
        title={dict.about.title}
        lead={dict.about.lead}
      />

      <div className="container-page flex flex-col gap-16 pb-20">
        <section>
          <h2 className="text-2xl">{dict.about.howItWorks}</h2>

          <ul className="mt-7 grid gap-5 sm:grid-cols-2">
            {dict.about.propositions.map((point) => (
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
            <h2 className="text-2xl">{dict.about.whatWeCarry}</h2>
            <p
              className="prose-measure mt-2"
              style={{ color: "var(--text-muted)" }}
            >
              {fill(dict.about.whatWeCarryLead, { count: categories.length })}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {categories.map((key) => (
                <li
                  key={key}
                  className="rounded-[var(--radius)] border px-3.5 py-2 text-sm"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface-raised)",
                    color: "var(--text-muted)",
                  }}
                >
                  {dict.categories[key]}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {registrationRows.length > 0 ? (
          <section>
            <h2 className="text-2xl">{dict.about.companyDetails}</h2>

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
