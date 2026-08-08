"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  localeShort,
  localeNames,
  localePath,
  pathWithoutLocale,
  type Locale,
} from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";

/**
 * One-tap language switch.
 *
 * It sends the visitor to the SAME page in the other language, not back to the
 * homepage — someone reading the products page wants the products page in
 * German, not to start again.
 *
 * It is a real link, so it works without JavaScript, can be opened in a new
 * tab, and search engines can follow it to the translated page.
 */
export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const other: Locale = locale === "de" ? "en" : "de";
  const dict = getDictionary(locale);
  const target = localePath(other, pathWithoutLocale(pathname));

  return (
    <Link
      href={target}
      hrefLang={other}
      aria-label={dict.common.switchLanguage}
      title={localeNames[other]}
      className="link-quiet inline-flex items-center justify-center rounded-[var(--radius)] border px-3 text-sm font-semibold"
      style={{
        minHeight: "2.75rem",
        minWidth: "2.75rem",
        borderColor: "var(--border)",
        backgroundColor: "var(--surface-raised)",
      }}
    >
      {localeShort[other]}
    </Link>
  );
}
