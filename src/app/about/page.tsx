import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { copy } from "@/dictionaries";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: copy.about.title,
  description: copy.about.metaDescription,
  alternates: { canonical: "/about" },
};

type IconKind = "quality" | "medicine" | "secure" | "delivery" | "support" | "discreet" | "people" | "catalogue" | "care";

function AboutIcon({ kind }: { kind: IconKind }) {
  if (kind === "secure") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v10H5z" /><path d="M12 14v3" /></svg>;
  if (kind === "delivery") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>;
  if (kind === "support") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13v-2a7 7 0 0 1 14 0v2M5 13H3v5h4v-5zM19 13h2v5h-4v-5zM17 19c-1 1.3-2.7 2-5 2" /></svg>;
  if (kind === "medicine") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8v4H8zM7 7h10v14H7z" /><path d="M10 13h4M12 11v4" /></svg>;
  if (kind === "discreet") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7l8-4 8 4-8 4zM4 7v10l8 4 8-4V7M12 11v10" /></svg>;
  if (kind === "people") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 6a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1" /></svg>;
  if (kind === "catalogue") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" /></svg>;
  if (kind === "care") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15.5 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.5 12 20 12 20z" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.6-2.9 8-7 10-4.1-2-7-5.4-7-10V6z" /><path d="M9 12l2 2 4-5" /></svg>;
}

const heroPoints: Array<{ icon: IconKind; title: string; text: string }> = [
  { icon: "quality", title: "Quality first", text: "Carefully presented products" },
  { icon: "medicine", title: "Clear information", text: "Strength and pack size up front" },
  { icon: "secure", title: "Secure & private", text: "Your details are treated with care" },
  { icon: "delivery", title: "Direct delivery", text: "Discreet worldwide shipping" },
];

const commitments: Array<{ icon: IconKind; title: string; text: string }> = [
  { icon: "quality", title: "Quality assured", text: "A carefully organised catalogue with clear product details." },
  { icon: "secure", title: "Secure & private", text: "Privacy-conscious ordering and protected communications." },
  { icon: "discreet", title: "Discreet packaging", text: "Orders are packed plainly and shipped with care." },
  { icon: "delivery", title: "Fast delivery", text: "Straightforward fulfilment with worldwide delivery options." },
  { icon: "support", title: "Here to help", text: "Friendly support whenever you have a question." },
];

const testimonials = [
  { quote: "The catalogue is clear, calm and easy to understand. I found what I needed without any confusion.", name: "Catalogue customer" },
  { quote: "Everything from product details to ordering feels thoughtfully organised and discreet.", name: "Returning customer" },
  { quote: "Questions were answered clearly and the whole experience felt reassuring from start to finish.", name: "Supported customer" },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className="container-page">
        <section className={styles.hero}>
          <Image className={styles.heroImage} src="/demo/about-hero.png" alt="Unbranded medicine packaging, tablets and a leafy stem in a clean studio setting" fill priority sizes="(min-width: 768px) 90rem, 100vw" />
          <div className={styles.heroCopy}>
            <Breadcrumbs crumbs={[{ href: "/", label: copy.nav.home }, { label: copy.nav.about }]} label={copy.common.breadcrumb} />
            <h1>About us</h1>
            <p className={styles.tagline}>Your health. Our priority.</p>
            <p className={styles.lead}>We make it easier to explore medicines and wellness products with clear information, discreet service and a thoughtful customer experience.</p>
            <div className={styles.heroPoints}>
              {heroPoints.map((point) => <div key={point.title}><span><AboutIcon kind={point.icon} /></span><strong>{point.title}</strong><small>{point.text}</small></div>)}
            </div>
          </div>
        </section>

        <section className={styles.story}>
          <div className={styles.storyImage}><Image src="/demo/about-pharmacy.png" alt="Bright, organised modern pharmacy interior" fill sizes="(min-width: 768px) 42vw, 100vw" /></div>
          <div className={styles.storyCopy}>
            <span className={styles.eyebrow}>Our story</span>
            <h2>Making healthcare simpler, clearer and more reliable</h2>
            <p>Our catalogue was built around a straightforward idea: people should be able to understand what they are browsing. Product names, strengths, pack sizes and availability are presented clearly, without needless friction.</p>
            <p>We combine an easy-to-use catalogue with discreet fulfilment and responsive support, so every step feels considered—from discovery to delivery.</p>
            <Link href="/contact" className="btn btn-primary">Learn more about us →</Link>
          </div>
        </section>
      </div>

      <section className={styles.commitmentBand}>
        <div className="container-page">
          <span className={styles.eyebrow}>Why choose MediMarket?</span>
          <h2>Our commitment to you</h2>
          <div className={styles.commitmentGrid}>
            {commitments.map((item) => <article key={item.title}><span><AboutIcon kind={item.icon} /></span><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
          <div className={styles.metrics}>
            <div className={styles.metricsIntro}><AboutIcon kind="quality" /><div><strong>Your trust is our strength</strong><small>Clear information and thoughtful service at every step.</small></div></div>
            <div><AboutIcon kind="catalogue" /><strong>Clear</strong><small>Product details</small></div>
            <div><AboutIcon kind="delivery" /><strong>Discreet</strong><small>Worldwide delivery</small></div>
            <div><AboutIcon kind="care" /><strong>Human</strong><small>Customer support</small></div>
          </div>
        </div>
      </section>

      <section className={`${styles.testimonials} container-page`}>
        <span className={styles.eyebrow}>What customers value</span>
        <h2>Designed around confidence</h2>
        <div className={styles.testimonialGrid}>
          {testimonials.map((item) => <figure key={item.name}><div className={styles.stars} aria-label="Five stars">★★★★★</div><blockquote>“{item.quote}”</blockquote><figcaption><span>{item.name.charAt(0)}</span><strong>{item.name}</strong></figcaption></figure>)}
        </div>
      </section>
    </div>
  );
}
