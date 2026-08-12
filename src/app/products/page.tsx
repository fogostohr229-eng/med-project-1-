import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { EmptyState } from "../_components/EmptyState";
import { ProductBrowser } from "../_components/ProductBrowser";
import { JsonLd } from "../_components/JsonLd";
import { productListSchema } from "@/lib/structured-data";
import { catalogue, catalogueCategories } from "../_data/catalogue";
import { copy } from "@/dictionaries";
import { formatPrice } from "@/lib/format";
import { FREE_DELIVERY_THRESHOLD_MINOR } from "../_data/offers";
import styles from "./products.module.css";

export const metadata: Metadata = {
  title: copy.products.title,
  description: copy.products.metaDescription,
  alternates: { canonical: "/products" },
};

const catalogueAssurances = [
  { kind: "quality", title: "100% Genuine Medicines", text: "Authentic, trusted pharmaceuticals & brands" },
  { kind: "secure", title: "Secure Checkout", text: "Private checkout with online crypto payment" },
  { kind: "delivery", title: "Fast Delivery", text: "Discrete packaging & worldwide shipping" },
  { kind: "support", title: "24/7 Support", text: "We're here to help anytime, anywhere" },
] as const;

function CatalogueAssuranceIcon({ kind }: { kind: (typeof catalogueAssurances)[number]["kind"] }) {
  if (kind === "secure") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v10H5z" /><path d="M12 14v3" /></svg>;
  if (kind === "delivery") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>;
  if (kind === "support") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M5 12h3M16 12h3M8 9v6M16 9v6M9 18h4" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.6-2.9 8-7 10-4.1-2-7-5.4-7-10V6z" /><path d="M9 12l2 2 4-5" /></svg>;
}

export default function ProductsPage() {
  const all = catalogue();
  const categories = catalogueCategories();

  return (
    <>
      {/* The listing as an ordered list of the products it links to, so a search
          engine can see the catalogue's shape, not just a wall of links. */}
      {all.length > 0 ? <JsonLd data={productListSchema(all)} /> : null}

      <div className={styles.page}>
      <div className="container-page">
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <Breadcrumbs
              crumbs={[
                { href: "/", label: copy.nav.home },
                { label: copy.nav.products },
              ]}
              label={copy.common.breadcrumb}
            />

            <h1>All medicines</h1>
            <p>
              {copy.products.lead}
            </p>
          </div>
          <div className={styles.heroImage}>
            <Image src="/demo/hero-products.jpg" alt="Medicine and wellness products arranged with green leaves" width={1396} height={1204} sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        </section>

        <section className={styles.offers} aria-labelledby="current-offers">
          <div className={styles.offersTitle}><h2 id="current-offers">Current offers</h2><Link href="/terms">View all offers →</Link></div>
          <div className={styles.offerGrid}>
            <article className={`${styles.offer} ${styles.offerMint}`}>
              <Image src="/demo/offer-multibuy-v2.webp" alt="Four boxes with an additional gift box" width={1200} height={525} sizes="(min-width: 768px) 50vw, 100vw" />
              <div><span>Selected products</span><h3>Buy 4 boxes,<br />get 1 free</h3><p>Order four eligible boxes and receive one additional box free.</p><Link href="#catalogue">Shop offer →</Link></div>
            </article>
            <article className={`${styles.offer} ${styles.offerNavy}`}>
              <Image src="/demo/offer-delivery-v2.webp" alt="Parcel and delivery van" width={1200} height={525} sizes="(min-width: 768px) 50vw, 100vw" />
              <div><span>Order delivery</span><h3>Free delivery<br />over {formatPrice(FREE_DELIVERY_THRESHOLD_MINOR).replace(".00", "")}</h3><p>Complimentary delivery when your order reaches the threshold.</p><Link href="#catalogue">Start shopping →</Link></div>
            </article>
          </div>
        </section>

        <main id="catalogue" className={styles.catalogue}>
        {all.length === 0 ? (
          <EmptyState
            title={copy.products.emptyTitle}
            body={copy.products.emptyBody}
          />
        ) : (
          <>
            <ProductBrowser
              products={all}
              categories={categories}
            />
            <section className={styles.assurances} aria-label="Shopping assurances">
              {catalogueAssurances.map((item) => (
                <article className={styles.assurance} key={item.title}>
                  <span><CatalogueAssuranceIcon kind={item.kind} /></span>
                  <div><h2>{item.title}</h2><p>{item.text}</p></div>
                </article>
              ))}
            </section>
          </>
        )}
        </main>
      </div>
      </div>
    </>
  );
}
