import Link from "next/link";
import { outstandingFacts } from "@/lib/site-facts";

/**
 * Holding page.
 *
 * It says exactly what it is. Nothing here pretends to be a finished product
 * page, and no product claim, statistic or testimonial appears anywhere on it.
 * It gets replaced once swiss confirms the product, the pages and the copy.
 */
export default function Home() {
  const outstanding = outstandingFacts();

  return (
    <div className="container-page py-16 sm:py-24">
      <p
        className="mb-4 text-sm font-medium tracking-wide uppercase"
        style={{ color: "var(--accent)" }}
      >
        In build
      </p>

      <h1 className="prose-measure">This site is being built</h1>

      <p
        className="prose-measure mt-5 text-lg"
        style={{ color: "var(--text-muted)" }}
      >
        The foundation is in place — design system, shared layout, and the
        indexing controls. Real pages start once the product details are
        confirmed.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/style-preview" className="btn btn-primary">
          View the design system
        </Link>
      </div>

      <section className="mt-16">
        <h2 className="text-xl">Still needed before real pages</h2>
        <p
          className="prose-measure mt-2 text-sm"
          style={{ color: "var(--text-muted)" }}
        >
          Each item below is a value the site references but nobody has
          confirmed. They render as marked gaps rather than invented text.
        </p>

        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {outstanding.map((path) => (
            <li
              key={path}
              className="rounded-[var(--radius)] border px-3.5 py-2.5 font-mono text-sm"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
                color: "var(--text-muted)",
              }}
            >
              {path}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
