import type { Metadata } from "next";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { CheckoutFlow } from "../_components/CheckoutFlow";
import { catalogue } from "../_data/catalogue";
import { isOrderConfigured } from "@/lib/order";
import { copy } from "@/dictionaries";
import styles from "./checkout.module.css";

export const metadata: Metadata = {
  title: copy.checkout.title,
  description: copy.checkout.metaDescription,
  alternates: { canonical: "/checkout" },
  // Whatever this one visitor happened to add. Nothing for a search engine to
  // index, and it would be indexed empty — same reasoning as the cart.
  robots: { index: false, follow: true },
};

/**
 * Checkout.
 *
 * The catalogue is resolved here on the server so the client component holds no
 * data of its own, and `isOrderConfigured` is read here too — so the "not
 * connected yet" notice is in the HTML rather than appearing after hydration.
 */
export default function CheckoutPage() {
  return (
    <div className={styles.page}>
      <div className="container-page">
        <Breadcrumbs crumbs={[{ href: "/", label: copy.nav.home }, { href: "/cart", label: copy.cart.title }, { label: copy.checkout.title }]} label={copy.common.breadcrumb} />
        <header><h1>{copy.checkout.title}</h1><p>{copy.checkout.lead}</p></header>
        <CheckoutFlow
          catalogue={catalogue()}
          configured={isOrderConfigured()}
        />
      </div>
    </div>
  );
}
