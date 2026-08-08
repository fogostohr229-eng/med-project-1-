import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getDictionary } from "@/dictionaries";
import { defaultLocale, isLocale, locales, type Locale } from "@/lib/i18n";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const subtitle: Record<Locale, string> = {
  en: "Questions about a product or an order.",
  de: "Fragen zu Produkt oder Bestellung.",
};

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);
  return ogImage(dict.contact.title, subtitle[locale]);
}
