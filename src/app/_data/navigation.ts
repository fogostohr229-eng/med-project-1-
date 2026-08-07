/**
 * The site's navigation, in one place.
 *
 * The header and the footer both read from this array, so a link can never
 * exist in one and be missing from the other. Every entry must point at a page
 * that actually exists — no placeholder destinations.
 */
export type NavItem = {
  href: string;
  label: string;
};

export const navigation: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
