"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  getEnquirySnapshot,
  getEnquiryServerSnapshot,
  subscribeEnquiry,
} from "@/lib/enquiry";
import { getDictionary, fill } from "@/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * The enquiry link in the header, with a count.
 *
 * Hidden entirely while the list is empty — an always-visible "0" is noise, and
 * on a phone the header has no room to spare. The server always renders it
 * empty, so it appears a moment after the page rather than flashing a wrong
 * number and correcting itself.
 */
export function EnquiryIndicator({ locale }: { locale: Locale }) {
  const list = useSyncExternalStore(
    subscribeEnquiry,
    getEnquirySnapshot,
    getEnquiryServerSnapshot,
  );
  const dict = getDictionary(locale);

  if (list.length === 0) return null;

  const label =
    list.length === 1
      ? dict.enquiry.headerLabelOne
      : fill(dict.enquiry.headerLabel, { count: list.length });

  return (
    <Link
      href={localePath(locale, "/enquiry")}
      aria-label={label}
      title={label}
      className="link-quiet inline-flex items-center gap-2 rounded-[var(--radius)] border px-3"
      style={{
        minHeight: "2.75rem",
        borderColor: "var(--accent-line)",
        backgroundColor: "var(--accent-quiet)",
        color: "var(--accent)",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M4 7h16l-1.3 11.2a2 2 0 0 1-2 1.8H7.3a2 2 0 0 1-2-1.8z" />
        <path d="M9 7V5.5a3 3 0 0 1 6 0V7" />
      </svg>
      <span className="text-sm font-semibold" aria-hidden="true">
        {list.length}
      </span>
    </Link>
  );
}
