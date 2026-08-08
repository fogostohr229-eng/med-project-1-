import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "../_components/ProductCard";
import { ReviewCarousel } from "../_components/ReviewCarousel";
import { HeroArt } from "../_components/HeroArt";
import { CategoryIcon } from "../_components/CategoryIcon";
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
      {/*
        The hero is a two-column grid on large screens and stacks on small
        ones. The artwork comes SECOND in the markup on purpose: it is
        decorative, so a screen reader and a keyboard should reach the headline
        and the buttons first, whatever the visual order.
      */}
      <section className="hero-wash">
        <div className="container-page grid items-center gap-12 pt-16 pb-16 sm:pt-24 sm:pb-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <span className="eyebrow">{dict.home.eyebrow}</span>

            <h1 className="prose-measure mt-4">{dict.home.heroTitle}</h1>

            <div className="rule mt-6" />

            <p
              className="prose-measure mt-6 text-lg"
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

            <ul className="mt-10 flex flex-wrap gap-2">
              {dict.home.assurances.map((point) => (
                <li key={point} className="pill">
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <HeroArt />
          </div>
        </div>
      </section>

      {categories.length > 0 ? (
        <section className="section-band">
          <div className="container-page section-y">
            <h2 className="text-2xl">{dict.home.shopByCategory}</h2>

            {/*
              One column on a phone, not two. Two columns at 360px leaves about
              45px for the label once the icon and padding are taken out, and a
              German category name broke across four lines inside its own tile.
              A single full-width row fits "Schmerzmittel" comfortably and is an
              easier tap target besides.
            */}
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {categories.map((key) => (
                <li key={key}>
                  <Link
                    href={`${localePath(locale, "/products")}#${categorySlug(key)}`}
                    className="card card-interactive flex h-full items-center gap-3.5 text-base font-semibold"
                  >
                    <span className="icon-badge shrink-0">
                      <CategoryIcon category={key} />
                    </span>
                    {/*
                      min-w-0 lets this shrink, and hyphens/break-words let a long
                      German compound split. Without all three, "Schmerzmittel"
                      is one unbreakable word wider than the tile and it spilled
                      straight out of the card on a phone.
                    */}
                    <span className="min-w-0 hyphens-auto break-words">
                      {dict.categories[key]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {featured.length > 0 ? (
        <section className="container-page section-y">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-2xl">{dict.home.popularNow}</h2>
            <Link
              href={localePath(locale, "/products")}
              className="link text-sm font-medium"
            >
              {dict.home.seeAllProducts}
            </Link>
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
