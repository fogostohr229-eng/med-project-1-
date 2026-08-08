import type { Locale } from "@/lib/i18n";
import { en, type Dictionary } from "./en";
import { de } from "./de";

const dictionaries: Record<Locale, Dictionary> = { de, en };

/** The copy for one locale. Synchronous — both files are small and static. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Fills {placeholders} in a dictionary string. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key]) : match,
  );
}

export type { Dictionary };
