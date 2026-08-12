import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { NewsletterForm } from "../_components/NewsletterForm";
import { JsonLd } from "../_components/JsonLd";
import { faqs } from "../_data/faq";
import { copy } from "@/dictionaries";
import { faqSchema } from "@/lib/structured-data";
import { isNotifyConfigured } from "@/lib/notify";
import styles from "./faq.module.css";

export const metadata: Metadata = {
  title: copy.faq.title,
  description: copy.faq.metaDescription,
  alternates: { canonical: "/faq" },
};

type IconKind = "order" | "product" | "privacy" | "account" | "info" | "support" | "quality" | "delivery";

function FaqIcon({ kind }: { kind: IconKind }) {
  if (kind === "product") return <svg viewBox="0 0 24 24"><path d="M8 3h8v4H8zM7 7h10v14H7z" /><path d="M10 13h4M12 11v4" /></svg>;
  if (kind === "privacy") return <svg viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v10H5z" /><path d="M12 14v3" /></svg>;
  if (kind === "account") return <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M5 21v-2a7 7 0 0 1 14 0v2" /></svg>;
  if (kind === "info") return <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7h.01" /></svg>;
  if (kind === "support") return <svg viewBox="0 0 24 24"><path d="M5 13v-2a7 7 0 0 1 14 0v2M5 13H3v5h4v-5zM19 13h2v5h-4v-5zM17 19c-1 1.3-2.7 2-5 2" /></svg>;
  if (kind === "quality") return <svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.6-2.9 8-7 10-4.1-2-7-5.4-7-10V6z" /><path d="M9 12l2 2 4-5" /></svg>;
  if (kind === "delivery") return <svg viewBox="0 0 24 24"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>;
  return <svg viewBox="0 0 24 24"><path d="M4 7h16l-1.3 11a2 2 0 0 1-2 2H7.3a2 2 0 0 1-2-2zM9 7V5.5a3 3 0 0 1 6 0V7" /></svg>;
}

const topics: Array<{ href: string; icon: IconKind; label: string }> = [
  { href: "#what-happens-when-i-order", icon: "order", label: "Ordering" },
  { href: "#where-info-comes-from", icon: "product", label: "Product information" },
  { href: "#tracking", icon: "privacy", label: "Privacy & cookies" },
  { href: "#do-i-need-an-account", icon: "account", label: "Accounts" },
  { href: "#what-is-this", icon: "info", label: "General information" },
];

export default function FaqPage() {
  const items = faqs.map(({ id, question, answer }) => ({ id, question, answer }));

  return (
    <div className={styles.page}>
      <JsonLd data={faqSchema(items)} />
      <div className="container-page">
        <section className={styles.hero}>
          <Image src="/demo/about-hero.png" alt="Clean medicine packaging and a leafy stem" fill priority sizes="(min-width: 768px) 90rem, 100vw" />
          <div className={styles.heroCopy}>
            <Breadcrumbs crumbs={[{ href: "/", label: copy.nav.home }, { label: copy.nav.faq }]} label={copy.common.breadcrumb} />
            <h1>Frequently asked<br /><span>questions</span></h1>
            <p>Find clear answers to common questions about our catalogue, product information, ordering and privacy.</p>
            <form className={styles.heroSearch} action="#questions" role="search"><input type="search" name="q" aria-label="Search FAQ answers" placeholder="Search for answers…" /><button type="submit" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="M16 16l4 4" /></svg></button></form>
          </div>
        </section>

        <section className={styles.topics} aria-labelledby="topics-heading">
          <h2 id="topics-heading"><span />Browse by topic<span /></h2>
          <div>{topics.map((topic) => <Link href={topic.href} key={topic.label}><FaqIcon kind={topic.icon} /><strong>{topic.label}</strong></Link>)}</div>
        </section>

        <section id="questions" className={styles.questions}>
          <div className={styles.accordion}>
            {items.map((item, index) => <details key={item.id} id={item.id} name="faq" open={index === 0}>
              <summary>{item.question}<span>+</span></summary>
              <p>{item.answer}</p>
            </details>)}
          </div>

          <aside className={styles.help}>
            <FaqIcon kind="support" />
            <h2>Need more help?</h2>
            <p>Can’t find the answer you’re looking for? Our support team is here to help.</p>
            <Link href="/contact" className="btn btn-primary">Contact support →</Link>
            <div className={styles.contactMethods}>
              <p><span>✉</span><strong>Email us</strong><small>Use our secure contact form</small></p>
              <p><span>◎</span><strong>Live chat</strong><small>Message us when available</small></p>
            </div>
          </aside>
        </section>

        <section className={styles.assurances} aria-label="Service assurances">
          <div><FaqIcon kind="privacy" /><p><strong>Secure & private</strong><small>Your privacy and data are protected.</small></p></div>
          <div><FaqIcon kind="quality" /><p><strong>Clear information</strong><small>Product details presented plainly.</small></p></div>
          <div><FaqIcon kind="delivery" /><p><strong>Discreet delivery</strong><small>Orders are packed with care.</small></p></div>
          <div><FaqIcon kind="support" /><p><strong>Friendly support</strong><small>Here when you need help.</small></p></div>
        </section>

        <section className={styles.newsletter}>
          <div className={styles.newsletterCopy}><span>✉</span><div><h2>Stay updated with health tips &amp; offers</h2><p>Subscribe to receive useful catalogue news and updates.</p></div></div>
          <NewsletterForm configured={isNotifyConfigured()} />
        </section>
      </div>
    </div>
  );
}
