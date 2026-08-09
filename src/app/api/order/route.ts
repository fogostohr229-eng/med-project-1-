import { NextResponse } from "next/server";
import { isOrderConfigured, sendOrder } from "@/lib/order";

/**
 * Order submission.
 *
 * Same contract as `/api/notify`, and for the same reason: it stores nothing
 * itself and never reports a success that did not happen. An order that
 * silently vanishes is worse than one that was refused, because the customer
 * spends a week waiting for it.
 *
 * - 200 — the order reached the destination.
 * - 400 — the submission was malformed or missing something required.
 * - 503 — no destination configured, so nothing was submitted.
 * - 502 — the destination rejected it.
 *
 * NOTE: this endpoint does not take payment and must never be extended to. Card
 * details do not belong on a server that is not PCI-scoped; when a real
 * payment provider is added it issues its own hosted link or session.
 */
export const dynamic = "force-dynamic";

const MAX_BODY = 20000;

export async function POST(request: Request) {
  if (!isOrderConfigured()) {
    return NextResponse.json(
      { ok: false, reason: "not-configured" },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) {
      return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
    }
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const details = data.details as Record<string, unknown> | undefined;
  const lines = data.lines;

  if (!details || !Array.isArray(lines) || lines.length === 0) {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  const email = typeof details.email === "string" ? details.email.trim() : "";
  const name = typeof details.name === "string" ? details.name.trim() : "";
  if (!name || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email)) {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  if (typeof data.payment !== "string" || data.payment === "") {
    return NextResponse.json({ ok: false, reason: "payment" }, { status: 400 });
  }

  try {
    await sendOrder(data);
  } catch {
    return NextResponse.json({ ok: false, reason: "delivery" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
