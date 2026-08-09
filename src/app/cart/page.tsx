import type { Metadata } from "next";
import { PageHeader } from "../_components/PageHeader";
import { CartList } from "../_components/CartList";
import { catalogue } from "../_data/catalogue";
import { isTodo, siteFacts } from "@/lib/site-facts";
import { copy } from "@/dictionaries";


export const metadata: Metadata = {
  title: copy.cart.title,
  description: copy.cart.metaDescription,
  alternates: { canonical: "/cart" },
  // A page whose content is whatever this one visitor happened to add has
  // nothing to offer a search engine, and would be indexed empty.
  robots: { index: false, follow: true },
};

export default function CartPage() {
  // Resolved here, on the server, so the client component never has to know the
  // TODO convention — it just receives a value or nothing.
  const email = isTodo(siteFacts.contact.email)
    ? undefined
    : siteFacts.contact.email;
  const whatsapp = isTodo(siteFacts.contact.whatsapp)
    ? undefined
    : siteFacts.contact.whatsapp;

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: copy.nav.home },
          { label: copy.cart.title },
        ]}
        eyebrow={copy.cart.eyebrow}
        title={copy.cart.title}
        lead={copy.cart.lead}
      />

      <div className="container-page pt-8 pb-20 sm:pt-12">
        <CartList
          catalogue={catalogue()}
         
          email={email}
          whatsapp={whatsapp}
        />
      </div>
    </>
  );
}
