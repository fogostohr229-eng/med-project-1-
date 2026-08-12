import type { PaymentGlyph } from "../_components/PaymentIcon";
import { copy } from "@/dictionaries";

/**
 * The ways to pay, in the order they are offered.
 *
 * ONE list. The homepage strip and the checkout both read it, so a method
 * cannot be advertised on the front page and then be missing from the radio
 * list at the moment somebody tries to choose it — which is exactly what was
 * about to happen: the two had been written out separately, and bank transfer
 * and WhatsApp had already been added to one and not the other.
 *
 * Order matters and is not alphabetical. The two at the end are the two that
 * work today without a merchant account (§8a), and they sit last because the
 * eye finishes there — a customer who has read past the schemes lands on the
 * two that can actually complete.
 */

export type PaymentMethod = {
  /** Stored on the order and shown back on the review step. */
  key: string;
  label: string;
  /** The smaller line beside the name. Optional. */
  note?: string;
  glyph: PaymentGlyph;
};

export const PAYMENT_METHODS: readonly PaymentMethod[] = [
  { key: "ideal", label: copy.payments.ideal, glyph: "bank" },
  { key: "bancontact", label: copy.payments.bancontact, glyph: "card" },
  {
    key: "crypto",
    label: copy.payments.crypto,
    note: copy.payments.cryptoNote,
    glyph: "coin",
  },
  {
    key: "bank-transfer",
    label: copy.payments.bankTransfer,
    note: copy.payments.bankTransferNote,
    glyph: "bank",
  },
  {
    key: "whatsapp",
    label: copy.payments.whatsapp,
    note: copy.payments.whatsappNote,
    glyph: "chat",
  },
];

/** Crypto is the only method completed through the website checkout. */
export const ONLINE_PAYMENT_METHODS: readonly PaymentMethod[] =
  PAYMENT_METHODS.filter((method) => method.key === "crypto");

/** The label to show back on the review step, for a stored key. */
export function paymentLabel(key: string): string | undefined {
  return PAYMENT_METHODS.find((method) => method.key === key)?.label;
}
