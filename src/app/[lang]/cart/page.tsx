import type { Metadata } from "next";
import { PageHeader } from "../../_components/PageHeader";
import { CartList } from "../../_components/CartList";
import { catalogue } from "../../_data/catalogue";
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
    title: dict.cart.title,
    description: dict.cart.metaDescription,
    alternates: {
      canonical: `/${locale}/cart`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/cart`])),
        "x-default": `/${defaultLocale}/cart`,
      },
    },
    // A page whose content is whatever this one visitor happened to add has
    // nothing to offer a search engine, and would be indexed empty.
    robots: { index: false, follow: true },
  };
}

export default async function CartPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  // Resolved here, on the server, so the client component never has to know the
  // TODO convention — it just receives a value or nothing.
  const email = isTodo(siteFacts.contact.email)
    ? undefined
    : siteFacts.contact.email;
  const whatsapp = isTodo(siteFacts.contact.whatsapp)
    ? undefined
    : siteFacts.contact.whatsapp;

  return (
    <>
      <PageHeader
        eyebrow={dict.cart.eyebrow}
        title={dict.cart.title}
        lead={dict.cart.lead}
      />

      <div className="container-page pt-8 pb-20 sm:pt-12">
        <CartList
          catalogue={catalogue()}
          locale={locale}
          email={email}
          whatsapp={whatsapp}
        />
      </div>
    </>
  );
}
