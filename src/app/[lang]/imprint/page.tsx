import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "../../_components/LegalPage";
import { isTodo, siteFacts } from "@/lib/site-facts";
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
    title: dict.legal.imprint.title,
    description: dict.legal.imprint.metaDescription,
    alternates: {
      canonical: `/${locale}/imprint`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/imprint`])),
        "x-default": `/${defaultLocale}/imprint`,
      },
    },
  };
}

/**
 * The imprint — an Impressum in German law, and legally required for a
 * commercial site aimed at Germany. Its absence is one of the first things a
 * German company looks for.
 *
 * Every field is gated on site-facts. An unconfirmed value is left out and the
 * warning at the top stays, rather than the page being padded until it looks
 * finished. That is the whole point: an imprint that appears complete but
 * carries invented registration details is worse than one that says plainly it
 * is not ready.
 */
export default async function ImprintPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);
  const im = dict.legal.imprint;

  const keep = (label: string, value: string) =>
    isTodo(value) ? [] : [{ label, value }];

  const operatorRows = [
    ...keep(im.operatorHeading, siteFacts.legalName),
    ...keep(dict.contact.labels.address, siteFacts.contact.address),
  ];

  const contactRows = [
    ...keep(dict.contact.labels.email, siteFacts.contact.email),
    ...keep(dict.contact.labels.phone, siteFacts.contact.phone),
  ];

  const registrationRows = [
    ...keep(
      dict.about.registrationLabels.companyRegistrationNumber,
      siteFacts.business.companyRegistrationNumber,
    ),
    ...keep(
      dict.about.registrationLabels.gstNumber,
      siteFacts.business.gstNumber,
    ),
  ];

  /*
   * An imprint is complete or it is not — there is no useful middle. The
   * warning therefore stays until the legally required minimum is ALL present:
   * who operates the site, a postal address, and a way to reach them. Hiding it
   * as soon as one field was filled in would be the exact failure this page is
   * built to avoid.
   */
  const complete =
    !isTodo(siteFacts.legalName) &&
    !isTodo(siteFacts.contact.address) &&
    !isTodo(siteFacts.contact.email);

  const sections: LegalSection[] = [];

  if (operatorRows.length > 0) {
    sections.push({ heading: im.operatorHeading, rows: operatorRows });
  }
  if (contactRows.length > 0) {
    sections.push({ heading: im.contactHeading, rows: contactRows });
  }
  if (registrationRows.length > 0) {
    sections.push({ heading: im.registrationHeading, rows: registrationRows });
  }
  if (!complete) {
    sections.push({ heading: im.responsibleHeading, body: im.pendingBody });
  }

  return (
    <LegalPage
      eyebrow={im.eyebrow}
      title={im.title}
      lead={im.lead}
      incomplete={complete ? undefined : dict.legal.incomplete}
      sections={sections}
    />
  );
}
