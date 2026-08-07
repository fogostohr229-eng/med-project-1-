import Link from "next/link";
import { isTodo, siteFacts } from "@/lib/site-facts";

/**
 * The one header for the whole site. Never copy this per page — that is how
 * navigation drifts out of sync.
 *
 * There is deliberately no navigation yet: there are no other real pages, and
 * a nav bar full of href="#" would be a decorative control.
 */
export function SiteHeader() {
  const brand = isTodo(siteFacts.name) ? "Site in build" : siteFacts.name;

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "color-mix(in srgb, var(--bg) 88%, transparent)",
      }}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Link
          href="/"
          className="link-quiet text-[1.0625rem] font-semibold tracking-tight"
          style={{ color: "var(--text)" }}
        >
          {brand}
        </Link>
      </div>
    </header>
  );
}
