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
    title: dict.legal.terms.title,
    description: dict.legal.terms.metaDescription,
    alternates: {
      canonical: `/${locale}/terms`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/terms`])),
        "x-default": `/${defaultLocale}/terms`,
      },
    },
  };
}

/**
 * These terms describe the arrangement the site actually offers: an enquiry is
 * not an order, product information comes from manufacturers, prescription
 * items need a prescription.
 *
 * ⚠️ They are NOT a substitute for legal advice, and they deliberately make no
 * statement about delivery, payment, cancellation or returns — swiss has not set
 * those policies, and inventing them would create obligations to a customer out
 * of thin air. A lawyer must review this page before the site goes public.
 */
export default async function TermsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);
  const t = dict.legal.terms;

  return (
    <LegalPage
      eyebrow={t.eyebrow}
      title={t.title}
      lead={t.lead}
      incomplete={dict.legal.incomplete}
      sections={[
        { heading: t.enquiryHeading, body: t.enquiryBody },
        { heading: t.productHeading, body: t.productBody },
        { heading: t.prescriptionHeading, body: t.prescriptionBody },
        { heading: t.availabilityHeading, body: t.availabilityBody },
        { heading: t.liabilityHeading, body: t.liabilityBody },
      ]}
    />
  );
}
