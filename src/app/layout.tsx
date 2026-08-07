import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "./_components/SiteHeader";
import { SiteFooter } from "./_components/SiteFooter";
import { FloatingContact } from "./_components/FloatingContact";
import { INDEXING_ENABLED, SITE_URL } from "@/lib/env";
import { isTodo, siteFacts } from "@/lib/site-facts";

// next/font downloads the font at build time and serves it from our own
// domain, so there is no request to Google at runtime. `swap` keeps text
// visible while it loads.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const brand = isTodo(siteFacts.name) ? "Site in build" : siteFacts.name;
const description = isTodo(siteFacts.tagline)
  ? "This site is being built. There is no public content yet."
  : siteFacts.tagline;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: brand,
    template: `%s · ${brand}`,
  },
  description,
  // Fail closed: noindex unless the host has explicitly switched indexing on.
  robots: INDEXING_ENABLED
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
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
