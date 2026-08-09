"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { copy } from "@/dictionaries";

/**
 * "Tell me when this is back in stock."
 *
 * The one place on this site that collects personal data, so the rules are
 * tighter than anywhere else:
 *
 * - **Two permissions, two boxes, neither pre-ticked.** The first is the
 *   lawful basis for holding the address at all — a service message the
 *   customer asked for. The second is consent to be marketed to. Under the
 *   GDPR a pre-ticked box is not consent, and bundling the second into the
 *   first is not consent to the second.
 * - **The privacy note is beside the field, not behind a link.** It says what
 *   the address is used for before it is typed.
 * - **No unearned success.** When no email destination is configured the form
 *   says so above an empty box and offers the contact page instead. It never
 *   accepts an address it cannot deliver.
 *
 * State is local to the component. Nothing about a signup is written to local
 * storage — the cart is a convenience the visitor can clear, an email address
 * left on a shared phone is not.
 */

type Status = "idle" | "sending" | "done" | "error";

export function NotifyForm({
  slug,
  productName,
  configured,
}: {
  slug: string;
  productName: string;
  /** Read on the server, so the notice renders in the HTML rather than after. */
  configured: boolean;
}) {
  const fieldId = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  if (!configured) {
    return (
      <div className="notice">
        <p>{copy.product.notify.notConfigured}</p>
        <Link href="/contact" className="link mt-3 inline-block text-sm font-medium">
          {copy.product.notify.notConfiguredCta}
        </Link>
      </div>
    );
  }

  if (status === "done") {
    return (
      <div className="card">
        <p className="font-semibold">{copy.product.notify.doneHeading}</p>
        <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
          {copy.product.notify.doneBody}
        </p>
      </div>
    );
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    // Checked here as well as on the server so the answer is instant and the
    // customer is not told "no" by a round trip.
    if (!consent) {
      setStatus("error");
      setMessage(copy.product.notify.errorConsent);
      return;
    }

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          slug,
          productName,
          consent,
          marketingOptIn: marketing,
          company,
        }),
      });

      const result = (await response.json()) as {
        ok: boolean;
        reason?: string;
      };

      if (result.ok) {
        setStatus("done");
        return;
      }

      setStatus("error");
      setMessage(
        result.reason === "email"
          ? copy.product.notify.errorEmail
          : result.reason === "consent"
            ? copy.product.notify.errorConsent
            : copy.product.notify.errorSending,
      );
    } catch {
      setStatus("error");
      setMessage(copy.product.notify.errorSending);
    }
  }

  const sending = status === "sending";

  return (
    <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
      <div>
        <label className="field-label" htmlFor={`${fieldId}-email`}>
          {copy.product.notify.emailLabel}
        </label>
        <div className="field-shell">
          <input
            id={`${fieldId}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.product.notify.emailPlaceholder}
            aria-describedby={`${fieldId}-note`}
          />
        </div>
      </div>

      {/*
        Honeypot. Off-screen rather than display:none — some bots skip hidden
        fields but fill positioned ones — and taken out of the tab order and the
        accessibility tree so no real person can reach it by any route.
      */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px" }}
      >
        <label htmlFor={`${fieldId}-company`}>Company</label>
        <input
          id={`${fieldId}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <div className="flex flex-col">
        <label className="checkbox-target">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
          />
          <span className="text-sm">{copy.product.notify.consent}</span>
        </label>

        <label className="checkbox-target">
          <input
            type="checkbox"
            checked={marketing}
            onChange={(e) => setMarketing(e.target.checked)}
          />
          <span className="text-sm">{copy.product.notify.marketing}</span>
        </label>
      </div>

      <p
        id={`${fieldId}-note`}
        className="text-sm"
        style={{ color: "var(--text-subtle)" }}
      >
        {copy.product.notify.privacyNote}
        <Link href="/privacy" className="link">
          {copy.product.notify.privacyLink}
        </Link>
        .
      </p>

      {status === "error" ? (
        <p className="text-sm" role="alert" style={{ color: "var(--stock-out)" }}>
          {message}
        </p>
      ) : null}

      <div>
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? copy.product.notify.submitting : copy.product.notify.submit}
        </button>
      </div>
    </form>
  );
}
