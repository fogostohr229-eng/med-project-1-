import Link from "next/link";
import { currentYear, isTodo, siteFacts } from "@/lib/site-facts";
import { NavLinks } from "./NavLinks";
import { legalNavigation } from "../_data/navigation";
import { getDictionary } from "@/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * The one footer for the whole site. Contact details only appear once they are
 * confirmed — an unconfirmed value is left out rather than shown as a gap.
 */
export function SiteFooter({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const legal = isTodo(siteFacts.legalName)
    ? siteFacts.name
    : siteFacts.legalName;
  const email = siteFacts.contact.email;

  return (
    <footer
      className="mt-auto border-t"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
    >
      <div className="container-page py-10">
        {/*
          Page links and legal links share ONE row and wrap together, so the
          footer reads as a single line of links rather than two stacked rows
          with a gap between them.

          They stay two separate lists underneath: the main nav is what a
          visitor came to do, while a regulator and a search engine expect the
          legal pages reachable from every page. The separator carries
          aria-hidden so that distinction is not announced as a stray character.
        */}
        <nav
          aria-label={dict.common.footerNav}
          className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-0"
        >
          <NavLinks locale={locale} variant="footer" />

          <span
            aria-hidden="true"
            className="hidden h-4 w-px sm:block"
            style={{ backgroundColor: "var(--border-strong)" }}
          />

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-0">
            {legalNavigation(dict).map((item) => (
              <li key={item.href}>
                <Link
                  href={localePath(locale, item.href)}
                  className="link-quiet inline-flex items-center text-sm"
                  style={{ minHeight: "2.75rem" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            © {currentYear()} {legal}. {dict.common.allRightsReserved}
          </p>

          {!isTodo(email) ? (
            <p className="text-sm">
              <a className="link" href={`mailto:${email}`}>
                {email}
              </a>
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
