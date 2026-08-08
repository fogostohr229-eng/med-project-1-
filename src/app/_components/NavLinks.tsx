"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "../_data/navigation";
import { getDictionary } from "@/dictionaries";
import { localePath, pathWithoutLocale, type Locale } from "@/lib/i18n";

/**
 * The navigation links, shared by the header, the footer and the mobile menu.
 *
 * Needs the current path to mark the active page, which is why it runs on the
 * client. The active state is shown with weight and an underline as well as
 * colour, so it does not rely on colour alone, and carries aria-current="page"
 * for screen readers.
 *
 * Three variants, one source. The mobile menu could have had its own copy of the
 * links, but then a new page would have to be added in two places and one of
 * them would eventually be forgotten.
 */
export function NavLinks({
  locale,
  variant,
  onNavigate,
}: {
  locale: Locale;
  variant: "header" | "footer" | "mobile";
  /** Lets the mobile menu close itself when a link is followed. */
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const current = pathWithoutLocale(pathname);
  const items = navigation(getDictionary(locale));

  const listClass = {
    header: "flex items-center gap-1 sm:gap-2",
    footer: "flex flex-wrap items-center gap-x-5 gap-y-1",
    mobile: "flex flex-col",
  }[variant];

  return (
    <ul className={listClass}>
      {items.map((item) => {
        const isActive =
          item.href === "/" ? current === "/" : current.startsWith(item.href);

        return (
          <li key={item.href}>
            <Link
              href={localePath(locale, item.href)}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
              className={
                variant === "mobile"
                  ? "link-quiet flex items-center rounded-[var(--radius)] px-2 text-base"
                  : "link-quiet inline-flex items-center rounded-[var(--radius)] px-2.5 text-[0.9375rem] whitespace-nowrap"
              }
              style={{
                // Roomier rows in the mobile menu: it is a list of tap targets
                // with nothing competing for the space.
                minHeight: variant === "mobile" ? "3rem" : "2.75rem",
                color: isActive ? "var(--text)" : undefined,
                fontWeight: isActive ? 600 : 450,
                textDecoration: isActive ? "underline" : undefined,
                textUnderlineOffset: "0.35em",
                textDecorationThickness: "2px",
                textDecorationColor: isActive ? "var(--accent)" : undefined,
              }}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
