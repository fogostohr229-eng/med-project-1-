import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "../globals.css";
import { SiteHeader } from "../_components/SiteHeader";
import { SiteFooter } from "../_components/SiteFooter";
import { FloatingContact } from "../_components/FloatingContact";
import { LanguagePrompt } from "../_components/LanguagePrompt";
import { JsonLd } from "../_components/JsonLd";
import { organisationSchema } from "@/lib/structured-data";
import { INDEXING_ENABLED, SITE_URL } from "@/lib/env";
import { siteFacts } from "@/lib/site-facts";
import {
  defaultLocale,
  isLocale,
  locales,
  localeTags,
  type Locale,
} from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

/** Both languages are built at compile time — nothing is translated at runtime. */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: siteFacts.name,
      template: `%s · ${siteFacts.name}`,
    },
    description: dict.home.metaDescription,
    // Tells search engines these two pages are the same content in different
    // languages, so neither is treated as a duplicate of the other.
    alternates: {
      canonical: `/${locale}`,
      languages: {
        de: "/de",
        en: "/en",
        "x-default": `/${defaultLocale}`,
      },
    },
    robots: INDEXING_ENABLED
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <html
      lang={localeTags[locale]}
      className={`${geistSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Applies the saved theme BEFORE the first paint. Without this the page
          renders in the system theme and then snaps to the chosen one — a
          visible flash on every single navigation.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Who runs this site, once for the whole site. Every other page's
            structured data points at this one organisation by id rather than
            repeating its own copy. */}
        <JsonLd data={organisationSchema(locale)} />

        <a href="#main" className="skip-link">
          {dict.common.skipToContent}
        </a>
        <SiteHeader locale={locale} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} />
        <FloatingContact locale={locale} />
        <LanguagePrompt locale={locale} />
      </body>
    </html>
  );
}
