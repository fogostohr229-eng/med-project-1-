import Link from "next/link";
import { currentYear, isTodo, siteFacts } from "@/lib/site-facts";
import { NavLinks } from "./NavLinks";
import { legalNavigation } from "../_data/navigation";
import { copy } from "@/dictionaries";

/**
 * The one footer for the whole site. Contact details only appear once they are
 * confirmed — an unconfirmed value is left out rather than shown as a gap.
 */
export function SiteFooter() {
  const legal = isTodo(siteFacts.legalName)
    ? siteFacts.name
    : siteFacts.legalName;
  const email = siteFacts.contact.email;

  return (
    <footer
      className="mt-auto border-t bg-[#062f3a] text-white"
      style={{ borderColor: "rgb(255 255 255 / .12)" }}
    >
      <div className="container-page py-10">
        <div className="mb-8 grid gap-8 border-b border-white/10 pb-8 md:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="flex items-center gap-2 text-lg font-semibold text-white"><span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-400 text-[#062f3a]">+</span>{siteFacts.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/60">{siteFacts.tagline}</p>
          </div>
          <div className="grid grid-cols-2 gap-6 text-sm sm:grid-cols-3">
            <div><p className="mb-2 font-semibold text-white">Shop</p><Link className="text-white/60 hover:text-white" href="/products">All products</Link></div>
            <div><p className="mb-2 font-semibold text-white">Customer care</p><Link className="text-white/60 hover:text-white" href="/faq">FAQ &amp; support</Link></div>
            <div><p className="mb-2 font-semibold text-white">Company</p><Link className="text-white/60 hover:text-white" href="/about">About us</Link></div>
          </div>
        </div>
        {/*
          Page links and legal links share ONE row and wrap together, so the
          footer reads as a single line of links rather than two stacked rows
          with a gap between them.

          They stay two separate lists underneath: the main nav is what a
          visitor came to do, while a regulator and a search engine expect the
          legal pages reachable from every page. The separator carries
          aria-hidden so that distinction is not announced as a stray character.
        */}
        <nav
          aria-label={copy.common.footerNav}
          className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-0 [&_a]:text-white/65 [&_a:hover]:text-white"
        >
          <NavLinks variant="footer" />

          <span
            aria-hidden="true"
            className="hidden h-4 w-px sm:block"
            style={{ backgroundColor: "var(--border-strong)" }}
          />

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-0">
            {legalNavigation().map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-quiet inline-flex items-center text-sm"
                  style={{ minHeight: "2.75rem" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "rgb(255 255 255 / .12)" }}
        >
          <p className="text-sm text-white/50">
            © {currentYear()} {legal}. {copy.common.allRightsReserved}
          </p>

          {!isTodo(email) ? (
            <p className="text-sm">
              <a className="link" href={`mailto:${email}`}>
                {email}
              </a>
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
