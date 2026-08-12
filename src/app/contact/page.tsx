import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { ContactForm } from "../_components/ContactForm";
import { NewsletterForm } from "../_components/NewsletterForm";
import { WhatsAppIcon, SignalIcon } from "../_components/MessagingIcons";
import { isContactConfigured } from "@/lib/contact";
import { isNotifyConfigured } from "@/lib/notify";
import { siteFacts } from "@/lib/site-facts";
import { faqs } from "../_data/faq";
import { copy } from "@/dictionaries";
import styles from "./contact.module.css";

export const metadata: Metadata = { title: copy.contact.title, description: copy.contact.metaDescription, alternates: { canonical: "/contact" } };
export const dynamic = "force-dynamic";

type IconKind = "support" | "response" | "email" | "location" | "privacy" | "quality" | "delivery" | "people";
function ContactIcon({ kind }: { kind: IconKind }) {
  if (kind === "email") return <svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 6l9 7 9-7" /></svg>;
  if (kind === "location") return <svg viewBox="0 0 24 24"><path d="M12 21s7-5.2 7-12a7 7 0 1 0-14 0c0 6.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>;
  if (kind === "privacy" || kind === "quality") return <svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.6-2.9 8-7 10-4.1-2-7-5.4-7-10V6z" /><path d="M9 12l2 2 4-5" /></svg>;
  if (kind === "delivery") return <svg viewBox="0 0 24 24"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>;
  if (kind === "people") return <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 6a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1" /></svg>;
  if (kind === "response") return <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  return <svg viewBox="0 0 24 24"><path d="M5 13v-2a7 7 0 0 1 14 0v2M5 13H3v5h4v-5zM19 13h2v5h-4v-5zM17 19c-1 1.3-2.7 2-5 2" /></svg>;
}

export default function ContactPage() {
  const whatsapp = `https://wa.me/${siteFacts.contact.whatsapp}`;
  return <div className={styles.page}><div className="container-page">
    <section className={styles.hero}>
      <Image src="/demo/about-hero.png" alt="Clean healthcare products in a calm studio setting" fill priority sizes="(min-width: 768px) 90rem, 100vw" />
      <div className={styles.heroCopy}><Breadcrumbs crumbs={[{ href: "/", label: copy.nav.home }, { label: copy.nav.contact }]} label={copy.common.breadcrumb} /><h1>We’re here to<br /><span>help you</span></h1><p>Have a question, need support, or want to ask about a product? Our team is ready to assist you.</p><div className={styles.heroPoints}><div><ContactIcon kind="support" /><p><strong>Helpful support</strong><small>Reach us through the channel that suits you</small></p></div><div><ContactIcon kind="response" /><p><strong>Clear responses</strong><small>Practical answers to your questions</small></p></div></div></div>
    </section>

    <section className={styles.contactGrid}>
      <aside className={styles.methods}><h2>Get in touch</h2><p>Choose the best way to reach us.</p>
        <a href={whatsapp} target="_blank" rel="noreferrer"><span className={styles.brandIcon}><WhatsAppIcon size={20} /></span><p><strong>WhatsApp</strong><small>Open a secure chat with our team</small></p><b>›</b></a>
        <a href={`https://signal.me/#p/${encodeURIComponent(siteFacts.contact.signal)}`} target="_blank" rel="noreferrer"><span className={styles.brandIcon}><SignalIcon size={20} /></span><p><strong>Signal</strong><small>Message us privately through Signal</small></p><b>›</b></a>
        <Link href="/faq"><span><ContactIcon kind="support" /></span><p><strong>Help centre</strong><small>Browse answers to common questions</small></p><b>›</b></Link>
        <Link href="/products"><span><ContactIcon kind="location" /></span><p><strong>Product catalogue</strong><small>Explore all medicines and wellness products</small></p><b>›</b></Link>
        <div className={styles.track}><span>▣</span><p><strong>Have an existing enquiry?</strong><small>Include the product or enquiry details in your message.</small></p><Link href="#message">Write to us →</Link></div>
      </aside>
      <section id="message" className={styles.formPanel}><h2>{copy.contact.form.heading}</h2><p>{copy.contact.form.lead}</p><div><ContactForm configured={isContactConfigured()} /></div></section>
    </section>

    <section className={styles.assurances} aria-label="Service assurances"><div><ContactIcon kind="privacy" /><p><strong>Secure & private</strong><small>Your privacy and data are protected.</small></p></div><div><ContactIcon kind="response" /><p><strong>Clear communication</strong><small>Helpful, straightforward answers.</small></p></div><div><ContactIcon kind="people" /><p><strong>Personal support</strong><small>Real help for product questions.</small></p></div><div><ContactIcon kind="delivery" /><p><strong>Worldwide service</strong><small>Support wherever you are.</small></p></div></section>

    <section className={styles.faqArea}><div><div className={styles.sectionTitle}><h2>Frequently asked questions</h2><Link href="/faq">View all FAQs →</Link></div><div className={styles.faqList}>{faqs.slice(0, 4).map((item) => <details name="contact-faq" key={item.id}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div></div><aside><ContactIcon kind="support" /><h2>Still need help?</h2><p>Send us a message and tell us what you need.</p><Link href="#message" className="btn btn-primary">Start a conversation →</Link></aside></section>

    <section className={styles.newsletter}><div><span>✉</span><p><strong>Stay updated with health tips &amp; offers</strong><small>Subscribe for useful catalogue news and updates.</small></p></div><NewsletterForm configured={isNotifyConfigured()} /></section>
  </div></div>;
}
