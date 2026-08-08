import type { Metadata } from "next";
import { PageHeader } from "../../_components/PageHeader";
import { EmptyState } from "../../_components/EmptyState";
import { ProductBrowser } from "../../_components/ProductBrowser";
import { JsonLd } from "../../_components/JsonLd";
import { productListSchema } from "@/lib/structured-data";
import { catalogue, catalogueCategories } from "../../_data/catalogue";
import { getDictionary } from "@/dictionaries";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  return {
    title: dict.products.title,
    description: dict.products.metaDescription,
    alternates: {
      canonical: `/${locale}/products`,
      languages: {
        de: "/de/products",
        en: "/en/products",
        "x-default": `/${defaultLocale}/products`,
      },
    },
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  const all = catalogue();
  const categories = catalogueCategories(dict);

  return (
    <>
      {/* The listing as an ordered list of the products it links to, so a search
          engine can see the catalogue's shape, not just a wall of links. */}
      {all.length > 0 ? <JsonLd data={productListSchema(all, locale)} /> : null}

      <PageHeader
        eyebrow={dict.products.eyebrow}
        title={dict.products.title}
        lead={dict.products.lead}
      />

      <div className="container-page pt-8 pb-20 sm:pt-12">
        {all.length === 0 ? (
          <EmptyState
            locale={locale}
            title={dict.products.emptyTitle}
            body={dict.products.emptyBody}
          />
        ) : (
          <ProductBrowser
            products={all}
            categories={categories}
            locale={locale}
          />
        )}
      </div>
    </>
  );
}
