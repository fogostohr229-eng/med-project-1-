import { en, type Dictionary } from "./en";

/**
 * Every visible string on the site, in one place.
 *
 * The site is single-language, so this is a plain object rather than a lookup
 * by locale. It stays a separate file on purpose: building the next country's
 * site is then a copy of this repo with this one file rewritten, instead of a
 * hunt for hard-coded English through forty page files.
 */
export const copy = en;

/** Fills {placeholders} in a copy string. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key]) : match,
  );
}

export type { Dictionary };
