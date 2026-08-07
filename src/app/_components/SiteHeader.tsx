import Link from "next/link";
import { isTodo, siteFacts } from "@/lib/site-facts";
import { NavLinks } from "./NavLinks";

/**
 * The one header for the whole site. Never copy this per page — that is how
 * navigation drifts out of sync.
 *
 * On phones the nav sits on its own row and scrolls sideways inside itself if
 * it runs out of room, so the links keep their full 44px tap height instead of
 * being shrunk to fit. The page itself never scrolls sideways.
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
      <div className="container-page flex flex-col md:h-16 md:flex-row md:items-center md:justify-between">
        <div className="flex h-14 shrink-0 items-center md:h-auto">
          <Link
            href="/"
            className="link-quiet text-[1.0625rem] font-semibold tracking-tight"
            style={{ color: "var(--text)" }}
          >
            {brand}
          </Link>
        </div>

        <nav aria-label="Main" className="scroll-x -mx-2 pb-1 md:mx-0 md:pb-0">
          <NavLinks variant="header" />
        </nav>
      </div>
    </header>
  );
}
