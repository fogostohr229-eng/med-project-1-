import { PageHeader } from "./PageHeader";

export type LegalSection = {
  heading: string;
  body?: string;
  items?: string[];
  /** Definition rows, used by the imprint for confirmed company details. */
  rows?: { label: string; value: string }[];
};

/**
 * The shared shell for the imprint, privacy and terms pages.
 *
 * One component so the three cannot drift into three different-looking pages —
 * legal pages are the ones nobody looks at again after they are written, which
 * is exactly why they need to be generated rather than hand-built.
 *
 * `incomplete` puts an honest warning at the top rather than letting a
 * half-finished legal page look finished. That matters more here than anywhere
 * else on the site: an imprint that appears complete but is not is worse than
 * one that says plainly it is not ready.
 */
export function LegalPage({
  eyebrow,
  title,
  lead,
  sections,
  incomplete,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  sections: LegalSection[];
  incomplete?: string;
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} lead={lead} />

      <div className="container-page pt-8 pb-20 sm:pt-12">
        <div className="prose-measure flex flex-col gap-10">
          {incomplete ? <p className="notice">{incomplete}</p> : null}

          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl">{section.heading}</h2>

              {section.body ? (
                <p className="mt-3" style={{ color: "var(--text-muted)" }}>
                  {section.body}
                </p>
              ) : null}

              {section.items?.length ? (
                <ul className="mt-4 flex flex-col gap-2">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent)" }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.rows?.length ? (
                <dl className="mt-4 flex flex-col gap-3">
                  {section.rows.map((row) => (
                    <div key={row.label} className="flex flex-col gap-0.5">
                      <dt
                        className="text-sm font-semibold"
                        style={{ color: "var(--text)" }}
                      >
                        {row.label}
                      </dt>
                      <dd style={{ color: "var(--text-muted)" }}>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
