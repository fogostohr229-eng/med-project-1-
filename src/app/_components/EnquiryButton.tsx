"use client";

import { useSyncExternalStore } from "react";
import {
  addToEnquiry,
  getEnquirySnapshot,
  getEnquiryServerSnapshot,
  removeFromEnquiry,
  subscribeEnquiry,
} from "@/lib/enquiry";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";

/**
 * Add this product to the enquiry list, or take it back off.
 *
 * One button that reports its own state rather than a pair of buttons: the
 * label and the pressed state say whether the item is already in the list, so
 * nobody has to hunt for a separate "remove".
 *
 * Until it hydrates, the list reads as empty, so the button shows "Add" — the
 * honest default, and the same width as the other label, so nothing shifts.
 */
export function EnquiryButton({
  slug,
  locale,
  className = "btn btn-primary",
}: {
  slug: string;
  locale: Locale;
  className?: string;
}) {
  const list = useSyncExternalStore(
    subscribeEnquiry,
    getEnquirySnapshot,
    getEnquiryServerSnapshot,
  );
  const dict = getDictionary(locale);
  const added = list.includes(slug);

  return (
    <button
      type="button"
      onClick={() => (added ? removeFromEnquiry(slug) : addToEnquiry(slug))}
      aria-pressed={added}
      className={added ? "btn btn-secondary" : className}
      // Names the action rather than the state, so a screen reader announces
      // what pressing it will do, not just what it currently says.
      aria-label={added ? dict.product.removeFromEnquiry : dict.product.addToEnquiry}
    >
      {added ? (
        <>
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M4.5 12.5l5 5 10-11" />
          </svg>
          {dict.product.inEnquiry}
        </>
      ) : (
        dict.product.addToEnquiry
      )}
    </button>
  );
}
