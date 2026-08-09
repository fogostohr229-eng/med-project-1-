import { NextResponse } from "next/server";
import {
  isNotifyConfigured,
  isPlausibleEmail,
  sendNotifySignup,
} from "@/lib/notify";

/**
 * The one endpoint on this site.
 *
 * It takes an email address for a back-in-stock alert and hands it to whatever
 * destination is configured. It stores nothing itself — there is no database
 * here, and pretending otherwise is how addresses get lost.
 *
 * Three answers, and each means exactly what it says:
 *
 * - 200 — the address reached the destination.
 * - 400 — the address was not usable, or consent was missing.
 * - 503 — no destination is configured, so nothing was saved. The form shows
 *   this before anyone types, but the endpoint refuses independently: a
 *   half-deployed environment must not silently swallow signups.
 *
 * `force-dynamic` because this must never be prerendered into a static
 * response at build time.
 */
export const dynamic = "force-dynamic";

/** Cap the body so a malformed or hostile request cannot be large. */
const MAX_BODY = 2000;

export async function POST(request: Request) {
  if (!isNotifyConfigured()) {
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

  // Honeypot. A field positioned off-screen and hidden from assistive
  // technology, so no real person ever fills it in and most bots do. Answered
  // with a 200 on purpose — telling a bot it was detected only teaches it.
  if (typeof data.company === "string" && data.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const email = typeof data.email === "string" ? data.email.trim() : "";
  if (!isPlausibleEmail(email)) {
    return NextResponse.json({ ok: false, reason: "email" }, { status: 400 });
  }

  // Consent to be contacted about this product is the whole basis for holding
  // the address. Without it there is nothing lawful to do with it, so it is
  // rejected rather than stored and sorted out later.
  if (data.consent !== true) {
    return NextResponse.json({ ok: false, reason: "consent" }, { status: 400 });
  }

  const slug = typeof data.slug === "string" ? data.slug.slice(0, 120) : undefined;
  const productName =
    typeof data.productName === "string"
      ? data.productName.slice(0, 200)
      : undefined;

  try {
    await sendNotifySignup({
      email,
      slug,
      productName,
      marketingOptIn: data.marketingOptIn === true,
    });
  } catch {
    // The address did not arrive. Saying so lets the customer try again
    // instead of waiting for an email that was never going to come.
    return NextResponse.json(
      { ok: false, reason: "delivery" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
