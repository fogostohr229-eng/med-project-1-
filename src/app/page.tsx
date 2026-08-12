import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CartButton } from "./_components/CartButton";
import { NewsletterForm } from "./_components/NewsletterForm";
import { ProductMedia } from "./_components/ProductMedia";
import {
  catalogueCategories,
  categorySlug,
  productsInCategory,
} from "./_data/catalogue";
import type { CategoryKey } from "./_data/products";
import { isNotifyConfigured } from "@/lib/notify";
import { formatPrice } from "@/lib/format";
import { copy } from "@/dictionaries";
import { FREE_DELIVERY_THRESHOLD_MINOR } from "./_data/offers";
import styles from "./home.module.css";

export const metadata: Metadata = {
  description: copy.home.metaDescription,
  alternates: { canonical: "/" },
};

const assuranceItems = [
  { icon: "quality", title: "100% Genuine", text: "Certified Quality" },
  { icon: "secure", title: "Secure Checkout", text: "Your privacy is protected" },
  { icon: "delivery", title: "Fast Delivery", text: "Worldwide shipping" },
];

const serviceItems = [
  { icon: "♙", title: "Clear catalogue", text: "Medicine and wellness ranges in one place" },
  { icon: "▣", title: "Clear packaging", text: "Pack size and strength shown up front" },
  { icon: "♧", title: "Simple ordering", text: "Add products and send one enquiry" },
  { icon: "◎", title: "Here to help", text: "Ask a question whenever you need" },
];

const featuredCategories: Array<{
  key: CategoryKey;
  image: string;
  alt: string;
}> = [
  {
    key: "pain-relief",
    image: "/demo/categories/pain-relief.webp",
    alt: "Person holding a sore shoulder",
  },
  {
    key: "nerve-pain",
    image: "/demo/categories/nerve-pain.webp",
    alt: "Artistic visualization of the nervous system",
  },
  {
    key: "muscle-and-joint",
    image: "/demo/categories/muscle-joint.webp",
    alt: "Athlete in motion with highlighted joints",
  },
  {
    key: "anxiety-and-sleep",
    image: "/demo/categories/sleep-support.webp",
    alt: "Person sleeping peacefully at night",
  },
  {
    key: "erectile-health",
    image: "/demo/categories/mens-health.webp",
    alt: "Healthy adult man in a relaxed setting",
  },
  {
    key: "antibiotics",
    image: "/demo/categories/antibiotics.webp",
    alt: "Microscopic scientific visualization of bacteria",
  },
];

function shortPack(packSize?: string) {
  if (!packSize) return undefined;
  return packSize.split("=").pop()?.trim() || packSize;
}

function AssuranceIcon({ kind }: { kind: string }) {
  if (kind === "secure") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 9V7a5 5 0 0 1 10 0v2M5 9h14v11H5z" />
        <path d="M12 13v3" />
      </svg>
    );
  }

  if (kind === "delivery") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2M9.5 8l1.5 1.5L14.5 6" />
    </svg>
  );
}

export default function Home() {
  const categories = catalogueCategories();
  const featured = categories
    .slice(0, 6)
    .flatMap((category) => productsInCategory(category).slice(0, 1));

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className={`container-page ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>{copy.home.eyebrow}</p>
            <h1>
              Trusted medicines.
              <span> Delivered to you.</span>
            </h1>
            <p className={styles.heroLead}>
              Browse medicine and wellness ranges from multiple companies,
              with clear product details, pack sizes and availability.
            </p>
            <div className={styles.heroActions}>
              <Link href="/products" className="btn btn-primary">
                Shop medicines <span aria-hidden="true">→</span>
              </Link>
              <Link href="/about" className="btn btn-secondary">
                Learn more
              </Link>
            </div>

            <div className={styles.assurances} aria-label="Shopping assurances">
              {assuranceItems.map((item) => (
                <div key={item.title} className={styles.assurance}>
                  <span><AssuranceIcon kind={item.icon} /></span>
                  <p><strong>{item.title}</strong><small>{item.text}</small></p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.heroVisual}>
            <Image
              src="/demo/hero-products.jpg"
              alt="Medicine and wellness packaging arranged on a marble surface"
              width={1396}
              height={1204}
              preload
              sizes="(min-width: 768px) 52vw, 100vw"
              className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      <section className={`container-page ${styles.serviceStrip}`} aria-label="How we help">
        {serviceItems.map((item) => (
          <div key={item.title} className={styles.serviceItem}>
            <span>{item.icon}</span>
            <p><strong>{item.title}</strong><small>{item.text}</small></p>
          </div>
        ))}
      </section>

      <section className={`container-page ${styles.offersSection}`}>
        <div className={styles.offersHead}>
          <h2>Current offers</h2>
          <Link href="/products" className="link">View all offers →</Link>
        </div>
        <div className={styles.offerGrid}>
          <article className={`${styles.offerCard} ${styles.offerMint}`}>
            <Image
              src="/demo/offer-multibuy-v2.webp"
              alt="Four boxes and a gift box arranged together"
              width={1200}
              height={525}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className={styles.offerCopy}>
              <span className={styles.offerIcon} aria-hidden="true">♙</span>
              <p className={styles.offerEyebrow}>Selected products</p>
              <h3>Buy 4 boxes,<br />get 1 free</h3>
              <p>Order any four eligible boxes and receive one additional box free.</p>
              <Link href="/products" className={styles.offerButton}>Shop offer <span aria-hidden="true">→</span></Link>
            </div>
          </article>

          <article className={`${styles.offerCard} ${styles.offerNavy}`}>
            <Image
              src="/demo/offer-delivery-v2.webp"
              alt="Delivery parcel and an unbranded delivery van"
              width={1200}
              height={525}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className={styles.offerCopy}>
              <span className={styles.offerIcon} aria-hidden="true">◇</span>
              <p className={styles.offerEyebrow}>Order delivery</p>
              <h3>Free delivery<br />over {formatPrice(FREE_DELIVERY_THRESHOLD_MINOR).replace(".00", "")}</h3>
              <p>Enjoy complimentary delivery when your order total reaches the threshold.</p>
              <Link href="/products" className={styles.offerButton}>Start shopping <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        </div>
      </section>

      <section className={`container-page ${styles.section}`}>
        <div className={styles.sectionHead}>
          <div><p className={styles.kicker}>Find your range</p><h2>{copy.home.shopByCategory}</h2></div>
          <Link href="/products" className="link">View all categories →</Link>
        </div>
        <div className={styles.categoryRailWrap}>
          <ul className={`${styles.categoryGrid} scroll-x`}>
          {featuredCategories.map(({ key: category, image, alt }) => {
            return (
              <li key={category}>
                <Link href={`/products#${categorySlug(category)}`} className={styles.categoryCard}>
                  <span className={styles.categoryImage}>
                    <Image src={image} alt={alt} width={720} height={540} sizes="(min-width: 1100px) 180px, (min-width: 768px) 26vw, 72vw" />
                  </span>
                  <span className={styles.categoryText}>
                    <strong>{copy.categories[category]}</strong>
                    <small>Explore {productsInCategory(category).length} {productsInCategory(category).length === 1 ? copy.common.product : copy.common.products}</small>
                  </span>
                </Link>
              </li>
            );
          })}
          </ul>
          <span className={styles.categoryRailHint} aria-hidden="true">›</span>
        </div>
      </section>

      <section className={`container-page ${styles.section} ${styles.productsSection}`}>
        <div className={styles.sectionHead}>
          <div><p className={styles.kicker}>From across the catalogue</p><h2>{copy.home.oneFromEachRange}</h2></div>
          <Link href="/products" className="link">{copy.home.seeAllProducts} →</Link>
        </div>
        <ul className={styles.productGrid}>
          {featured.map((product) => (
            <li key={product.slug}>
              <article className={styles.productCard}>
                <Link href={`/products/${product.slug}`} className={styles.productMedia} aria-label={product.name}>
                  <ProductMedia product={product} />
                </Link>
                <div className={styles.productBody}>
                  <p className={styles.productCategory}>{product.category ? copy.categories[product.category] : "Medicine"}</p>
                  <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
                  <p className={styles.pack}>{shortPack(product.packSize)}{product.strength ? ` · ${product.strength}` : ""}</p>
                  <div className={styles.productFoot}>
                    <strong>{product.priceMinor !== undefined ? formatPrice(product.priceMinor) : "Ask for price"}</strong>
                    {product.stock !== "out" ? <CartButton slug={product.slug} showBuyNow={false} /> : <Link href={`/products/${product.slug}#notify`} className="btn btn-secondary">Notify me</Link>}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className={`container-page ${styles.commitment}`}>
        <div>
          <p className={styles.kicker}>Our commitment</p>
          <h2>Your health information, made clearer</h2>
          <p>We bring product details, pack sizes, availability and ordering together so you can compare the catalogue with confidence.</p>
        </div>
        <div className={styles.commitmentStats}>
          <p><strong>{categories.length}</strong><span>Health categories</span></p>
          <p><strong>{featured.length}+</strong><span>Featured ranges</span></p>
          <p><strong>1</strong><span>Simple catalogue</span></p>
          <p><strong>24/7</strong><span>Online browsing</span></p>
        </div>
      </section>

      <section className={`container-page ${styles.newsletter}`}>
        <div>
          <p className={styles.kicker}>Product news & articles</p>
          <h2>{copy.newsletter.heading}</h2>
          <p>{copy.newsletter.body}</p>
        </div>
        <div className={styles.newsletterForm}>
          <NewsletterForm configured={isNotifyConfigured()} />
        </div>
      </section>
    </div>
  );
}
