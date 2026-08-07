import type { Metadata } from "next";
import Link from "next/link";
import { outstandingFacts } from "@/lib/site-facts";

export const metadata: Metadata = {
  description:
    "Medicines from many companies brought together in one place, so you can find what you need without a trip to the pharmacy.",
  alternates: { canonical: "/" },
};

/**
 * Homepage.
 *
 * The only claims made here are the ones swiss stated himself: the site brings
 * many companies' medicines into one place so a customer does not have to go
 * to a pharmacy in person. Nothing else is asserted — no delivery times, no
 * product counts, no company names, no savings — because none of that is
 * confirmed.
 */
export default function Home() {
  const outstanding = outstandingFacts();

  return (
    <>
      <section className="container-page pt-16 pb-14 sm:pt-24 sm:pb-20">
        <p
          className="mb-4 text-sm font-medium tracking-wide uppercase"
          style={{ color: "var(--accent)" }}
        >
          In build
        </p>

        <h1 className="prose-measure">
          Everything you need, in one place
        </h1>

        <p
          className="prose-measure mt-5 text-lg"
          style={{ color: "var(--text-muted)" }}
        >
          We bring the ranges of the medicine companies we work with together on
          one site, so you can find what you need without going to a pharmacy in
          person.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/products" className="btn btn-primary">
            Browse products
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Ask a question
          </Link>
        </div>
      </section>

      <section
        className="border-t"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--surface)",
        }}
      >
        <div className="container-page py-14">
          <h2 className="text-xl">Still needed before this page goes public</h2>
          <p
            className="prose-measure mt-2 text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            Each item below is a value the site references but nobody has
            confirmed. They render as marked gaps rather than invented text, and
            this panel disappears once they are filled in.
          </p>

          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {outstanding.map((path) => (
              <li
                key={path}
                className="rounded-[var(--radius)] border px-3.5 py-2.5 font-mono text-sm"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-raised)",
                  color: "var(--text-muted)",
                }}
              >
                {path}
              </li>
            ))}
          </ul>

          <p className="mt-8">
            <Link href="/style-preview" className="link">
              View the design system
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
