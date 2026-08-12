import { BitcoinIcon, EthereumIcon, TetherIcon, UsdcIcon, BnbIcon, SolanaIcon, XrpIcon } from "./CoinIcons";
import { WhatsAppIcon } from "./MessagingIcons";

/**
 * The glyph on a payment pill.
 *
 * ── WHAT THESE ARE, AND WHAT THEY DELIBERATELY ARE NOT ───────────────────────
 *
 * Most of these draw the KIND of payment — a card, a phone, a bank — in the
 * site's own line weight. None of those is a payment scheme's logo, and none
 * may ever become one.
 *
 * The exceptions are real marks and are allowed to be: the Bitcoin, Ethereum
 * and Tether coins (`CoinIcons`) and WhatsApp (`MessagingIcons`). None of them
 * certifies anything about this merchant, which is the whole of the test.
 *
 * swiss asked for logos here, and this is the part of that which can ship. The
 * Visa, Mastercard, Maestro, Google Pay, iDEAL and Bancontact marks are
 * licensed trust marks: they mean "this merchant has been accepted by us", and
 * each scheme issues the official artwork only once the merchant account
 * exists. Drawing a lookalike would put a certification on a pharmacy site that
 * nobody has granted — §8a, and the same fault as a counterfeit EU common logo.
 * The name still appears beside the glyph as plain text, which is a factual
 * reference to a scheme and has never been the problem.
 *
 * ── WHEN THE MERCHANT ACCOUNTS ARRIVE ────────────────────────────────────────
 *
 * Every scheme hands over official SVGs at that point. Drop each one into the
 * matching branch below, keep the 24×24 box, and nothing else on the site
 * changes — the pill, the row and the spacing are already sized for it.
 *
 * WhatsApp is the one real mark here, and it is the one the site is entitled to
 * draw: it names the app a conversation opens in, not a payment network that
 * has approved us. See `MessagingIcons`.
 */

export type PaymentGlyph =
  | "card"
  | "wallet"
  | "bank"
  | "coin"
  | "chat"
  | "link";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function PaymentIcon({
  glyph,
  size = 20,
}: {
  glyph: PaymentGlyph;
  /** Matches the 20px marks already used inside a `.pill` elsewhere. */
  size?: number;
}) {
  if (glyph === "chat") return <WhatsAppIcon size={size} />;

  /*
   * Crypto is the one entry that gets real marks rather than a drawn stand-in,
   * because no crypto has a body that accepts merchants, and so no badge here
   * can misstate a relationship — `CoinIcons` carries the full argument. They
   * overlap the way coins in a stack do, so three marks cost about the width
   * of one and a half.
   */
  if (glyph === "coin") {
    return (
      <span className="coin-stack">
        <BitcoinIcon size={size} />
        <EthereumIcon size={size} />
        <TetherIcon size={size} />
        <UsdcIcon size={size} />
        <BnbIcon size={size} />
        <SolanaIcon size={size} />
        <XrpIcon size={size} />
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      {/* A card: the rectangle and the magnetic stripe. The shape every card
          shares, which is exactly why it belongs to no scheme. */}
      {glyph === "card" ? (
        <g {...stroke}>
          <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
          <path d="M2.5 9.5h19" />
          <path d="M6 14.5h4" />
        </g>
      ) : null}

      {/* A phone with a contactless arc — how a wallet is used, not whose. */}
      {glyph === "wallet" ? (
        <g {...stroke}>
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M10.5 18.5h3" />
          <path d="M13.6 8.4a3.4 3.4 0 0 1 0 4.8" />
          <path d="M15.9 6.6a6.2 6.2 0 0 1 0 8.4" />
        </g>
      ) : null}

      {/* A bank: pediment and columns. The universal sign for a transfer. */}
      {glyph === "bank" ? (
        <g {...stroke}>
          <path d="M3 9.5 12 4l9 5.5" />
          <path d="M5.5 9.5v8M10 9.5v8M14 9.5v8M18.5 9.5v8" />
          <path d="M3.5 20.5h17" />
        </g>
      ) : null}

      {/* A link: what actually arrives by email when an order is confirmed. */}
      {glyph === "link" ? (
        <g {...stroke}>
          <path d="M10 13.8a3.6 3.6 0 0 0 5.2.3l2.6-2.6a3.6 3.6 0 0 0-5.1-5.1l-1.5 1.5" />
          <path d="M14 10.2a3.6 3.6 0 0 0-5.2-.3l-2.6 2.6a3.6 3.6 0 0 0 5.1 5.1l1.5-1.5" />
        </g>
      ) : null}
    </svg>
  );
}
