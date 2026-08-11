/**
 * The WhatsApp and Signal marks.
 *
 * These live here rather than inside `FloatingContact` because they are now
 * used in two places — the floating buttons and the payment row, where paying
 * over WhatsApp is one of the offered routes. Two copies of a path this long is
 * how the two quietly stop matching (§6).
 *
 * ── WHY THESE TWO ARE DRAWN AND THE CARD SCHEMES ARE NOT ─────────────────────
 *
 * §8a bars drawing somebody else's trust mark: a payment scheme's badge means
 * "this merchant has been accepted by us", and only the scheme can grant that.
 * A messaging app's mark says something different — it names the app a message
 * will open in, the same way a link says where it goes, and the site already
 * carries both marks on the contact buttons for exactly that reason.
 *
 * The line to hold: these say *how you will reach us*. They never appear beside
 * a claim that money can move through them on this site.
 *
 * Inline SVG — no external request, so nothing here can be blocked by a
 * content-security policy or hold up first paint.
 */

export const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.15h-.01c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23z" />
  </svg>
);

export const SignalIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M12 1.5a10.5 10.5 0 0 0-9.19 15.58l-1.26 4.2a.75.75 0 0 0 .93.93l4.2-1.26A10.5 10.5 0 1 0 12 1.5zm0 1.8a8.7 8.7 0 1 1-4.4 16.2.9.9 0 0 0-.71-.09l-3.02.9.9-3.02a.9.9 0 0 0-.08-.71A8.7 8.7 0 0 1 12 3.3z" />
    <circle cx="12" cy="12" r="4.6" />
  </svg>
);
