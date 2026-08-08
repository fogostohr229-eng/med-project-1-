import { NotFoundContent } from "../../_components/NotFoundContent";

/**
 * The 404 page.
 *
 * It lives here, beside the catch-all, and NOT at the top of `[lang]/`. A
 * not-found file placed at the root of this app is silently ignored, because
 * the root layout sits on the `[lang]` segment and Next handles a root-level
 * 404 through its own internal route instead. Verified by building it both
 * ways: only this position renders. Moving it up one level puts Next's bare
 * grey default back.
 *
 * Rendering happens in NotFoundContent so the shared layout — header, footer,
 * theme, language switch — stays wrapped around it.
 */
export default function NotFound() {
  return <NotFoundContent />;
}
