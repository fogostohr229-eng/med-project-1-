import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";

export type Crumb = {
  /** Path without the locale prefix. Omitted on the last crumb. */
  href?: string;
  label: string;
};

/**
 * The trail above a page heading.
 *
 * Real links in a real <nav>, so it works for navigation as well as for search
 * engines. The last crumb is the current page and is deliberately NOT a link —
 * a link to where you already are is noise, and `aria-current` says so.
 *
 * The matching BreadcrumbList structured data is emitted separately by the page,
 * from the same array, so the markup and the data cannot disagree.
 */
export function Breadcrumbs({
  crumbs,
  locale,
  label,
}: {
  crumbs: Crumb[];
  locale: Locale;
  label: string;
}) {
  return (
    <nav aria-label={label} className="scroll-x">
      <ol
        className="flex items-center gap-1.5 text-sm whitespace-nowrap"
        style={{ color: "var(--text-subtle)" }}
      >
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;

          return (
            <li key={`${crumb.label}-${i}`} className="flex items-center gap-1.5">
              {i > 0 ? (
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                  style={{ opacity: 0.6 }}
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              ) : null}

              {last || !crumb.href ? (
                <span aria-current={last ? "page" : undefined}>
                  {crumb.label}
                </span>
              ) : (
                <Link href={localePath(locale, crumb.href)} className="link-quiet">
                  {crumb.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
