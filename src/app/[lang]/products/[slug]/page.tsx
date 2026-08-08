import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, type Crumb } from "../../../_components/Breadcrumbs";
import { ProductMedia } from "../../../_components/ProductMedia";
import { ProductCard } from "../../../_components/ProductCard";
import { CategoryIcon } from "../../../_components/CategoryIcon";
import { EnquiryButton } from "../../../_components/EnquiryButton";
import { JsonLd } from "../../../_components/JsonLd";
import { catalogue, productBySlug, relatedProducts } from "../../../_data/catalogue";
import { t } from "../../../_data/products";
import { getDictionary, fill } from "@/dictionaries";
import {
  defaultLocale,
  formatPrice,
  isLocale,
  localePath,
  locales,
  type Locale,
} from "@/lib/i18n";
import { breadcrumbSchema, productSchema } from "@/lib/structured-data";

type Params = { lang: string; slug: string };

/**
 * Every product in every language is built at compile time. This is the whole
 * point of giving each product its own page: 18 products become 36 static,
 * indexable URLs instead of two.
 */
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    catalogue().map((product) => ({ lang, slug: product.slug })),
  );
}

/** The crumbs, built once and used for both the markup and the structured data. */
function buildCrumbs(
  dict: ReturnType<typeof getDictionary>,
  productName: string,
): Crumb[] {
  return [
    { href: "/", label: dict.nav.home },
    { href: "/products", label: dict.nav.products },
    { label: productName },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);
  const product = productBySlug(slug);

  if (!product) return {};

  return {
    title: product.name,
    // Written from the product's own facts rather than truncating the body copy.
    description: fill(dict.product.metaDescription, {
      name: product.name,
      company: product.company,
      strength: t(product.strength, locale),
      packSize: t(product.packSize, locale),
    }),
    alternates: {
      canonical: `/${locale}/products/${slug}`,
      languages: {
        ...Object.fromEntries(
          locales.map((l) => [l, `/${l}/products/${slug}`]),
        ),
        "x-default": `/${defaultLocale}/products/${slug}`,
      },
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  const product = productBySlug(slug);
  // A slug that is not in the catalogue is a 404, not an empty product page.
  if (!product) notFound();

  const crumbs = buildCrumbs(dict, product.name);
  const related = relatedProducts(product);

  const specs = [
    { label: dict.product.labels.company, value: product.company },
    { label: dict.product.labels.strength, value: t(product.strength, locale) },
    { label: dict.product.labels.packSize, value: t(product.packSize, locale) },
    {
      label: dict.product.labels.category,
      value: product.category ? dict.categories[product.category] : "",
    },
    {
      label: dict.product.labels.prescription,
      value: product.prescriptionRequired
        ? dict.product.prescriptionYes
        : dict.product.prescriptionNo,
    },
  ].filter((row) => row.value);

  return (
    <>
      <JsonLd data={productSchema(product, locale)} />
      <JsonLd data={breadcrumbSchema(crumbs, locale)} />

      <div className="hero-wash">
        <div className="container-page pt-6 pb-10 sm:pb-20">
          <Breadcrumbs
            crumbs={crumbs}
            locale={locale}
            label={dict.product.breadcrumb}
          />

          {/*
            Picture and facts side by side on a wide screen, stacked on a phone
            with the picture first — on a phone the image is what orients you.
          */}
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <ProductMedia product={product} locale={locale} />
            </div>

            <div className="flex flex-col">
              {product.category ? (
                <Link
                  href={`${localePath(locale, "/products")}#${product.category}`}
                  className="pill pill-accent self-start"
                >
                  <CategoryIcon category={product.category} size={18} />
                  {dict.categories[product.category]}
                </Link>
              ) : null}

              <h1 className="mt-5 text-3xl sm:text-4xl">{product.name}</h1>

              <p className="mt-2" style={{ color: "var(--text-subtle)" }}>
                {product.company}
              </p>

              {product.priceMinor !== undefined ? (
                <p className="mt-6 text-3xl font-semibold tracking-tight">
                  {formatPrice(product.priceMinor, locale)}
                </p>
              ) : null}

              <div className="mt-7 flex flex-wrap gap-3">
                <EnquiryButton slug={product.slug} locale={locale} />
                <Link
                  href={localePath(locale, "/contact")}
                  className="btn btn-secondary"
                >
                  {dict.product.askAbout}
                </Link>
              </div>

              {product.prescriptionRequired ? (
                <p className="notice mt-6">
                  {dict.product.prescriptionNotice}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="container-page flex flex-col gap-14 pt-10 pb-20 sm:pt-14">
        {t(product.usage, locale) ? (
          <section>
            <h2 className="text-2xl">{dict.product.aboutHeading}</h2>
            <p
              className="prose-measure mt-4 text-lg"
              style={{ color: "var(--text-muted)" }}
            >
              {t(product.usage, locale)}
            </p>
            <p className="mt-4 text-sm" style={{ color: "var(--text-subtle)" }}>
              {dict.product.sourceNotice}
            </p>
          </section>
        ) : null}

        <section>
          <h2 className="text-2xl">{dict.product.detailsHeading}</h2>

          <div
            className="mt-6 overflow-hidden rounded-[var(--radius-lg)] border"
            style={{ borderColor: "var(--border)" }}
          >
            <dl className="text-sm">
              {specs.map((row, i) => (
                <div
                  key={row.label}
                  className={`flex flex-col gap-1 px-4 py-3.5 sm:flex-row sm:gap-4 ${
                    i === 0 ? "" : "border-t"
                  }`}
                  style={{ borderColor: "var(--border)" }}
                >
                  <dt
                    className="font-medium sm:w-56 sm:shrink-0"
                    style={{ color: "var(--text)" }}
                  >
                    {row.label}
                  </dt>
                  <dd style={{ color: "var(--text-muted)" }}>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {related.length > 0 ? (
          <section>
            <h2 className="text-2xl">{dict.product.relatedHeading}</h2>
            <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <ProductCard product={item} locale={locale} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  );
}
