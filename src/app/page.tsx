import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "./_components/ProductCard";
import { ReviewCarousel } from "./_components/ReviewCarousel";
import { HeroArt } from "./_components/HeroArt";
import { CategoryIcon } from "./_components/CategoryIcon";
import { OfferCarousel } from "./_components/OfferCarousel";
import { PaymentMethods } from "./_components/PaymentMethods";
import {
  catalogueCategories,
  categorySlug,
  productsInCategory,
} from "./_data/catalogue";
import { copy } from "@/dictionaries";

export const metadata: Metadata = {
  description: copy.home.metaDescription,
  alternates: { canonical: "/" },
};

export default function Home() {
  const categories = catalogueCategories();

  /*
   * The row under "One from each range": the first product of each of the
   * first six sections.
   *
   * It was `catalogue().slice(0, 6)`, which is the first six rows of the file
   * — and because the catalogue is grouped by section, all six were variants
   * of the same medicine. Six near-identical cards is a poor advertisement for
   * a catalogue of eleven sections, and it made the old heading worse: they
   * were not "popular", they were merely first.
   *
   * Taking one per section shows the breadth on the homepage and matches the
   * heading exactly, which is the point of §14b — the words over a row say how
   * the row was chosen.
   */
  const featured = categories
    .slice(0, 6)
    .flatMap((category) => productsInCategory(category).slice(0, 1));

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
            <span className="eyebrow">{copy.home.eyebrow}</span>

            <h1 className="prose-measure mt-4">{copy.home.heroTitle}</h1>

            <div className="rule mt-6" />

            <p
              className="prose-measure mt-6 text-lg"
              style={{ color: "var(--text-muted)" }}
            >
              {copy.home.heroLead}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href={"/products"}
                className="btn btn-primary"
              >
                {copy.home.browseProducts}
              </Link>
              <Link
                href={"/contact"}
                className="btn btn-secondary"
              >
                {copy.home.askQuestion}
              </Link>
            </div>

            <ul className="mt-10 flex flex-wrap gap-2">
              {copy.home.assurances.map((point) => (
                <li key={point} className="pill">
                  {point}
                </li>
              ))}
            </ul>

            {/* The live offers, under the hero copy rather than above the
                headline: the page still has to say what this business is
                before it says what is on promotion. */}
            <div className="mt-8">
              <OfferCarousel />
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <HeroArt />
          </div>
        </div>
      </section>

      {categories.length > 0 ? (
        <section className="section-band reveal">
          <div className="container-page section-y">
            <h2 className="text-2xl">{copy.home.shopByCategory}</h2>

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
                    href={`${"/products"}#${categorySlug(key)}`}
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
                      {copy.categories[key]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {featured.length > 0 ? (
        <section className="container-page section-y reveal">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-2xl">{copy.home.oneFromEachRange}</h2>
            <Link
              href={"/products"}
              className="link text-sm font-medium"
            >
              {copy.home.seeAllProducts}
            </Link>
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="container-page section-y reveal">
        <PaymentMethods />
      </section>

      <ReviewCarousel />
    </>
  );
}
