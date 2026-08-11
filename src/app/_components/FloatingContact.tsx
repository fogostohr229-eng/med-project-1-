import { isTodo, siteFacts } from "@/lib/site-facts";
import { copy } from "@/dictionaries";
import { SignalIcon, WhatsAppIcon } from "./MessagingIcons";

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
 * The two marks live in `MessagingIcons` — the payment row uses the WhatsApp
 * one too, and a path this long copied twice is how two copies drift apart.
 */


export function FloatingContact() {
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
            {copy.contact.whatsapp}
          </span>
          <span className="sr-only">{copy.contact.whatsapp}</span>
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
            {copy.contact.signal}
          </span>
          <span className="sr-only">{copy.contact.signal}</span>
        </a>
      ) : null}
    </div>
  );
}
