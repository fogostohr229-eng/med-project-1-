import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { CheckoutFlow } from "../_components/CheckoutFlow";
import { catalogue } from "../_data/catalogue";
import { isOrderConfigured } from "@/lib/order";
import { copy } from "@/dictionaries";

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
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: copy.nav.home },
          { href: "/cart", label: copy.cart.title },
          { label: copy.checkout.title },
        ]}
        eyebrow={copy.checkout.eyebrow}
        title={copy.checkout.title}
        lead={copy.checkout.lead}
      />

      <div className="container-page pt-8 pb-20 sm:pt-12">
        <CheckoutFlow
          catalogue={catalogue()}
          configured={isOrderConfigured()}
        />
      </div>
    </>
  );
}
