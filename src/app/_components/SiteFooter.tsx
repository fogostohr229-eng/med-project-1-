import { currentYear, isTodo, siteFacts } from "@/lib/site-facts";
import { Fact } from "./Placeholder";
import { NavLinks } from "./NavLinks";

/**
 * The one footer for the whole site.
 *
 * Contact details render as marked placeholders until swiss confirms them — a
 * wrong email or licence number in a pharmacy footer is worse than a visible
 * gap.
 */
export function SiteFooter() {
  const legal = isTodo(siteFacts.legalName)
    ? siteFacts.name
    : siteFacts.legalName;

  return (
    <footer
      className="mt-auto border-t"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
    >
      <div className="container-page py-10">
        <nav aria-label="Footer" className="mb-6">
          <NavLinks variant="footer" />
        </nav>

        <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "var(--border)" }}>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            © {currentYear()}{" "}
            <Fact value={legal} fallback="Legal name to confirm" />. All rights
            reserved.
          </p>

          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            <Fact
              value={siteFacts.contact.email}
              fallback="Contact email to confirm"
            />
          </p>
        </div>
      </div>
    </footer>
  );
}
