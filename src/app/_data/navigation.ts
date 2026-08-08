import type { Dictionary } from "@/dictionaries";

/**
 * The site's navigation, in one place.
 *
 * The header, the footer and the mobile menu all read from this, so a link can
 * never exist in one and be missing from another. Labels come from the
 * dictionary, so a new language cannot ship with an untranslated menu.
 */
export type NavItem = {
  /** Path without the locale prefix — the components add it. */
  href: string;
  label: string;
};

export function navigation(dict: Dictionary): NavItem[] {
  return [
    { href: "/", label: dict.nav.home },
    { href: "/products", label: dict.nav.products },
    { href: "/about", label: dict.nav.about },
    { href: "/blog", label: dict.nav.blog },
    { href: "/faq", label: dict.nav.faq },
    { href: "/contact", label: dict.nav.contact },
  ];
}

/**
 * Legal pages. These live in the footer only — never in the main navigation,
 * which is for what a visitor came to do. They are still ordinary internal
 * links, so search engines and regulators can find them from any page.
 */
export function legalNavigation(dict: Dictionary): NavItem[] {
  return [
    { href: "/imprint", label: dict.nav.imprint },
    { href: "/privacy", label: dict.nav.privacy },
    { href: "/terms", label: dict.nav.terms },
  ];
}
