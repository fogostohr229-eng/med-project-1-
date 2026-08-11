/**
 * The Bitcoin, Ethereum and Tether marks.
 *
 * ── WHY THESE TWO ARE DRAWN WHEN VISA IS NOT ─────────────────────────────────
 *
 * §8a bars drawing somebody else's trust mark, and the reason it gives is
 * specific: a scheme's badge is a statement that *this merchant has been
 * accepted by that scheme*. Visa, Mastercard, Maestro, Google Pay, iDEAL and
 * Bancontact all work that way — there is a body that accepts merchants, it
 * issues the artwork on acceptance, and showing the badge without acceptance
 * claims a relationship that does not exist.
 *
 * Bitcoin and Ethereum have no such body. There is no organisation that admits
 * merchants, none that could withhold the mark, and so no relationship for the
 * mark to misstate. Both were put out for free use — the Bitcoin logo into the
 * public domain, the Ethereum mark under the Foundation's open terms. Drawing
 * them says "this currency", exactly as the word "Bitcoin" does.
 *
 * So the test §8a is really applying, written out properly:
 *
 *   Does the mark certify something about US? Then we may not draw it until it
 *   is true. Does it merely name a thing? Then it is a picture of a noun.
 *
 * ── TETHER, WHICH THIS FILE FIRST GOT WRONG ──────────────────────────────────
 *
 * USDT was held back at first on the grounds that a company owns the artwork.
 * That reasoning does not survive being written down next to the paragraph
 * above. Naming a thing you genuinely accept, with its own mark, is nominative
 * use — it is the same act as the word "USDT", which the copy has said all
 * along. What actually barred Visa was never the ownership of the picture but
 * the falsity underneath it: the site cannot process a Visa payment, so its
 * badge would claim an acceptance that does not exist. Crypto has no such gap.
 * A wallet address needs nobody's permission, so "we take USDT" is swiss's own
 * claim to make, exactly like "we take a bank transfer".
 *
 * The three drawn here are the three the copy names. The other four hundred
 * stay as words, because a row of forty coins is a worse design, not a legal
 * problem.
 *
 * Colours are the currencies' own and are declared here rather than in the
 * token file for the same reason WhatsApp green is (§7): they are outside
 * brands, used for nothing else on the site.
 */

const BITCOIN = "#f7931a";
const ETHEREUM = "#627eea";
const TETHER = "#26a17b";

export const BitcoinIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="12" cy="12" r="11" fill={BITCOIN} />
    {/* The ₿: a B whose two strokes carry on above and below it. */}
    <g fill="#ffffff">
      <rect x="10.4" y="3.6" width="1.6" height="3.2" rx="0.5" />
      <rect x="13.1" y="3.6" width="1.6" height="3.2" rx="0.5" />
      <rect x="10.4" y="17.2" width="1.6" height="3.2" rx="0.5" />
      <rect x="13.1" y="17.2" width="1.6" height="3.2" rx="0.5" />
      <path d="M7.8 6.2h5.9a2.7 2.7 0 0 1 0 5.4H7.8zm2.4 2.1v1.2h3.3a.6.6 0 0 0 0-1.2z" />
      <path d="M7.8 12.4h6.4a2.7 2.7 0 0 1 0 5.4H7.8zm2.4 2.1v1.2h3.8a.6.6 0 0 0 0-1.2z" />
      <rect x="7.8" y="6.2" width="2.4" height="11.6" />
    </g>
  </svg>
);

export const EthereumIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="12" cy="12" r="11" fill={ETHEREUM} />
    {/* The diamond, in the four facets the mark is always drawn with. The
        opacities are the mark's own — flattening them to one white shape
        loses the fold down the middle and it stops reading as Ethereum. */}
    <g fill="#ffffff">
      <path d="M12 4.2 7.3 12l4.7 2.8z" opacity="0.6" />
      <path d="M12 4.2V14.8l4.7-2.8z" opacity="0.95" />
      <path d="M12 15.8 7.3 13l4.7 6.8z" opacity="0.6" />
      <path d="M12 19.8V15.8l4.7-2.8z" opacity="0.95" />
    </g>
  </svg>
);

export const TetherIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="12" cy="12" r="11" fill={TETHER} />
    {/* The ₮: a T whose stem is crossed, over the flattened ellipse the mark
        always sets it on. */}
    <g fill="#ffffff">
      <path d="M6.1 6.4h11.8v2.7h-4.6v1.35h-2.6V9.1H6.1z" />
      <path d="M12.2 15.5c-3.1 0-5.6-.62-5.6-1.4s2.5-1.4 5.6-1.4 5.6.62 5.6 1.4-2.5 1.4-5.6 1.4zm0-3.85c-3.75 0-6.8.86-6.8 1.92s3.05 1.92 6.8 1.92 6.8-.86 6.8-1.92-3.05-1.92-6.8-1.92z" />
      <path d="M10.7 10.6h2.6v7.3h-2.6z" />
    </g>
  </svg>
);
