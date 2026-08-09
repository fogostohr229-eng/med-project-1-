import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "../_components/PageHeader";
import { JsonLd } from "../_components/JsonLd";
import { faqs } from "../_data/faq";
import { copy } from "@/dictionaries";
import { faqSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: copy.faq.title,
  description: copy.faq.metaDescription,
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const items = faqs.map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
  }));

  return (
    <>
      <JsonLd data={faqSchema(items)} />

      <PageHeader
        crumbs={[
          { href: "/", label: copy.nav.home },
          { label: copy.nav.faq },
        ]}
        eyebrow={copy.faq.eyebrow}
        title={copy.faq.title}
        lead={copy.faq.lead}
      />

      <div className="container-page pt-8 pb-20 sm:pt-12">
        {/*
          Real <details> elements. They open and close with no JavaScript at
          all, they are keyboard operable for free, and a browser's find-in-page
          can look inside a closed one — none of which is true of a hand-built
          accordion. Every answer is also in the HTML whether open or shut, so a
          search engine reads all of it.
        */}
        <div className="prose-measure flex flex-col gap-3">
          {items.map((item) => (
            <details
              key={item.id}
              id={item.id}
              name="faq"
              className="card"
              style={{ padding: 0 }}
            >
              <summary
                className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-semibold"
                style={{ minHeight: "3.25rem" }}
              >
                {item.question}
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                  focusable="false"
                  style={{ color: "var(--accent)" }}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>

              <p
                className="px-5 pb-5 text-[0.9375rem]"
                style={{ color: "var(--text-muted)" }}
              >
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="prose-measure mt-12">
          <h2 className="text-2xl">{copy.faq.stillStuck}</h2>
          <p className="mt-3" style={{ color: "var(--text-muted)" }}>
            {copy.faq.stillStuckBody}
          </p>
          <Link href="/contact" className="btn btn-primary mt-6">
            {copy.faq.contactUs}
          </Link>
        </div>
      </div>
    </>
  );
}
