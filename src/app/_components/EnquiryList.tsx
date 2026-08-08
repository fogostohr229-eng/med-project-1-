"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  clearEnquiry,
  getEnquirySnapshot,
  getEnquiryServerSnapshot,
  removeFromEnquiry,
  subscribeEnquiry,
} from "@/lib/enquiry";
import { EmptyState } from "./EmptyState";
import { CategoryIcon } from "./CategoryIcon";
import { t, type Product } from "../_data/products";
import { getDictionary } from "@/dictionaries";
import { formatPrice, localePath, type Locale } from "@/lib/i18n";

/**
 * The enquiry list, and the two ways to send it.
 *
 * The whole catalogue is passed in from the server rather than imported here, so
 * this component holds no data of its own — it only resolves the slugs the
 * visitor has stored into the products the server already knows about. A slug no
 * longer in the catalogue simply disappears from the list rather than rendering
 * as a blank row.
 *
 * Sending does not go through a server. It opens the visitor's own email client
 * or WhatsApp with the list already written out, which means:
 *   - there is no backend to break, and none to secure,
 *   - nothing is transmitted until the visitor presses send themselves,
 *   - and no form can silently swallow an enquiry, which is what a fake
 *     "thanks, we'll be in touch" screen does.
 */
export function EnquiryList({
  catalogue,
  locale,
  email,
  whatsapp,
}: {
  catalogue: Product[];
  locale: Locale;
  /** Undefined when the fact is still unconfirmed in site-facts. */
  email?: string;
  whatsapp?: string;
}) {
  const slugs = useSyncExternalStore(
    subscribeEnquiry,
    getEnquirySnapshot,
    getEnquiryServerSnapshot,
  );
  const dict = getDictionary(locale);

  const items = slugs
    .map((slug) => catalogue.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);

  if (items.length === 0) {
    return (
      <>
        <EmptyState
          locale={locale}
          title={dict.enquiry.emptyTitle}
          body={dict.enquiry.emptyBody}
        />
        <div className="mt-8">
          <Link
            href={localePath(locale, "/products")}
            className="btn btn-primary"
          >
            {dict.enquiry.browseProducts}
          </Link>
        </div>
      </>
    );
  }

  // One plain-text block, reused by both send routes so the two cannot drift.
  const lines = items.map((item) => {
    const parts = [
      item.name,
      item.company,
      t(item.strength, locale),
      t(item.packSize, locale),
    ].filter(Boolean);
    return `• ${parts.join(" · ")}`;
  });
  const body = `${dict.enquiry.messageIntro}\n\n${lines.join("\n")}`;

  const mailHref = email
    ? `mailto:${email}?subject=${encodeURIComponent(dict.enquiry.subject)}&body=${encodeURIComponent(body)}`
    : undefined;
  const waHref = whatsapp
    ? `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(body)}`
    : undefined;

  return (
    <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl">{dict.enquiry.itemsHeading}</h2>
          <button
            type="button"
            onClick={clearEnquiry}
            className="btn btn-ghost"
          >
            {dict.enquiry.clearAll}
          </button>
        </div>

        <ul className="mt-6 flex flex-col gap-4">
          {items.map((item) => (
            <li key={item.slug}>
              <div className="card flex flex-wrap items-start gap-4 sm:flex-nowrap">
                {item.category ? (
                  <span className="icon-badge shrink-0">
                    <CategoryIcon category={item.category} />
                  </span>
                ) : null}

                <div className="min-w-0 flex-1">
                  <Link
                    href={localePath(locale, `/products/${item.slug}`)}
                    className="link font-semibold"
                  >
                    {item.name}
                  </Link>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    {[
                      item.company,
                      t(item.strength, locale),
                      t(item.packSize, locale),
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>

                  {item.prescriptionRequired ? (
                    <p className="pill mt-3">
                      {dict.common.prescriptionRequired}
                    </p>
                  ) : null}
                </div>

                <div className="flex shrink-0 flex-col items-end gap-2">
                  {item.priceMinor !== undefined ? (
                    <p className="font-semibold whitespace-nowrap">
                      {formatPrice(item.priceMinor, locale)}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => removeFromEnquiry(item.slug)}
                    className="link-quiet text-sm"
                  >
                    {dict.enquiry.remove}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl">{dict.enquiry.sendHeading}</h2>

        {mailHref || waHref ? (
          <>
            <p className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>
              {dict.enquiry.sendLead}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {mailHref ? (
                <a href={mailHref} className="btn btn-primary">
                  {dict.enquiry.sendByEmail}
                </a>
              ) : null}
              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  {dict.enquiry.sendByWhatsApp}
                </a>
              ) : null}
            </div>
          </>
        ) : (
          <p className="notice mt-4">{dict.enquiry.noChannel}</p>
        )}

        <p className="mt-6 text-sm" style={{ color: "var(--text-subtle)" }}>
          {dict.enquiry.notAnOrder}
        </p>
      </section>
    </div>
  );
}
