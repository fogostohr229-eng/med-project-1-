import type { Metadata } from "next";
import { LegalPage } from "../_components/LegalPage";
import { copy } from "@/dictionaries";


export const metadata: Metadata = {
  title: copy.legal.terms.title,
  description: copy.legal.terms.metaDescription,
  alternates: { canonical: "/terms" },
};

/**
 * These terms describe the arrangement the site actually offers: an enquiry is
 * not an order, product information comes from manufacturers, prescription
 * items need a prescription.
 *
 * ⚠️ They are NOT a substitute for legal advice, and they deliberately make no
 * statement about delivery, payment, cancellation or returns — swiss has not set
 * those policies, and inventing them would create obligations to a customer out
 * of thin air. A lawyer must review this page before the site goes public.
 */
export default function TermsPage() {
  const t = copy.legal.terms;

  return (
    <LegalPage
      eyebrow={t.eyebrow}
      title={t.title}
      lead={t.lead}
      incomplete={copy.legal.incomplete}
      sections={[
        { heading: t.enquiryHeading, body: t.enquiryBody },
        { heading: t.productHeading, body: t.productBody },
        { heading: t.prescriptionHeading, body: t.prescriptionBody },
        { heading: t.availabilityHeading, body: t.availabilityBody },
        { heading: t.liabilityHeading, body: t.liabilityBody },
      ]}
    />
  );
}
