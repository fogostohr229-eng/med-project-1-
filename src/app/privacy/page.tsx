import type { Metadata } from "next";
import { LegalPage } from "../_components/LegalPage";
import { copy } from "@/dictionaries";


export const metadata: Metadata = {
  title: copy.legal.privacy.title,
  description: copy.legal.privacy.metaDescription,
  alternates: { canonical: "/privacy" },
};

/**
 * The privacy page describes what this site ACTUALLY does, which is unusually
 * little: no accounts, no analytics, no advertising, no cookies, self-hosted
 * fonts, and two settings in local storage that never leave the device.
 *
 * Every claim here is checkable against the code — `src/lib/cart.ts`,
 * `ThemeToggle` and the `next/font` call in the layout. If any of those
 * changes, this page must change with it.
 *
 * The back-in-stock section was added the moment the site started collecting an
 * email address, and it describes `NotifyForm` and `/api/notify` exactly: one
 * message about one product, a separate unticked box for marketing, an
 * unsubscribe link on everything, no selling on. A privacy page that still said
 * "this site collects nothing" would have been false from that commit onward,
 * and a precise one is worth far more here than boilerplate.
 */
export default function PrivacyPage() {
  const p = copy.legal.privacy;

  return (
    <LegalPage
      eyebrow={p.eyebrow}
      title={p.title}
      lead={p.lead}
      sections={[
        { heading: p.summaryHeading, body: p.summaryBody },
        { heading: p.storedHeading, body: p.storedBody, items: [...p.storedItems] },
        { heading: p.contactFormHeading, body: p.contactFormBody },
        { heading: p.notifyHeading, body: p.notifyBody },
        { heading: p.thirdPartyHeading, body: p.thirdPartyBody },
        { heading: p.hostingHeading, body: p.hostingBody },
        { heading: p.rightsHeading, body: p.rightsBody },
      ]}
    />
  );
}
