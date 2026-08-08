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
        <nav aria-label={dict.common.footerNav} className="mb-6">
          <NavLinks locale={locale} variant="footer" />
        </nav>

        {/* Legal links sit apart from the main navigation: the main nav is for
            what a visitor came to do, but a regulator and a search engine both
            expect these reachable from every page. */}
        <ul className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-1">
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
