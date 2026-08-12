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
      className="sticky top-0 z-50 border-b"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg)",
      }}
    >
      <div className="hidden bg-[#062f3a] text-white md:block">
        <div className="container-page grid h-8 grid-cols-[1fr_auto_1fr] items-center text-[0.68rem]">
          <span aria-hidden="true" />
          <div className="flex items-center justify-center gap-10">
            <p className="flex items-center gap-2 text-white/90">
              <svg className="h-4 w-4 text-[#70d8cd]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 10h16v10H4zM12 10v10M3 7h18v3H3zM12 7c-3 0-5-1.2-5-3 0-1.1.9-2 2-2 1.8 0 3 2.2 3 5ZM12 7c3 0 5-1.2 5-3 0-1.1-.9-2-2-2-1.8 0-3 2.2-3 5Z" />
              </svg>
              <span>Limited Offers:</span>
              <strong className="font-semibold text-white">Buy 4 Boxes, Get 1 Free</strong>
            </p>
            <p className="flex items-center gap-2 text-white/90">
              <svg className="h-4 w-4 text-[#70d8cd]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" />
                <circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" />
              </svg>
              <strong className="font-semibold text-white">Free Delivery on Orders Over €500</strong>
            </p>
          </div>
          <Link href="/terms" className="justify-self-end text-white/80 hover:text-white">
            Terms apply <span className="ml-1.5" aria-hidden="true">›</span>
          </Link>
        </div>
      </div>
      <div className="relative">
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-3">
          <Link
            href="/"
            className="link-quiet flex shrink-0 items-center gap-2 text-[1.0625rem] font-semibold tracking-tight"
            style={{ color: "var(--text)" }}
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--accent)] text-xl font-medium text-[var(--accent-contrast)]">+</span>
            <span className="leading-none">{siteFacts.name}<small className="mt-1 block text-[0.55rem] font-normal tracking-normal text-[var(--text-subtle)]">Medicines &amp; health</small></span>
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
