"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PageHeader } from "./PageHeader";
import { getDictionary } from "@/dictionaries";
import { defaultLocale, isLocale, localePath, type Locale } from "@/lib/i18n";

/**
 * The body of the 404 page.
 *
 * It runs on the client for one reason: a not-found file is never handed the
 * route's params, so the only way to know which language the visitor was
 * reading is to look at the address itself. `proxy.ts` puts a language on the
 * front of every address, so the first segment is the answer; the default
 * covers the one case where there is no address to read.
 */
export function NotFoundContent() {
  const pathname = usePathname() ?? "";
  const first = pathname.split("/").filter(Boolean)[0] ?? "";
  const locale: Locale = isLocale(first) ? first : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader
        eyebrow="404"
        title={dict.notFound.title}
        lead={dict.notFound.lead}
      />

      <div className="container-page pb-20">
        <div className="flex flex-wrap gap-3">
          <Link href={localePath(locale, "/")} className="btn btn-primary">
            {dict.notFound.backHome}
          </Link>
          <Link
            href={localePath(locale, "/products")}
            className="btn btn-secondary"
          >
            {dict.notFound.browseProducts}
          </Link>
        </div>
      </div>
    </>
  );
}
