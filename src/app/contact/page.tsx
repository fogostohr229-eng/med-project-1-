import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { ContactForm } from "../_components/ContactForm";
import { isContactConfigured } from "@/lib/contact";
import { isTodo, siteFacts } from "@/lib/site-facts";
import { copy } from "@/dictionaries";

export const metadata: Metadata = {
  title: copy.contact.title,
  description: copy.contact.metaDescription,
  alternates: { canonical: "/contact" },
};

/**
 * Rendered per request rather than prerendered.
 *
 * The form asks the server whether a destination is configured, and that
 * answer is the difference between a working form and a box that quietly
 * swallows a customer's question. Baked in at build time it would go stale the
 * moment `CONTACT_WEBHOOK_URL` is set in the hosting dashboard, and it would go
 * stale in the dangerous direction: the page would keep saying the form works
 * long after the webhook was removed.
 *
 * The cost is one page that is not static HTML. There is no data to fetch and
 * nothing to compute, so that is a rounding error against being wrong about
 * whether a message will arrive.
 */
export const dynamic = "force-dynamic";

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

      {/*
        The form leads and the details sit beside it.

        On a phone the two columns become one and the form is first, which is
        the right order: someone who wants to ring us can see the number in one
        scroll, and someone who wants to write has the box in front of them
        without one. The old page had no form at all — it listed an address and
        left the visitor to open their own mail app.
      */}
      <div className="container-page grid gap-12 pt-8 pb-20 sm:pt-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <section>
          <h2 className="text-2xl">{copy.contact.form.heading}</h2>
          <p className="mt-3" style={{ color: "var(--text-muted)" }}>
            {copy.contact.form.lead}
          </p>

          <div className="mt-8">
            <ContactForm configured={isContactConfigured()} />
          </div>
        </section>

        <div className="flex flex-col gap-10">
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
      </div>
    </>
  );
}
