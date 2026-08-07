import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { isTodo, siteFacts } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions about a product or an order? Here is how to reach our team.",
  alternates: { canonical: "/contact" },
};

const details = [
  {
    label: "Email",
    value: siteFacts.contact.email,
    href: (v: string) => `mailto:${v}`,
  },
  {
    label: "Phone",
    value: siteFacts.contact.phone,
    href: (v: string) => `tel:${v.replace(/[^\d+]/g, "")}`,
  },
  { label: "Address", value: siteFacts.contact.address },
];

export default function ContactPage() {
  const confirmed = details.filter((d) => !isTodo(d.value));

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        lead="Questions about a product, an order or working with us — we are happy to help."
      />

      <div className="container-page grid gap-12 pb-20 lg:grid-cols-2">
        <section>
          <h2 className="text-2xl">How to reach us</h2>

          {confirmed.length > 0 ? (
            <dl className="mt-6 flex flex-col gap-5">
              {confirmed.map((item) => (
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
              Contact details are being finalised.
            </p>
          )}
        </section>

        <section>
          <h2 className="text-2xl">What we can help with</h2>
          <ul className="mt-6 flex flex-col gap-3">
            {[
              "Finding a product in the catalogue",
              "Questions about a company's range",
              "Listing your products with us",
              "Anything about an existing enquiry",
            ].map((point) => (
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
