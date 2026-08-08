import type { Metadata } from "next";
import { PageHeader } from "../../_components/PageHeader";
import { isTodo, siteFacts } from "@/lib/site-facts";
import { getDictionary } from "@/dictionaries";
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
    title: dict.contact.title,
    description: dict.contact.metaDescription,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        de: "/de/contact",
        en: "/en/contact",
        "x-default": `/${defaultLocale}/contact`,
      },
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  const details = [
    {
      label: dict.contact.labels.email,
      value: siteFacts.contact.email,
      href: (v: string) => `mailto:${v}`,
    },
    {
      label: dict.contact.labels.phone,
      value: siteFacts.contact.phone,
      href: (v: string) => `tel:${v.replace(/[^\d+]/g, "")}`,
    },
    { label: dict.contact.labels.address, value: siteFacts.contact.address },
  ].filter((d) => !isTodo(d.value));

  return (
    <>
      <PageHeader
        eyebrow={dict.contact.eyebrow}
        title={dict.contact.title}
        lead={dict.contact.lead}
      />

      <div className="container-page grid gap-12 pt-10 pb-20 sm:pt-12 lg:grid-cols-2">
        <section>
          <h2 className="text-2xl">{dict.contact.howToReach}</h2>

          {details.length > 0 ? (
            <dl className="mt-6 flex flex-col gap-5">
              {details.map((item) => (
                <div key={item.label}>
                  <dt
                    className="text-sm font-semibold tracking-wide uppercase"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    {item.label}
                  </dt>
                  <dd className="mt-1">
                    {item.href ? (
                      <a className="link" href={item.href(item.value)}>
                        {item.value}
                      </a>
                    ) : (
                      <span style={{ color: "var(--text-muted)" }}>
                        {item.value}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-4" style={{ color: "var(--text-muted)" }}>
              {dict.contact.detailsPending}
            </p>
          )}
        </section>

        <section>
          <h2 className="text-2xl">{dict.contact.whatWeHelpWith}</h2>
          <ul className="mt-6 flex flex-col gap-3">
            {dict.contact.helpPoints.map((point) => (
              <li
                key={point}
                className="rounded-[var(--radius)] border px-4 py-3.5 text-sm"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-raised)",
                  color: "var(--text-muted)",
                }}
              >
                {point}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
