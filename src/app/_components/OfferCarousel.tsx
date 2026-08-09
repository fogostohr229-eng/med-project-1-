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
 * This is a scroll-snap row instead. Every offer is in the HTML, all of it is
 * readable, and on a phone it swipes — which is the gesture people actually
 * use. On a wide screen the offers simply sit side by side, because there is
 * room and sliding them would be decoration pretending to be a feature.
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
    <div className="scroll-x offer-rail -mx-1 px-1 pb-1">
      <ul className="flex gap-3">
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
