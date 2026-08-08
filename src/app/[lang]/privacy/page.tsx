import type { Metadata } from "next";
import { LegalPage } from "../../_components/LegalPage";
import { getDictionary } from "@/dictionaries";
import { defaultLocale, isLocale, locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  return {
    title: dict.legal.privacy.title,
    description: dict.legal.privacy.metaDescription,
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/privacy`])),
        "x-default": `/${defaultLocale}/privacy`,
      },
    },
  };
}

/**
 * The privacy page describes what this site ACTUALLY does, which is unusually
 * little: no accounts, no analytics, no advertising, no cookies, self-hosted
 * fonts, and three settings in local storage that never leave the device.
 *
 * Every claim here is checkable against the code — `src/lib/enquiry.ts`,
 * `ThemeToggle`, `LanguagePrompt` and the `next/font` call in the layout. If any
 * of those changes, this page must change with it.
 */
export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);
  const p = dict.legal.privacy;

  return (
    <LegalPage
      eyebrow={p.eyebrow}
      title={p.title}
      lead={p.lead}
      sections={[
        { heading: p.summaryHeading, body: p.summaryBody },
        { heading: p.storedHeading, body: p.storedBody, items: [...p.storedItems] },
        { heading: p.thirdPartyHeading, body: p.thirdPartyBody },
        { heading: p.hostingHeading, body: p.hostingBody },
        { heading: p.rightsHeading, body: p.rightsBody },
      ]}
    />
  );
}
