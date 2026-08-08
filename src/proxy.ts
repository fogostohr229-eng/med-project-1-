import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n";

/**
 * Sends bare paths to a language.
 *
 * `/` and `/products` become `/en` and `/en/products`. Everyone lands on
 * English; German is offered by the prompt and the header switch, and reached
 * directly at `/de`.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next's own assets and the files that must stay at the
  // site root — a crawler asking for /robots.txt must not be redirected to
  // /en/robots.txt, or it will never find it.
  matcher: [
    "/((?!_next|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|svg|webp|ico|woff2)).*)",
  ],
};
