/**
 * The one page-header block. Every page's title area uses this, so headings,
 * spacing and measure stay identical across the site.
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
    <header className="container-page pt-14 pb-10 sm:pt-20 sm:pb-12">
      {eyebrow ? (
        <p
          className="mb-3 text-sm font-medium tracking-wide uppercase"
          style={{ color: "var(--accent)" }}
        >
          {eyebrow}
        </p>
      ) : null}

      <h1 className="prose-measure">{title}</h1>

      {lead ? (
        <p
          className="prose-measure mt-5 text-lg"
          style={{ color: "var(--text-muted)" }}
        >
          {lead}
        </p>
      ) : null}
    </header>
  );
}
