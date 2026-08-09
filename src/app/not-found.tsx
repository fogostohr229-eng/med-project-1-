import { NotFoundContent } from "./_components/NotFoundContent";

/**
 * The 404 page.
 *
 * It sits at the root of the app, which is where a single-language site wants
 * it. While the site had a `[lang]` segment this file could not live here: the
 * root layout sat on that segment, so Next ignored a root-level not-found and
 * served its own bare grey default instead. With the segment gone, this is the
 * position that renders inside the site's own layout.
 *
 * Rendering happens in NotFoundContent so the shared layout — header, footer,
 * theme — stays wrapped around it.
 */
export default function NotFound() {
  return <NotFoundContent />;
}
