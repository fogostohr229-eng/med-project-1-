import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "./_components/SiteHeader";
import { SiteFooter } from "./_components/SiteFooter";
import { FloatingContact } from "./_components/FloatingContact";
import { DemoCredentialsBanner } from "./_components/DemoCredentialsBanner";
import { JsonLd } from "./_components/JsonLd";
import { organisationSchema } from "@/lib/structured-data";
import { INDEXING_ENABLED, SITE_URL } from "@/lib/env";
import { siteFacts } from "@/lib/site-facts";
import { LOCALE_TAG } from "@/lib/format";
import { copy } from "@/dictionaries";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteFacts.name,
    template: `%s · ${siteFacts.name}`,
  },
  description: copy.home.metaDescription,
  // No `languages` map and no x-default: the site serves one language, so there
  // is no alternate version to point a search engine at. A second market gets
  // its own site on its own domain — see `lib/format.ts`.
  alternates: { canonical: "/" },
  robots: INDEXING_ENABLED
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={LOCALE_TAG}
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
        <JsonLd data={organisationSchema()} />

        <a href="#main" className="skip-link">
          {copy.common.skipToContent}
        </a>
        {/* Above the header on purpose: if the credentials on this page are
            fake, that is the first thing a visitor should learn, not something
            they find after scrolling. */}
        <DemoCredentialsBanner />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <FloatingContact />
      </body>
    </html>
  );
}
