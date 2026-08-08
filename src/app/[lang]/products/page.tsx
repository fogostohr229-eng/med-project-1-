import type { Metadata } from "next";
import { PageHeader } from "../../_components/PageHeader";
import { EmptyState } from "../../_components/EmptyState";
import { ProductCard } from "../../_components/ProductCard";
import { CategoryIcon } from "../../_components/CategoryIcon";
import { JsonLd } from "../../_components/JsonLd";
import { productListSchema } from "@/lib/structured-data";
import {
  catalogue,
  catalogueCategories,
  categorySlug,
  productsInCategory,
} from "../../_data/catalogue";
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
          <>
            {/* Jump links — real anchors to sections further down the page */}
            <nav
              aria-label={dict.products.categoriesNav}
              className="scroll-x -mx-1 pb-2"
            >
              <ul className="flex gap-2">
                {categories.map((key) => (
                  <li key={key}>
                    <a href={`#${categorySlug(key)}`} className="pill">
                      <CategoryIcon category={key} size={18} />
                      {dict.categories[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-14 flex flex-col gap-16">
              {categories.map((key) => {
                const inCategory = productsInCategory(key);

                return (
                  <section
                    key={key}
                    id={categorySlug(key)}
                    className="scroll-mt-28"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className="icon-badge shrink-0">
                          <CategoryIcon category={key} />
                        </span>
                        <h2 className="min-w-0 hyphens-auto break-words text-2xl">
                          {dict.categories[key]}
                        </h2>
                      </div>
                      <p
                        className="shrink-0 text-sm"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        {inCategory.length}{" "}
                        {inCategory.length === 1
                          ? dict.common.product
                          : dict.common.products}
                      </p>
                    </div>

                    <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {inCategory.map((product) => (
                        <li key={product.slug}>
                          <ProductCard product={product} locale={locale} />
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </>
        )}
      </div>
    </>
  );
}
