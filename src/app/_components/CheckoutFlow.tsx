"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import {
  clearCart,
  getCartSnapshot,
  getCartServerSnapshot,
  subscribeCart,
} from "@/lib/cart";
import { EmptyState } from "./EmptyState";
import { OrderSummary } from "./OrderSummary";
import { ONLINE_PAYMENT_METHODS, paymentLabel } from "../_data/payment-methods";
import { PaymentIcon } from "./PaymentIcon";
import { WhatsAppIcon } from "./MessagingIcons";
import { ProductMedia } from "./ProductMedia";
import type { Product } from "../_data/products";
import { calculateBasket } from "@/lib/pricing";
import { formatPrice } from "@/lib/format";
import { copy, fill } from "@/dictionaries";
import { CALLING_CODES, countryFlag } from "../_data/calling-codes";
import styles from "./CheckoutFlow.module.css";

function ContactMethodIcon({ method }: { method: Details["preferredContact"] }) {
  if (method === "whatsapp") return <WhatsAppIcon size={17} />;
  if (method === "email") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><path d="m4.5 7 7.5 5.5L19.5 7"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.5 10 7.8 8.2 10a15.5 15.5 0 0 0 5.8 5.8l2.2-1.8 4.3 2.8-.8 3.2c-.25.9-1.1 1.5-2 1.4C10 20.5 3.5 14 2.6 6.3c-.1-.9.5-1.75 1.4-2z"/></svg>;
}

/**
 * Checkout — details, payment method, review.
 *
 * ── WHAT THIS DOES AND DOES NOT DO ───────────────────────────────────────────
 *
 * Website checkout is crypto-only. "Place order" submits the order for the
 * crypto payment flow; iDEAL, Bancontact and bank transfer are arranged only
 * after the cart is sent by WhatsApp or email.
 *
 * A checkout that displayed card fields and a "Pay now" button would be
 * pretending to take money it cannot take — which is worse than having no
 * checkout at all, because the customer believes they have paid.
 *
 * ── NO ACCOUNT ───────────────────────────────────────────────────────────────
 *
 * Guest only, by design, and said out loud at the top. There is no sign-in
 * anywhere in this codebase and nothing here creates one. The fields asked for
 * are the ones needed to deliver an order and confirm it — nothing else.
 *
 * ── THREE STEPS, ONE PAGE ────────────────────────────────────────────────────
 *
 * Steps are local state rather than routes, so going back never re-fetches and
 * never loses what was typed. The basket itself stays in localStorage until the
 * order is actually accepted; clearing it earlier would lose the order if the
 * submit failed.
 */

type Step = "details" | "payment" | "review";

type Details = {
  name: string;
  email: string;
  dialCode: string;
  phone: string;
  preferredContact: "whatsapp" | "email" | "phone";
  address: string;
  postcode: string;
  city: string;
  country: string;
  notes: string;
};

const EMPTY_DETAILS: Details = {
  name: "",
  email: "",
  dialCode: "NL|+31",
  phone: "",
  preferredContact: "whatsapp",
  address: "",
  postcode: "",
  city: "",
  country: "",
  notes: "",
};

/** Same conservative check as the stock alert, and for the same reason. */
function plausibleEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(value);
}

export function CheckoutFlow({
  catalogue,
  configured,
}: {
  catalogue: Product[];
  /** Read on the server so the notice is in the HTML, not added afterwards. */
  configured: boolean;
}) {
  const entries = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot,
  );

  const [step, setStep] = useState<Step>("details");
  const [details, setDetails] = useState<Details>(EMPTY_DETAILS);
  const [payment, setPayment] = useState<string>("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const resolved = entries
    .map((entry) => {
      const product = catalogue.find((p) => p.slug === entry.slug);
      return product ? { product, quantity: entry.quantity } : undefined;
    })
    .filter((row): row is { product: Product; quantity: number } => !!row);

  if (done) {
    return (
      <div className="card max-w-xl">
        <h2 className="text-2xl">{copy.checkout.doneHeading}</h2>
        <p className="mt-3" style={{ color: "var(--text-muted)" }}>
          {copy.checkout.doneBody}
        </p>
        <p className="mt-3 text-sm" style={{ color: "var(--text-subtle)" }}>
          {copy.checkout.doneReference}
        </p>
        <Link href="/products" className="btn btn-primary mt-6">
          {copy.checkout.doneBrowse}
        </Link>
      </div>
    );
  }

  if (resolved.length === 0) {
    return (
      <>
        <EmptyState title={copy.cart.emptyTitle} body={copy.cart.emptyBody} />
        <div className="mt-8">
          <Link href="/products" className="btn btn-primary">
            {copy.cart.browseProducts}
          </Link>
        </div>
      </>
    );
  }

  const totals = calculateBasket(resolved);
  const selectedCallingCountry = CALLING_CODES.find(
    (country) => `${country.iso}|${country.dial}` === details.dialCode,
  ) ?? CALLING_CODES.find((country) => country.iso === "NL")!;

  function set(field: keyof Details, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
  }

  function validateDetails(): string {
    const required: [keyof Details, string][] = [
      ["name", copy.checkout.nameLabel],
      ["email", copy.checkout.emailLabel],
      ["address", copy.checkout.addressLabel],
      ["postcode", copy.checkout.postcodeLabel],
      ["city", copy.checkout.cityLabel],
      ["country", copy.checkout.countryLabel],
    ];
    for (const [field, label] of required) {
      if (details[field].trim() === "") {
        return fill(copy.checkout.errorRequired, { field: label.toLowerCase() });
      }
    }
    if (!plausibleEmail(details.email.trim())) return copy.checkout.errorEmail;
    return "";
  }

  function goToPayment() {
    const message = validateDetails();
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setStep("payment");
  }

  function goToReview() {
    if (!payment) {
      setError(copy.checkout.errorPayment);
      return;
    }
    setError("");
    setStep("review");
  }

  async function placeOrder() {
    setSending(true);
    setError("");

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          details,
          payment,
          lines: totals.lines.map((line) => ({
            slug: line.product.slug,
            name: line.product.name,
            sku: line.product.sku,
            quantity: line.quantity,
            freeQuantity: line.freeQuantity,
            lineTotalMinor: line.lineTotalMinor,
          })),
          subtotalMinor: totals.subtotalMinor,
          discountMinor: totals.discountMinor,
          totalMinor: totals.totalMinor,
          freeDelivery: totals.qualifiesForFreeDelivery,
        }),
      });

      const result = (await response.json()) as { ok: boolean };
      if (!result.ok) {
        setError(copy.checkout.errorSending);
        setSending(false);
        return;
      }

      // Only now. Clearing before the order is accepted loses it if the
      // request fails, and the customer has nothing left to retry with.
      clearCart();
      setDone(true);
    } catch {
      setError(copy.checkout.errorSending);
      setSending(false);
    }
  }

  function field(field: keyof Details, label: string, autoComplete: string, required = true, wide = false) {
    return <div className={wide ? styles.wideField : undefined}><label className="field-label" htmlFor={`co-${field}`}>{label}{required ? <span className={styles.required}> *</span> : null}</label><div className="field-shell"><input id={`co-${field}`} type={field === "email" ? "email" : field === "phone" ? "tel" : "text"} autoComplete={autoComplete} required={required} value={details[field]} onChange={(e) => set(field, e.target.value)} /></div></div>;
  }

  return (
    <>
    <div className={styles.layout}>
      <div className={styles.main}>
        {/* Progress. Plain text rather than a decorative bar: it says which of
            three steps you are on, which is the only thing a progress
            indicator is for. */}
        <ol className={styles.steps} aria-label={copy.checkout.title}>
          {(
            [
              ["details", copy.checkout.steps.details],
              ["payment", copy.checkout.steps.payment],
              ["review", copy.checkout.steps.review],
            ] as const
          ).map(([key, label], index) => (
            <li
              key={key}
              className={step === key ? styles.activeStep : undefined}
              aria-current={step === key ? "step" : undefined}
            >
              <span>{index + 1}</span>{label}
            </li>
          ))}
        </ol>

        <div className={styles.guestNote}>
          <p className="font-semibold">{copy.checkout.noAccount}</p>
          <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
            {copy.checkout.noAccountBody}
          </p>
        </div>

        {!configured ? (
          <p className="notice mt-6">{copy.checkout.notConfigured}</p>
        ) : null}

        {step === "details" ? (
          <section className={styles.formSection}>
            <div className={styles.detailGroup}><div className={styles.groupHeading}><span>1</span><div><h2>Contact information</h2><p>We’ll use this information to contact you about your order.</p></div></div><div className={styles.fields}>
              {field("name", copy.checkout.nameLabel, "name")}{field("email", copy.checkout.emailLabel, "email")}
              <div>
                <label className="field-label" htmlFor="co-phone">Phone / WhatsApp <span className={styles.required}>*</span></label>
                <div className={styles.phoneControl}>
                  <div className={styles.dialCodeBox}>
                    <span className={styles.selectedDial} aria-hidden="true">{countryFlag(selectedCallingCountry.iso)} <b>{selectedCallingCountry.dial}</b><i>⌄</i></span>
                    <select aria-label="Country calling code" value={details.dialCode} onChange={(event) => set("dialCode", event.target.value)}>
                      {CALLING_CODES.map((country) => <option key={country.iso} value={`${country.iso}|${country.dial}`}>{countryFlag(country.iso)} {country.name} ({country.dial})</option>)}
                    </select>
                  </div>
                  <div className="field-shell"><input id="co-phone" type="tel" autoComplete="tel-national" required value={details.phone} placeholder="612 345 678" onChange={(event) => set("phone", event.target.value)} /></div>
                </div>
              </div>
              <fieldset className={styles.contactMethod}>
                <legend>Preferred contact method <span className={styles.required}>*</span></legend>
                <div>
                  {([['whatsapp','WhatsApp'],['email','Email'],['phone','Phone']] as const).map(([value,label]) => <label key={value} className={details.preferredContact === value ? styles.selectedContact : undefined}><input type="radio" name="preferred-contact" value={value} checked={details.preferredContact === value} onChange={() => set("preferredContact", value)} /><span><ContactMethodIcon method={value} /></span>{label}</label>)}
                </div>
              </fieldset>
            </div></div>
            <div className={styles.detailGroup}><div className={styles.groupHeading}><span>2</span><div><h2>Delivery details</h2><p>Where should we send your order?</p></div></div><div className={styles.fields}>{field("country", copy.checkout.countryLabel, "country-name")}{field("city", copy.checkout.cityLabel, "address-level2")}{field("address", copy.checkout.addressLabel, "street-address", true, true)}{field("postcode", copy.checkout.postcodeLabel, "postal-code")}</div></div>
            <div className={styles.detailGroup}><div className={styles.groupHeading}><span>3</span><div><h2>Additional information</h2><p>Add any notes or special requests for your order.</p></div></div><div className={styles.fields}>
              <div className={styles.wideField}>
                <label className="field-label" htmlFor="co-notes">
                  {copy.checkout.notesLabel}
                </label>
                <div className="field-shell">
                  <textarea
                    id="co-notes"
                    rows={3}
                    value={details.notes}
                    onChange={(e) => set("notes", e.target.value)}
                  />
                </div>
              </div>
            </div></div>

            <section className={styles.formAssurances}><div><span>♢</span><p><strong>Secure &amp; private</strong><small>Your details are protected.</small></p></div><div><span>◷</span><p><strong>Clear response</strong><small>Helpful order updates.</small></p></div><div><span>▣</span><p><strong>Discreet packaging</strong><small>Plain and secure.</small></p></div><div><span>♧</span><p><strong>Expert support</strong><small>Here when you need help.</small></p></div></section>

            {error ? (
              <p
                className="mt-5 text-sm"
                role="alert"
                style={{ color: "var(--stock-out)" }}
              >
                {error}
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={goToPayment}
                className="btn btn-primary"
              >
                {copy.checkout.continue}
              </button>
              <Link href="/cart" className="btn btn-ghost">
                {copy.checkout.back}
              </Link>
            </div>
          </section>
        ) : null}

        {step === "payment" ? (
          <section className={styles.formSection}>
            <h2><span>2</span>{copy.checkout.paymentHeading}</h2>
            <p
              className="prose-measure mt-2 text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              {copy.checkout.paymentLead}
            </p>

            {/*
             * One row per method, in a panel — the shape swiss's reference
             * shows. Each row is the whole target: the label wraps the radio,
             * so a tap anywhere along it selects, which on a phone is the
             * difference between a control that works and one that has to be
             * aimed at.
             *
             * The marks sit hard right, where a payment row always puts them,
             * and they are the reason the row is worth having over a plain
             * list — "Crypto" is a word, three coins are a recognition.
             */}
            <fieldset className="mt-6">
              <legend className="sr-only">{copy.checkout.paymentHeading}</legend>
              <div className="method-list">
                {ONLINE_PAYMENT_METHODS.map((method) => (
                  <label
                    key={method.key}
                    className="method-row"
                    data-selected={payment === method.key ? "true" : undefined}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.key}
                      checked={payment === method.key}
                      onChange={() => setPayment(method.key)}
                      style={{ accentColor: "var(--accent)" }}
                    />

                    <span className="method-row-text">
                      <span className="font-semibold">{method.label}</span>
                      {method.note ? (
                        <span
                          className="text-sm"
                          style={{ color: "var(--text-subtle)" }}
                        >
                          {method.note}
                        </span>
                      ) : null}
                    </span>

                    <span
                      className="method-row-mark"
                      aria-hidden="true"
                      style={{
                        color:
                          method.glyph === "chat"
                            ? "var(--brand-whatsapp)"
                            : "var(--accent)",
                      }}
                    >
                      <PaymentIcon glyph={method.glyph} size={24} />
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {error ? (
              <p
                className="mt-5 text-sm"
                role="alert"
                style={{ color: "var(--stock-out)" }}
              >
                {error}
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={goToReview}
                className="btn btn-primary"
              >
                {copy.checkout.continue}
              </button>
              <button
                type="button"
                onClick={() => setStep("details")}
                className="btn btn-ghost"
              >
                {copy.checkout.back}
              </button>
            </div>
          </section>
        ) : null}

        {step === "review" ? (
          <section className={styles.formSection}>
            <h2><span>3</span>{copy.checkout.reviewHeading}</h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="card">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base">{copy.checkout.reviewDetails}</h3>
                  <button
                    type="button"
                    onClick={() => setStep("details")}
                    className="link-quiet text-sm"
                  >
                    {copy.checkout.edit}
                  </button>
                </div>
                <p
                  className="mt-3 text-sm"
                  style={{ color: "var(--text-muted)" }}
                >
                  {details.name}
                  <br />
                  {details.address}
                  <br />
                  {details.postcode} {details.city}
                  <br />
                  {details.country}
                  <br />
                  {details.email}
                  {details.phone ? (
                    <>
                      <br />
                      {details.phone}
                    </>
                  ) : null}
                </p>
              </div>

              <div className="card">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base">{copy.checkout.reviewPayment}</h3>
                  <button
                    type="button"
                    onClick={() => setStep("payment")}
                    className="link-quiet text-sm"
                  >
                    {copy.checkout.edit}
                  </button>
                </div>
                <p
                  className="mt-3 text-sm"
                  style={{ color: "var(--text-muted)" }}
                >
                  {paymentLabel(payment)}
                </p>
              </div>
            </div>

            <ul className="mt-6 flex flex-col gap-3">
              {totals.lines.map((line) => (
                <li
                  key={line.product.slug}
                  className="flex items-baseline justify-between gap-4 text-sm"
                >
                  <span className="min-w-0">
                    {line.quantity}× {line.product.name}
                    {line.freeQuantity > 0 ? (
                      <span style={{ color: "var(--accent)" }}>
                        {" "}
                        +{line.freeQuantity} free
                      </span>
                    ) : null}
                  </span>
                  <span className="shrink-0 font-medium">
                    {formatPrice(line.lineTotalMinor)}
                  </span>
                </li>
              ))}
            </ul>

            {error ? (
              <p
                className="mt-5 text-sm"
                role="alert"
                style={{ color: "var(--stock-out)" }}
              >
                {error}
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={placeOrder}
                disabled={sending || !configured}
                className="btn btn-primary"
              >
                {sending ? copy.checkout.placing : copy.checkout.placeOrder}
              </button>
              <button
                type="button"
                onClick={() => setStep("payment")}
                className="btn btn-ghost"
              >
                {copy.checkout.back}
              </button>
            </div>
          </section>
        ) : null}
      </div>

      {/*
       * The money, first on a phone and beside the form on a desktop.
       *
       * `order-first` is the whole point: stacked, this column would otherwise
       * fall below the form, so somebody choosing how to pay would be doing it
       * without the total on screen. swiss's reference puts the order overview
       * above the payment choice, and it is right — the number is the thing
       * being agreed to.
       */}
      <aside className={styles.sidebar}>
        <section className={styles.orderCard}><div className={styles.orderTitle}><h2>{copy.cart.summaryHeading}</h2><span>{totals.lines.length} items</span></div>
          <ul>{totals.lines.map((line)=><li key={line.product.slug}><div className={styles.thumb}><ProductMedia product={line.product} /></div><p><strong>{line.product.name}</strong><small>{line.quantity} × {formatPrice(line.product.priceMinor ?? 0)}</small></p><b>{formatPrice(line.lineTotalMinor)}</b></li>)}</ul>
          <OrderSummary totals={totals} />
        </section>
        <section className={styles.offerCard}><h2>Current offers</h2><div><span>♙</span><p><strong>Buy 4 boxes, get 1 free</strong><small>Eligible products update automatically</small></p><b>›</b></div><div><span>▱</span><p><strong>Free delivery over €500</strong><small>Progress is shown in your summary</small></p><b>›</b></div></section>
        <section className={styles.paymentCard}><h2>Website payment</h2><div className={styles.cryptoOption}><span className={styles.cryptoMark}><PaymentIcon glyph="coin" size={26} /></span><p><strong>Crypto</strong><small>BTC, ETH, USDT and 400+ more</small></p><span className={styles.onlineBadge}>Online</span></div><p>For iDEAL, Bancontact or bank transfer, send your cart from the cart page by WhatsApp or email.</p></section>
        <section className={styles.security}><span>♢</span><p><strong>Safe &amp; secure</strong><small>Your information is handled carefully throughout checkout.</small></p></section>
      </aside>
    </div>
    <section className={styles.paymentNotice}><div className={styles.paymentNoticeIntro}><span>◎</span><p><strong>How website payment works</strong><small>Checkout on this website is available for crypto. We confirm stock and the final delivery total before providing the secure crypto payment instructions.</small></p></div><ul><li>Crypto is the only website payment</li><li>Stock and delivery are confirmed first</li><li>Other methods use WhatsApp or email</li><li>Your details stay private</li></ul></section>
    <section className={styles.submitBand}><div><span>➤</span><p><strong>{step === "review" ? "Ready to submit your order?" : "Ready to review your order?"}</strong><small>{step === "details" ? "Complete your details, then continue to crypto payment and review." : step === "payment" ? "Select crypto payment, then review every detail before submitting." : "Review your details and send your crypto checkout request securely."}</small></p></div>{step === "details" ? <button type="button" onClick={goToPayment}>Continue to crypto payment →</button> : step === "payment" ? <button type="button" onClick={goToReview}>Review order →</button> : <button type="button" onClick={placeOrder} disabled={sending || !configured}>{sending ? copy.checkout.placing : "Submit crypto order →"}</button>}<small>♙ Your information is used only to process this order.</small></section>
    </>
  );
}
