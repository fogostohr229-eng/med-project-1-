import { copy } from "@/dictionaries";

/**
 * The site's navigation, in one place.
 *
 * The header, the footer and the mobile menu all read from this, so a link can
 * never exist in one and be missing from another. Labels come from the copy
 * file rather than being typed into each component, so renaming a menu item is
 * a one-line change that cannot leave the three menus disagreeing.
 */
export type NavItem = {
  href: string;
  label: string;
};

export function navigation(): NavItem[] {
  return [
    { href: "/", label: copy.nav.home },
    { href: "/products", label: copy.nav.products },
    { href: "/about", label: copy.nav.about },
    { href: "/blog", label: copy.nav.blog },
    { href: "/faq", label: copy.nav.faq },
    { href: "/contact", label: copy.nav.contact },
  ];
}

/**
 * Legal pages. These live in the footer only — never in the main navigation,
 * which is for what a visitor came to do. They are still ordinary internal
 * links, so search engines and regulators can find them from any page.
 */
export function legalNavigation(): NavItem[] {
  return [
    { href: "/imprint", label: copy.nav.imprint },
    { href: "/privacy", label: copy.nav.privacy },
    { href: "/terms", label: copy.nav.terms },
  ];
}
