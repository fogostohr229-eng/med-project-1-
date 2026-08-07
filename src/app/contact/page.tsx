import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { isTodo, siteFacts } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions about an order or a product? Here is how to reach us.",
  alternates: { canonical: "/contact" },
};

const details: { label: string; value: string; href?: (v: string) => string }[] =
  [
    {
      label: "Email",
      value: siteFacts.contact.email,
      href: (v) => `mailto:${v}`,
    },
    {
      label: "Phone",
      value: siteFacts.contact.phone,
      href: (v) => `tel:${v.replace(/[^\d+]/g, "")}`,
    },
    { label: "Address", value: siteFacts.contact.address },
  ];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        lead="Tell us about your company and what you are trying to grow."
      />

      <div className="container-page grid gap-12 pb-20 lg:grid-cols-2">
        <section>
          <h2 className="text-2xl">Contact details</h2>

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
                  {isTodo(item.value) ? (
                    <span
                      className="inline-block rounded-[var(--radius-sm)] border border-dashed px-2 py-1 text-sm"
                      style={{
                        borderColor: "var(--border-strong)",
                        color: "var(--text-subtle)",
                      }}
                    >
                      Not supplied yet
                    </span>
                  ) : item.href ? (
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
        </section>

        <section>
          <h2 className="text-2xl">Enquiry form</h2>

          {/*
            There is deliberately no form here yet.

            A form needs somewhere real to send to. Rendering the fields and a
            Send button before that exists would give visitors a control that
            looks like it works and silently loses their message — which is
            worse than having no form at all.
          */}
          <p className="notice mt-6">
            <strong style={{ color: "var(--text)" }}>Not built yet.</strong> A
            form needs a real destination before it can go on the page —
            otherwise it looks like it works and quietly drops every enquiry.
            Once you confirm where messages should land (an inbox, or a service
            like Formspree or Resend), this becomes a working form with
            validation, error messages and a confirmation screen.
          </p>
        </section>
      </div>
    </>
  );
}
