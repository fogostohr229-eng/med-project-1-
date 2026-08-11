import Link from "next/link";
import { heroOffers, FREE_DELIVERY_THRESHOLD_MINOR } from "../_data/offers";
import { formatPrice } from "@/lib/format";
import { fill } from "@/dictionaries";

/**
 * The offers strip in the hero.
 *
 * ── WHY THIS IS NOT A JAVASCRIPT CAROUSEL ────────────────────────────────────
 *
 * The usual auto-rotating carousel hides every slide but one and swaps them
 * with a timer. Three things go wrong with that, and all three matter here:
 * a visitor whose JavaScript has not run sees one slide or none; a crawler
 * indexes whichever slide happened to be first; and an offer that rotates away
 * after four seconds is an offer half the visitors never read.
 *
 * Every offer is in the HTML and all of it is readable. On a wide screen they
 * sit side by side; on a phone they stack.
 *
 * ── WHY THEY STACK RATHER THAN SWIPE ─────────────────────────────────────────
 *
 * This was a scroll-snap row, on the reasoning that swiping is the gesture
 * people use on a phone. Looked at, it was the chip lesson from §1a for the
 * third time: the second card was sliced down the middle at the right edge of
 * the screen, mid-word, and a sliced card reads as a broken layout rather than
 * as an invitation to swipe. Nobody swipes something they think is broken.
 *
 * Stacking costs a little height and shows both offers whole. Note that
 * `.scroll-x` is gone with it — `/layout-check` deliberately skips anything
 * inside one, so the row was exempt from the very measurement that would have
 * caught this.
 *
 * It also needs no `prefers-reduced-motion` handling, because nothing moves on
 * its own (§13b).
 *
 * The free-delivery threshold is formatted from the same constant the basket
 * calculates with, so the banner cannot advertise a figure the arithmetic does
 * not honour.
 */
export function OfferCarousel() {
  return (
    <div className="offer-rail">
      <ul className="flex flex-wrap gap-3">
        {heroOffers.map((offer) => (
          <li key={offer.id} className="offer-slide">
            <Link href={offer.href} className="card offer-card">
              <p className="text-base font-semibold">
                {fill(offer.title, {
                  threshold: formatPrice(FREE_DELIVERY_THRESHOLD_MINOR),
                })}
              </p>
              <p
                className="mt-2 text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                {offer.body}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
