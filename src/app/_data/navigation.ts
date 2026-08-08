import type { Dictionary } from "@/dictionaries";

/**
 * The site's navigation, in one place.
 *
 * The header and the footer both read from this, so a link can never exist in
 * one and be missing from the other. Labels come from the dictionary, so a new
 * language cannot ship with an untranslated menu.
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
    { href: "/contact", label: dict.nav.contact },
  ];
}
