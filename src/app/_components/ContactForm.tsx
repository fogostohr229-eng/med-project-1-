"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { CONTACT_SUBJECTS, type ContactSubject } from "@/lib/contact";
import { copy } from "@/dictionaries";

/**
 * The contact form.
 *
 * The second place on this site that takes personal data, so it is built to
 * the rules §14a was written for after the first one:
 *
 * - **No unearned success.** "Message sent" appears only after the endpoint
 *   confirms the message reached its destination. With no destination
 *   configured the form is replaced by a plain notice, above nothing, before
 *   anybody types — the failure is announced rather than discovered.
 * - **Honeypot.** Off-screen, out of the tab order, hidden from assistive
 *   technology, and answered with a 200 so a bot learns nothing.
 * - **The privacy note sits beside the button, not behind a link**, and says
 *   what happens to the message before it is sent.
 *
 * ── WHY THERE IS NO CONSENT TICK BOX ─────────────────────────────────────────
 *
 * §14a requires a tick box per permission and forbids pre-ticking them, and it
 * is worth being clear that this form asks for none. Answering a question
 * somebody has just asked us is not a permission they need to grant twice —
 * they granted it by writing. A box saying "I agree you may reply to me" is
 * consent theatre: it teaches people to tick without reading, and it is the
 * thing regulators name when they say consent must be meaningful.
 *
 * The moment this form offers anything beyond a reply — a newsletter, an
 * update list — that IS a second permission and it gets its own unticked box,
 * exactly as the stock alert does.
 *
 * ── WHY NOTHING IS KEPT ──────────────────────────────────────────────────────
 *
 * State is local to the component and nothing is written to storage. A cart is
 * a convenience somebody can clear; a message left half-typed on a shared
 * phone is not something to leave lying about.
 */

type Status = "idle" | "sending" | "done" | "error";

export function ContactForm({
  /** Read on the server, so the notice is in the HTML rather than after it. */
  configured,
}: {
  configured: boolean;
}) {
  const fieldId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState<ContactSubject>("product");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const form = copy.contact.form;

  if (!configured) {
    return <p className="notice">{form.notConfigured}</p>;
  }

  if (status === "done") {
    return (
      <div className="card">
        <p className="font-semibold">{form.doneHeading}</p>
        <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
          {form.doneBody}
        </p>
      </div>
    );
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    // Checked here as well as on the server, so an obvious mistake is answered
    // instantly rather than after a round trip. The server checks again anyway:
    // nothing arriving over the network is trusted because a browser was polite
    // about it.
    if (name.trim().length < 2) {
      setStatus("error");
      setError(form.errorName);
      return;
    }
    if (!email.includes("@")) {
      setStatus("error");
      setError(form.errorEmail);
      return;
    }
    if (message.trim().length < 10) {
      setStatus("error");
      setError(form.errorMessage);
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message, company }),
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
      setError(
        result.reason === "email"
          ? form.errorEmail
          : result.reason === "name"
            ? form.errorName
            : result.reason === "message"
              ? form.errorMessage
              : form.errorSending,
      );
    } catch {
      setStatus("error");
      setError(form.errorSending);
    }
  }

  const sending = status === "sending";

  return (
    <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
      {/* One column on a phone, two from sm — the name and email pair up and
          the message spans both, which is the same grid the checkout details
          step uses (§6). */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor={`${fieldId}-name`}>
            {form.nameLabel}
          </label>
          <div className="field-shell">
            <input
              id={`${fieldId}-name`}
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor={`${fieldId}-email`}>
            {form.emailLabel}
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
            />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor={`${fieldId}-phone`}>
            {form.phoneLabel}{" "}
            <span className="font-normal" style={{ color: "var(--text-subtle)" }}>
              {form.phoneOptional}
            </span>
          </label>
          <div className="field-shell">
            <input
              id={`${fieldId}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor={`${fieldId}-subject`}>
            {form.subjectLabel}
          </label>
          <div className="field-shell">
            <select
              id={`${fieldId}-subject`}
              name="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value as ContactSubject)}
            >
              {CONTACT_SUBJECTS.map((key) => (
                <option key={key} value={key}>
                  {form.subjects[key]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor={`${fieldId}-message`}>
            {form.messageLabel}
          </label>
          <div className="field-shell">
            <textarea
              id={`${fieldId}-message`}
              name="message"
              rows={6}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={form.messagePlaceholder}
              aria-describedby={`${fieldId}-note`}
            />
          </div>
        </div>
      </div>

      {/*
        Honeypot. Positioned off-screen rather than display:none — some bots
        skip hidden fields but fill positioned ones — and taken out of the tab
        order and the accessibility tree, so no real person can reach it by any
        route.
      */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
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

      <p
        id={`${fieldId}-note`}
        className="text-sm"
        style={{ color: "var(--text-subtle)" }}
      >
        {form.privacyNote}
        <Link href="/privacy" className="link">
          {form.privacyLink}
        </Link>
        .
      </p>

      {status === "error" ? (
        <p className="text-sm" role="alert" style={{ color: "var(--stock-out)" }}>
          {error}
        </p>
      ) : null}

      <div>
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? form.submitting : form.submit}
        </button>
      </div>
    </form>
  );
}
