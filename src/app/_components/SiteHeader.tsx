import Link from "next/link";
import { siteFacts } from "@/lib/site-facts";
import { NavLinks } from "./NavLinks";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";
import { getDictionary } from "@/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * The one header for the whole site.
 *
 * On phones the nav sits on its own row and scrolls sideways inside itself if
 * it runs out of room, so the links keep their full 44px tap height instead of
 * being shrunk to fit. The page itself never scrolls sideways.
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
      <div className="container-page flex flex-col md:h-16 md:flex-row md:items-center md:justify-between">
        <div className="flex h-14 shrink-0 items-center justify-between gap-3 md:h-auto">
          <Link
            href={localePath(locale, "/")}
            className="link-quiet text-[1.0625rem] font-semibold tracking-tight"
            style={{ color: "var(--text)" }}
          >
            {siteFacts.name}
          </Link>

          {/* On phones the switch sits beside the wordmark, where a thumb
              reaches it, rather than at the end of a scrolling nav row. */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle locale={locale} />
            <LanguageSwitch locale={locale} />
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <nav
            aria-label={dict.common.mainNav}
            className="scroll-x -mx-2 pb-1 md:mx-0 md:pb-0"
          >
            <NavLinks locale={locale} variant="header" />
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle locale={locale} />
            <LanguageSwitch locale={locale} />
          </div>
        </div>
      </div>
    </header>
  );
}
