import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { isTodo, siteFacts } from "@/lib/site-facts";
import { copy } from "@/dictionaries";

export const metadata: Metadata = {
  title: copy.contact.title,
  description: copy.contact.metaDescription,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const details = [
    {
      label: copy.contact.labels.email,
      value: siteFacts.contact.email,
      href: (v: string) => `mailto:${v}`,
    },
    {
      label: copy.contact.labels.phone,
      value: siteFacts.contact.phone,
      href: (v: string) => `tel:${v.replace(/[^\d+]/g, "")}`,
    },
    { label: copy.contact.labels.address, value: siteFacts.contact.address },
  ].filter((d) => !isTodo(d.value));

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: copy.nav.home },
          { label: copy.nav.contact },
        ]}
        eyebrow={copy.contact.eyebrow}
        title={copy.contact.title}
        lead={copy.contact.lead}
      />

      <div className="container-page grid gap-12 pt-8 pb-20 sm:pt-12 lg:grid-cols-2">
        <section>
          <h2 className="text-2xl">{copy.contact.howToReach}</h2>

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
              {copy.contact.detailsPending}
            </p>
          )}
        </section>

        <section>
          <h2 className="text-2xl">{copy.contact.whatWeHelpWith}</h2>
          <ul className="mt-6 flex flex-col gap-3">
            {copy.contact.helpPoints.map((point) => (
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
