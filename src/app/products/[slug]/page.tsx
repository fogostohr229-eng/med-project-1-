import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, type Crumb } from "../../_components/Breadcrumbs";
import { ProductMedia } from "../../_components/ProductMedia";
import { ProductCard } from "../../_components/ProductCard";
import { CategoryIcon } from "../../_components/CategoryIcon";
import { CartButton } from "../../_components/CartButton";
import { StockBadge } from "../../_components/StockBadge";
import { NotifyForm } from "../../_components/NotifyForm";
import { JsonLd } from "../../_components/JsonLd";
import { catalogue, productBySlug, relatedProducts } from "../../_data/catalogue";
import { copy, fill } from "@/dictionaries";
import { formatPrice } from "@/lib/format";
import { stockLabel } from "@/lib/stock";
import { isNotifyConfigured } from "@/lib/notify";
import {
  breadcrumbSchema,
  faqSchema,
  productSchema,
} from "@/lib/structured-data";

type Params = { slug: string };

/**
 * Every product is built at compile time. This is the whole point of giving each
 * product its own page: a catalogue of 78 becomes 78 static, indexable URLs
 * instead of one page that Google sees as a single result.
 */
export function generateStaticParams() {
  return catalogue().map((product) => ({ slug: product.slug }));
}

/** The crumbs, built once and used for both the markup and the structured data. */
function buildCrumbs(productName: string): Crumb[] {
  return [
    { href: "/", label: copy.nav.home },
    { href: "/products", label: copy.nav.products },
    { label: productName },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);

  if (!product) return {};

  return {
    title: product.name,
    // A written description wins when there is one — it is the sentence under
    // the blue link and the thing that earns the click. Products with no copy
    // written yet fall back to a line built from their own facts, which is
    // still specific to the product and never a truncation of the body.
    description:
      product.content?.metaDescription ??
      fill(copy.product.metaDescription, {
        name: product.name,
        company: product.company,
        strength: product.strength,
        packSize: product.packSize ?? "",
      }),
    alternates: { canonical: `/products/${slug}` },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;

  const product = productBySlug(slug);
  // A slug that is not in the catalogue is a 404, not an empty product page.
  if (!product) notFound();

  const crumbs = buildCrumbs(product.name);
  const related = relatedProducts(product);
  const content = product.content;

  const specs = [
    { label: copy.product.labels.company, value: product.company },
    { label: copy.product.labels.strength, value: product.strength },
    { label: copy.product.labels.packSize, value: product.packSize },
    { label: copy.product.labels.sku, value: product.sku },
    {
      label: copy.product.labels.availability,
      value: product.stock ? stockLabel(product.stock) : "",
    },
    {
      label: copy.product.labels.category,
      value: product.category ? copy.categories[product.category] : "",
    },
    {
      label: copy.product.labels.prescription,
      value: product.prescriptionRequired
        ? copy.product.prescriptionYes
        : copy.product.prescriptionNo,
    },
  ].filter((row) => row.value);

  return (
    <>
      <JsonLd data={productSchema(product)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {/* Only when this product actually shows questions on the page. FAQ
          structured data for questions a visitor cannot see is exactly what
          earns a manual penalty. */}
      {content?.faq?.length ? <JsonLd data={faqSchema(content.faq)} /> : null}

      <div className="hero-wash">
        <div className="container-page pt-6 pb-10 sm:pb-20">
          <Breadcrumbs crumbs={crumbs} label={copy.product.breadcrumb} />

          {/*
            Picture and facts side by side on a wide screen, stacked on a phone
            with the picture first — on a phone the image is what orients you.
          */}
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <ProductMedia product={product} lead />
            </div>

            <div className="flex flex-col">
              {product.category ? (
                <Link
                  href={`/products#${product.category}`}
                  className="pill pill-accent self-start"
                >
                  <CategoryIcon category={product.category} size={18} />
                  {copy.categories[product.category]}
                </Link>
              ) : null}

              <h1 className="mt-5 text-3xl sm:text-4xl">{product.name}</h1>

              <p className="mt-2" style={{ color: "var(--text-subtle)" }}>
                {product.company}
              </p>

              {/* Price and availability together, above the buttons. It is
                  also in the specification table below, but a shopper decides
                  at the button — not four screens further down. */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                {product.priceMinor !== undefined ? (
                  <p className="text-3xl font-semibold tracking-tight">
                    {formatPrice(product.priceMinor)}
                  </p>
                ) : null}

                {product.stock ? <StockBadge stock={product.stock} /> : null}
              </div>

              {/*
                Sold out replaces the buy buttons rather than sitting beside
                them. A cart button on a product that cannot be supplied wastes
                the one moment the customer is still interested — and this site
                treats a cart as a request to order, so adding an item nobody
                can send is a request that has to be turned down later.
              */}
              {product.stock === "out" ? (
                <section
                  id="notify"
                  className="mt-7 scroll-mt-28 flex flex-col gap-4"
                >
                  <div>
                    <h2 className="text-lg">{copy.product.notify.heading}</h2>
                    <p
                      className="mt-1 text-sm"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {copy.product.notify.body}
                    </p>
                  </div>

                  <NotifyForm
                    slug={product.slug}
                    productName={product.name}
                    configured={isNotifyConfigured()}
                  />

                  <Link href="/contact" className="link text-sm font-medium">
                    {copy.product.askAbout}
                  </Link>
                </section>
              ) : (
                <div className="mt-7 flex flex-col gap-3">
                  <CartButton slug={product.slug} />
                  <Link href="/contact" className="link text-sm font-medium">
                    {copy.product.askAbout}
                  </Link>
                </div>
              )}

              {product.prescriptionRequired ? (
                <p className="notice mt-6">
                  {copy.product.prescriptionNotice}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="container-page flex flex-col gap-14 pt-10 pb-20 sm:pt-14">
        {/*
          The written overview when this product has one, otherwise the
          manufacturer's one-line usage text. A thin product page is the single
          most common reason a catalogue does not rank, so copy is added product
          by product in `_data/product-content.ts` — best-selling first — rather
          than all-or-nothing.
        */}
        {content?.overview?.length || product.usage ? (
          <section>
            <h2 className="text-2xl">{copy.product.aboutHeading}</h2>

            <div className="prose-measure mt-4 flex flex-col gap-4">
              {(content?.overview ?? [product.usage as string]).map(
                (paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-lg"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {paragraph}
                  </p>
                ),
              )}
            </div>

            <p className="mt-4 text-sm" style={{ color: "var(--text-subtle)" }}>
              {copy.product.sourceNotice}
            </p>
          </section>
        ) : null}

        {content?.useCases?.length ? (
          <section>
            <h2 className="text-2xl">{copy.product.useCasesHeading}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {content.useCases.map((useCase) => (
                <li key={useCase} className="pill">
                  {useCase}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {content?.howToUse ? (
          <section>
            <h2 className="text-2xl">{copy.product.howToUseHeading}</h2>
            <p
              className="prose-measure mt-4"
              style={{ color: "var(--text-muted)" }}
            >
              {content.howToUse}
            </p>
            <p className="mt-4 text-sm" style={{ color: "var(--text-subtle)" }}>
              {copy.product.sourceNotice}
            </p>
          </section>
        ) : null}

        <section>
          <h2 className="text-2xl">{copy.product.detailsHeading}</h2>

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

        {/* Same <details> pattern as the FAQ page: no JavaScript, keyboard
            operable for free, and every answer is in the HTML whether the
            question is open or shut, so a search engine reads all of it. */}
        {content?.faq?.length ? (
          <section>
            <h2 className="text-2xl">{copy.product.faqHeading}</h2>
            <div className="prose-measure mt-6 flex flex-col gap-3">
              {content.faq.map((item) => (
                <details
                  key={item.question}
                  name="product-faq"
                  className="card"
                  style={{ padding: 0 }}
                >
                  <summary
                    className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-semibold"
                    style={{ minHeight: "3.25rem" }}
                  >
                    {item.question}
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      focusable="false"
                      style={{ color: "var(--accent)" }}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>

                  <p
                    className="px-5 pb-5 text-[0.9375rem]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        {related.length > 0 ? (
          <section>
            <h2 className="text-2xl">{copy.product.relatedHeading}</h2>
            <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <ProductCard product={item} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  );
}
