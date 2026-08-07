"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "../_data/navigation";

/**
 * The navigation links, shared by the header and the footer.
 *
 * This is the only client component on the site — it needs the current path to
 * mark the active page. The active state is shown with weight and an underline
 * as well as colour, so it does not rely on colour alone, and carries
 * aria-current="page" for screen readers.
 */
export function NavLinks({ variant }: { variant: "header" | "footer" }) {
  const pathname = usePathname();

  return (
    <ul
      className={
        variant === "header"
          ? "flex items-center gap-1 sm:gap-2"
          : "flex flex-wrap items-center gap-x-5 gap-y-1"
      }
    >
      {navigation.map((item) => {
        const isActive =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className="link-quiet inline-flex items-center rounded-[var(--radius)] px-2.5 text-[0.9375rem] whitespace-nowrap"
              style={{
                minHeight: "2.75rem",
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
