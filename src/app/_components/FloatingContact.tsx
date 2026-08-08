import { isTodo, siteFacts } from "@/lib/site-facts";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";

/**
 * Floating WhatsApp and Signal buttons.
 *
 * ⚠️ Each button only renders once its number is set in site-facts. A button
 * built on a guessed number would send a customer's message to whoever actually
 * owns it, so an absent number means an absent button. To switch these on, put
 * the real numbers in `siteFacts.contact.whatsapp` / `.signal` — nothing else
 * needs changing.
 *
 * On a pointer device the label slides out on hover, so the button reads as a
 * sentence rather than a mystery circle. On a phone there is no hover, so it
 * stays a circle and the icon carries it — which is what people already
 * recognise.
 *
 * Icons are inline SVG — no external request, so nothing here can be blocked
 * by a content-security policy or slow down first paint.
 */

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.15h-.01c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23z" />
  </svg>
);

const SignalIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M12 1.5a10.5 10.5 0 0 0-9.19 15.58l-1.26 4.2a.75.75 0 0 0 .93.93l4.2-1.26A10.5 10.5 0 1 0 12 1.5zm0 1.8a8.7 8.7 0 1 1-4.4 16.2.9.9 0 0 0-.71-.09l-3.02.9.9-3.02a.9.9 0 0 0-.08-.71A8.7 8.7 0 0 1 12 3.3z" />
    <circle cx="12" cy="12" r="4.6" />
  </svg>
);

export function FloatingContact({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { whatsapp, signal } = siteFacts.contact;
  const hasWhatsApp = !isTodo(whatsapp);
  const hasSignal = !isTodo(signal);

  if (!hasWhatsApp && !hasSignal) return null;

  return (
    <div
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
      // Keeps the buttons clear of the iOS home indicator.
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {hasWhatsApp ? (
        <a
          href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="float-btn"
        >
          <span
            className="grid place-items-center"
            style={{ width: "3.25rem", color: "var(--brand-whatsapp)" }}
          >
            <WhatsAppIcon />
          </span>
          {/* aria-hidden because the link's accessible name already comes from
              the sr-only text below — without it the label is announced twice
              on a pointer device and not at all on a phone. */}
          <span className="float-btn-label" aria-hidden="true">
            {dict.contact.whatsapp}
          </span>
          <span className="sr-only">{dict.contact.whatsapp}</span>
        </a>
      ) : null}

      {hasSignal ? (
        <a
          href={`https://signal.me/#p/${signal.replace(/[^\d+]/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="float-btn"
        >
          <span
            className="grid place-items-center"
            style={{ width: "3.25rem", color: "var(--brand-signal)" }}
          >
            <SignalIcon />
          </span>
          <span className="float-btn-label" aria-hidden="true">
            {dict.contact.signal}
          </span>
          <span className="sr-only">{dict.contact.signal}</span>
        </a>
      ) : null}
    </div>
  );
}
