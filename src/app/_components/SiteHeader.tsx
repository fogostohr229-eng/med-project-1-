import Link from "next/link";
import { siteFacts } from "@/lib/site-facts";
import { NavLinks } from "./NavLinks";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";
import { EnquiryIndicator } from "./EnquiryIndicator";
import { MobileNav } from "./MobileNav";
import { getDictionary } from "@/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * The one header for the whole site.
 *
 * One row at every width. On a phone the links move into the menu panel rather
 * than onto a second, sideways-scrolling row: that row fitted in English and cut
 * "Kontakt" off in German, which hid the contact page on exactly the language
 * version most of these visitors read.
 *
 * `relative` matters — the mobile panel anchors to it.
 */
export function SiteHeader({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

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
            href={localePath(locale, "/")}
            className="link-quiet shrink-0 text-[1.0625rem] font-semibold tracking-tight"
            style={{ color: "var(--text)" }}
          >
            {siteFacts.name}
          </Link>

          <nav
            aria-label={dict.common.mainNav}
            className="hidden min-w-0 md:block"
          >
            <NavLinks locale={locale} variant="header" />
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <EnquiryIndicator locale={locale} />
            <ThemeToggle locale={locale} />

            {/* Desktop only: on a phone this sits inside the menu panel. */}
            <div className="hidden md:block">
              <LanguageSwitch locale={locale} />
            </div>

            <MobileNav locale={locale} />
          </div>
        </div>
      </div>
    </header>
  );
}
