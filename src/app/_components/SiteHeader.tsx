import Link from "next/link";
import { siteFacts } from "@/lib/site-facts";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";
import { CartIndicator } from "./CartIndicator";
import { CheckoutLink } from "./CheckoutLink";
import { MobileNav } from "./MobileNav";
import { copy } from "@/dictionaries";

/**
 * The one header for the whole site.
 *
 * One row at every width. Below `md` the links move into the menu panel rather
 * than onto a second, sideways-scrolling row — a row that scrolls sideways hides
 * whichever link is last, and last here is Contact.
 *
 * The switch is at `md` (768px). It used to be at `lg`, because six German nav
 * items plus a language switch would not fit a tablet and "Kontakt" ended up
 * under the theme button. With the site on one language both of those are gone,
 * and the six links now fit 768px with room to spare — screenshotted at exactly
 * 768, not guessed. Re-measure whenever a nav item is added; see SOP.md §1.
 *
 * `relative` matters — the mobile panel anchors to it.
 */
export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "color-mix(in srgb, var(--bg) 88%, transparent)",
      }}
    >
      <div className="relative">
        <div className="container-page flex h-16 items-center justify-between gap-3">
          <Link
            href="/"
            className="link-quiet shrink-0 text-[1.0625rem] font-semibold tracking-tight"
            style={{ color: "var(--text)" }}
          >
            {siteFacts.name}
          </Link>

          <nav
            aria-label={copy.common.mainNav}
            className="hidden min-w-0 md:block"
          >
            <NavLinks variant="header" />
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <CartIndicator />
            <CheckoutLink />
            <ThemeToggle />
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
