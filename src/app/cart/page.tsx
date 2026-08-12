import type { Metadata } from "next";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { CartList } from "../_components/CartList";
import { catalogue } from "../_data/catalogue";
import { isTodo, siteFacts } from "@/lib/site-facts";
import { copy } from "@/dictionaries";
import styles from "./cart.module.css";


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
    <div className={styles.page}>
      <div className="container-page">
        <Breadcrumbs crumbs={[{ href: "/", label: copy.nav.home }, { label: copy.cart.title }]} label={copy.common.breadcrumb} />
        <header className={styles.header}>
          <span><svg viewBox="0 0 24 24"><path d="M4 7h16l-1.3 11a2 2 0 0 1-2 2H7.3a2 2 0 0 1-2-2zM9 7V5.5a3 3 0 0 1 6 0V7" /></svg></span>
          <div><h1>{copy.cart.title}</h1><p>{copy.cart.lead}</p></div>
          <aside><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.6-2.9 8-7 10-4.1-2-7-5.4-7-10V6z" /><path d="M9 12l2 2 4-5" /></svg><p><strong>Secure &amp; private</strong><small>Your details are handled with care.</small></p></aside>
        </header>
        <CartList
          catalogue={catalogue()}
         
          email={email}
          whatsapp={whatsapp}
        />
      </div>
    </div>
  );
}
