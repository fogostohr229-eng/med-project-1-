import { currentYear, isTodo, siteFacts } from "@/lib/site-facts";
import { Fact } from "./Placeholder";

/**
 * The one footer for the whole site.
 *
 * Contact details render as marked placeholders until swiss confirms them —
 * a wrong email in a footer is worse than a visible gap.
 */
export function SiteFooter() {
  const legal = isTodo(siteFacts.legalName) ? siteFacts.name : siteFacts.legalName;

  return (
    <footer
      className="mt-auto border-t"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
    >
      <div className="container-page flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          © {currentYear()}{" "}
          <Fact value={legal} fallback="Legal name to confirm" />. All rights
          reserved.
        </p>

        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          <Fact value={siteFacts.contact.email} fallback="Contact email to confirm" />
        </p>
      </div>
    </footer>
  );
}
