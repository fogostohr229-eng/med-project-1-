/**
 * The one page-header block. Every page's title area uses this, so headings,
 * spacing and measure stay identical across the site.
 *
 * It carries the same tinted wash as the homepage hero, so the top of every
 * page is recognisably part of the same site rather than a bare white slab.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <header className="hero-wash">
      <div className="container-page pt-14 pb-8 sm:pt-20 sm:pb-12">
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
    </header>
  );
}
