import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { EmptyState } from "../_components/EmptyState";
import { NewsletterForm } from "../_components/NewsletterForm";
import { PostCategoryIcon } from "../_components/PostCategoryIcon";
import { JsonLd } from "../_components/JsonLd";
import { blogIndex, postCategoryCounts } from "../_data/blog";
import { posts as realPosts } from "../_data/posts";
import { demoPostPhotos, pickDemoPhoto } from "../_data/demo-photos";
import { isNotifyConfigured } from "@/lib/notify";
import { formatDate } from "@/lib/format";
import { copy } from "@/dictionaries";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  title: copy.blog.title,
  description: copy.blog.metaDescription,
  alternates: { canonical: "/blog" },
  robots: realPosts.length === 0 ? { index: false, follow: true } : { index: true, follow: true },
};

export default function BlogPage() {
  const posts = blogIndex();
  const categories = postCategoryCounts();
  const featured = posts[0];
  const secondary = posts.slice(1, 5);
  const popular = posts.slice(5, 10);

  return (
    <div className={styles.page}>
      {posts.length > 0 ? <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: copy.blog.title, description: copy.blog.metaDescription, blogPost: posts.slice(0, 10).map((post) => ({ "@type": "BlogPosting", headline: post.title, datePublished: post.publishedAt, description: post.excerpt })) }} /> : null}

      <div className="container-page">
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <Breadcrumbs crumbs={[{ href: "/", label: copy.nav.home }, { label: copy.nav.blog }]} label={copy.common.breadcrumb} />
            <h1>Blog &amp;<br /><span>Health insights</span></h1>
            <p>Trusted health information, practical product guides and wellness tips to help you make informed decisions.</p>
            <Link className="btn btn-primary" href="#featured">Explore articles →</Link>
          </div>
          <div className={styles.heroImage}><Image src="/demo/hero-blog-wide.jpg" alt="Wellness products arranged in a bright editorial setting" fill priority sizes="(min-width: 768px) 55vw, 100vw" /></div>
        </section>

        {posts.length === 0 ? <EmptyState title={copy.blog.emptyTitle} body={copy.blog.emptyBody} /> : (
          <>
            <section className={styles.browse} aria-labelledby="browse-heading">
              <h2 id="browse-heading">Browse by categories</h2>
              <div className={styles.categoryRow}>
                <Link href="/blog" className={styles.activeCategory}><span>⌘</span> All articles</Link>
                {categories.map(({ key, count }) => <Link href={`/blog/category/${key}`} key={key}><PostCategoryIcon category={key} size={17} /><span>{copy.postCategories[key]}</span><small>{count}</small></Link>)}
              </div>
              <form className={styles.search} action="/blog" role="search">
                <input name="q" type="search" aria-label="Search articles" placeholder="Search articles, medicines, topics…" />
                <button type="submit" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="M16 16l4 4" /></svg></button>
              </form>
            </section>

            <section id="featured" className={styles.editorial}>
              <main>
                <h2>Featured articles</h2>
                <div className={styles.featureGrid}>
                  {featured ? <article className={styles.leadStory}>
                    <Link href={`/blog/${featured.slug}`} className={styles.leadImage}><Image src={pickDemoPhoto(demoPostPhotos, featured.slug).src} alt="" fill sizes="(min-width: 900px) 36vw, 100vw" /><span>Featured</span></Link>
                    <p className={styles.tag}>{copy.postCategories[featured.category]}</p>
                    <h3><Link href={`/blog/${featured.slug}`}>{featured.title}</Link></h3>
                    <p>{featured.excerpt}</p>
                    <footer><time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time><Link href={`/blog/${featured.slug}`}>Read more →</Link></footer>
                  </article> : null}
                  <div className={styles.secondaryStories}>{secondary.map((post) => <article key={post.slug}>
                    <Link href={`/blog/${post.slug}`}><Image src={pickDemoPhoto(demoPostPhotos, post.slug).src} alt="" width={180} height={112} /></Link>
                    <div><p className={styles.tag}>{copy.postCategories[post.category]}</p><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><small>{formatDate(post.publishedAt)} · {post.readingMinutes} min read</small></div>
                  </article>)}</div>
                </div>
              </main>

              <aside>
                <section className={styles.popular}><h2>Popular articles</h2><ol>{popular.map((post, index) => <li key={post.slug}><span>{index + 1}</span><Image src={pickDemoPhoto(demoPostPhotos, post.slug).src} alt="" width={72} height={72} /><div><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><small>{formatDate(post.publishedAt)}</small></div></li>)}</ol></section>
                <section className={styles.newsletter}><span className={styles.mailIcon}>✉</span><h2>Stay updated</h2><p>Subscribe for practical health insights and offers.</p><NewsletterForm configured={isNotifyConfigured()} /></section>
              </aside>
            </section>

            <section className={styles.topics}>
              <h2>Health topics</h2>
              <div>{categories.map(({ key, count }) => <Link href={`/blog/category/${key}`} key={key}><PostCategoryIcon category={key} size={27} /><strong>{copy.postCategories[key]}</strong><small>{count} {count === 1 ? "article" : "articles"}</small></Link>)}<Link href="#featured" className={styles.allTopics}><span>→</span><strong>View all topics</strong></Link></div>
            </section>

            <section className={styles.promises} aria-label="Editorial commitments">
              <div><span>◎</span><strong>Expert reviewed</strong><small>Clear articles written with care</small></div>
              <div><span>▣</span><strong>Reliable information</strong><small>Practical and easy to understand</small></div>
              <div><span>♢</span><strong>Your health matters</strong><small>Guidance to help you feel informed</small></div>
              <div><span>↻</span><strong>Always updated</strong><small>Content kept clear and current</small></div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
