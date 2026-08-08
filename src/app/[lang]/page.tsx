import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "../_components/ProductCard";
import { ReviewCarousel } from "../_components/ReviewCarousel";
import {
  catalogue,
  catalogueCategories,
  categorySlug,
} from "../_data/catalogue";
import { getDictionary } from "@/dictionaries";
import { defaultLocale, isLocale, localePath, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  return {
    description: dict.home.metaDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: { de: "/de", en: "/en", "x-default": `/${defaultLocale}` },
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  const featured = catalogue().slice(0, 6);
  const categories = catalogueCategories(dict);

  return (
    <>
      <section className="container-page pt-16 pb-14 sm:pt-24 sm:pb-20">
        <h1 className="prose-measure">{dict.home.heroTitle}</h1>

        <p
          className="prose-measure mt-5 text-lg"
          style={{ color: "var(--text-muted)" }}
        >
          {dict.home.heroLead}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href={localePath(locale, "/products")}
            className="btn btn-primary"
          >
            {dict.home.browseProducts}
          </Link>
          <Link
            href={localePath(locale, "/contact")}
            className="btn btn-secondary"
          >
            {dict.home.askQuestion}
          </Link>
        </div>
      </section>

      {categories.length > 0 ? (
        <section
          className="border-t"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
          }}
        >
          <div className="container-page py-14">
            <h2 className="text-2xl">{dict.home.shopByCategory}</h2>

            <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {categories.map((key) => (
                <li key={key}>
                  <Link
                    href={`${localePath(locale, "/products")}#${categorySlug(key)}`}
                    className="card card-interactive flex min-h-[5.5rem] items-center text-base font-semibold"
                  >
                    {dict.categories[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {featured.length > 0 ? (
        <section className="container-page py-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-2xl">{dict.home.popularNow}</h2>
            <Link
              href={localePath(locale, "/products")}
              className="link text-sm font-medium"
            >
              {dict.home.seeAllProducts}
            </Link>
          </div>

          <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} locale={locale} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <ReviewCarousel locale={locale} />
    </>
  );
}
