import Link from "next/link";
import { PageHeader } from "./PageHeader";
import { copy } from "@/dictionaries";

/**
 * The body of the 404 page.
 *
 * This used to run on the client for one reason only: a not-found file is never
 * handed the route's params, so the only way to know which language the visitor
 * was reading was to read it off the address. The site serves one language now,
 * so there is nothing to detect and this renders on the server like everything
 * else — no JavaScript shipped for a page whose whole job is two links.
 */
export function NotFoundContent() {
  return (
    <>
      <PageHeader
        eyebrow="404"
        title={copy.notFound.title}
        lead={copy.notFound.lead}
      />

      <div className="container-page pb-20">
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            {copy.notFound.backHome}
          </Link>
          <Link href="/products" className="btn btn-secondary">
            {copy.notFound.browseProducts}
          </Link>
        </div>
      </div>
    </>
  );
}
