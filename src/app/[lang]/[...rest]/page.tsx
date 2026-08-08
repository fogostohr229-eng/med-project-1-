import { notFound } from "next/navigation";

/**
 * Catches every address under a language that matches no real page, and turns
 * it into a proper 404.
 *
 * This exists because `not-found.tsx` alone is not enough here. A nested
 * not-found file only fires when `notFound()` is called inside its segment —
 * an address that matches no route at all goes to Next's own bare 404 instead,
 * and that page cannot be given the site's header, footer or language, because
 * this app's root layout sits on the `[lang]` segment. Routing an unmatched
 * address into a real page, which then calls `notFound()`, puts it back inside
 * the layout where it belongs.
 *
 * It cannot swallow a genuine page: a named route always beats a catch-all, so
 * this only ever runs once every real page has failed to match.
 *
 * `proxy.ts` puts a language on the front of every address, so every wrong
 * address in the site reaches this.
 *
 * There is deliberately no generateMetadata here. Calling notFound() discards
 * this page's own metadata, so the tab title falls back to the layout's — the
 * site name. Tested: a title set here never reaches the browser, so writing one
 * would only look like it worked.
 */
export default function CatchAll(): never {
  notFound();
}
