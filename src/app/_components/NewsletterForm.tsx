"use client";

import { useId, useState } from "react";
import { copy } from "@/dictionaries";

/**
 * The mailing list box.
 *
 * ── ONE BOX, ONE PURPOSE ─────────────────────────────────────────────────────
 *
 * This is marketing consent and nothing else, so there is no second tick box to
 * bundle anything into. Pressing Subscribe IS the consent, and the line under
 * the button says what that consent covers and that it can be withdrawn — which
 * is the whole of what makes it valid.
 *
 * That is deliberately different from the back-in-stock form, where the alert
 * someone asked for and permission to market to them are two separate things
 * and therefore two separate boxes.
 *
 * It posts to the same `/api/notify` endpoint with `marketingOptIn: true` and
 * no product, so the destination receives one shape whichever box it came from.
 * And it fails closed the same way: no destination configured means it says so
 * rather than accepting an address it cannot store.
 */

type Status = "idle" | "sending" | "done" | "error";

export function NewsletterForm({ configured }: { configured: boolean }) {
  const fieldId = useId();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  if (status === "done") {
    return (
      <div>
        <p className="font-semibold">{copy.newsletter.doneHeading}</p>
        <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
          {copy.newsletter.doneBody}
        </p>
      </div>
    );
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          consent: true,
          marketingOptIn: true,
          company,
        }),
      });

      const result = (await response.json()) as { ok: boolean; reason?: string };

      if (result.ok) {
        setStatus("done");
        return;
      }

      setStatus("error");
      setMessage(
        result.reason === "email"
          ? copy.newsletter.errorEmail
          : copy.newsletter.errorSending,
      );
    } catch {
      setStatus("error");
      setMessage(copy.newsletter.errorSending);
    }
  }

  return (
    <form onSubmit={submit} className="mt-4 flex flex-col gap-3" noValidate>
      <label className="sr-only" htmlFor={`${fieldId}-email`}>
        {copy.newsletter.emailLabel}
      </label>
      <div className="field-shell">
        <input
          id={`${fieldId}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={copy.newsletter.emailPlaceholder}
        />
      </div>

      {/* Honeypot — off-screen, out of the tab order, hidden from assistive
          technology, so no real person can reach it by any route. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <label htmlFor={`${fieldId}-company`}>Company</label>
        <input
          id={`${fieldId}-company`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary w-full"
        disabled={status === "sending" || !configured}
      >
        {status === "sending"
          ? copy.newsletter.submitting
          : copy.newsletter.submit}
      </button>

      {status === "error" ? (
        <p className="text-sm" role="alert" style={{ color: "var(--stock-out)" }}>
          {message}
        </p>
      ) : null}

      <p
        className="flex items-start gap-2 text-xs"
        style={{ color: "var(--text-subtle)" }}
      >
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
          style={{ marginTop: "0.15rem", flexShrink: 0 }}
        >
          <path d="M12 3.5 5 6.2v5.4c0 4 2.8 7 7 8.4 4.2-1.4 7-4.4 7-8.4V6.2z" />
        </svg>
        <span>
          {configured
            ? copy.newsletter.privacyNote
            : copy.newsletter.notConfigured}
        </span>
      </p>
    </form>
  );
}
