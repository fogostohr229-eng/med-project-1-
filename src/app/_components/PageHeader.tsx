import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import { copy } from "@/dictionaries";

/**
 * The one page-header block. Every page's title area uses this, so headings,
 * spacing and measure stay identical across the site.
 *
 * It carries the same tinted wash as the homepage hero, so the top of every
 * page is recognisably part of the same site rather than a bare white slab.
 *
 * Pass `crumbs` and the trail is rendered AND its BreadcrumbList structured
 * data is emitted, both from that one array. Keeping them together is the whole
 * point: a visible trail that disagrees with the data a search engine reads is
 * the kind of mismatch that costs the rich result rather than earning it.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs?: Crumb[];
}) {
  return (
    <header className="hero-wash">
      <div className="container-page pt-6 pb-6 sm:pb-12">
        {crumbs?.length ? (
          <>
            <JsonLd data={breadcrumbSchema(crumbs)} />
            <div className="mb-6">
              <Breadcrumbs crumbs={crumbs} label={copy.common.breadcrumb} />
            </div>
          </>
        ) : null}

        <div className={crumbs?.length ? "" : "pt-6 sm:pt-14"}>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}

          <h1 className="prose-measure mt-4">{title}</h1>

          <div className="rule mt-6" />

          {lead ? (
            <p
              className="prose-measure mt-6 text-lg"
              style={{ color: "var(--text-muted)" }}
            >
              {lead}
            </p>
          ) : null}
        </div>
      </div>
    </header>
  );
}
