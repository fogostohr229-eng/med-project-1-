import { NextResponse } from "next/server";
import {
  isContactConfigured,
  isContactSubject,
  sendContactMessage,
} from "@/lib/contact";
import { isPlausibleEmail } from "@/lib/notify";

/**
 * The contact form's endpoint.
 *
 * Built to the same rules as `/api/notify`, which exist because a form is the
 * one place a site can lie to somebody at the exact moment they trusted it:
 *
 * - 200 — the message reached the destination.
 * - 400 — something in it was unusable, and the form says which field.
 * - 502 — the destination refused or timed out. Better to say so than to leave
 *   somebody waiting for a reply to a message that never arrived.
 * - 503 — no destination is configured, so nothing was sent. The form already
 *   says this before anyone types; the endpoint refuses independently, because
 *   a half-deployed environment must not swallow a customer's question.
 *
 * `force-dynamic` because this must never be prerendered at build time.
 */
export const dynamic = "force-dynamic";

/** Cap the body so a malformed or hostile request cannot be large. */
const MAX_BODY = 8000;

/** Long enough for a real question, short enough not to be a payload. */
const MAX_MESSAGE = 4000;
const MAX_NAME = 120;
const MAX_PHONE = 40;

export async function POST(request: Request) {
  if (!isContactConfigured()) {
    return NextResponse.json(
      { ok: false, reason: "not-configured" },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) {
      return NextResponse.json(
        { ok: false, reason: "invalid" },
        { status: 400 },
      );
    }
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  const data = body as Record<string, unknown>;

  // Honeypot. Off-screen, out of the tab order, hidden from assistive
  // technology — so no real person ever fills it in and most bots do. Answered
  // with a 200 on purpose: telling a bot it was detected only teaches it.
  if (typeof data.company === "string" && data.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  if (name.length < 2) {
    return NextResponse.json({ ok: false, reason: "name" }, { status: 400 });
  }

  const email = typeof data.email === "string" ? data.email.trim() : "";
  if (!isPlausibleEmail(email)) {
    return NextResponse.json({ ok: false, reason: "email" }, { status: 400 });
  }

  const message = typeof data.message === "string" ? data.message.trim() : "";
  if (message.length < 10) {
    return NextResponse.json({ ok: false, reason: "message" }, { status: 400 });
  }

  // An unknown subject is not worth a rejection the visitor has to understand —
  // the field is a fixed dropdown, so anything else came from a bot or a stale
  // tab. It falls back rather than failing, and the message still arrives.
  const subject = isContactSubject(data.subject) ? data.subject : "other";

  const phone =
    typeof data.phone === "string" && data.phone.trim() !== ""
      ? data.phone.trim().slice(0, MAX_PHONE)
      : undefined;

  try {
    await sendContactMessage({
      name: name.slice(0, MAX_NAME),
      email,
      phone,
      subject,
      message: message.slice(0, MAX_MESSAGE),
    });
  } catch {
    return NextResponse.json(
      { ok: false, reason: "delivery" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
