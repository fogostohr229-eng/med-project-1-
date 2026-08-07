import { currentYear, isTodo, siteFacts } from "@/lib/site-facts";
import { NavLinks } from "./NavLinks";

/**
 * The one footer for the whole site.
 *
 * Contact details only appear once they are confirmed — an unconfirmed value
 * is left out entirely rather than shown as a gap.
 */
export function SiteFooter() {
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
        <nav aria-label="Footer" className="mb-6">
          <NavLinks variant="footer" />
        </nav>

        <div
          className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            © {currentYear()} {legal}. All rights reserved.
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
