import { averageRating, displayReviews, type Review } from "../_data/reviews";
import { getDictionary, fill } from "@/dictionaries";
import { localeTags, type Locale } from "@/lib/i18n";

/**
 * Continuously scrolling review row.
 *
 * Pure CSS — no JavaScript, so it costs nothing and cannot break hydration.
 * The list is rendered twice and the track shifts exactly -50%, which lands on
 * an identical frame and makes the loop seamless.
 *
 * It pauses on hover and on keyboard focus, so nobody has to chase a moving
 * card to read it, and under `prefers-reduced-motion` it stops completely and
 * becomes an ordinary horizontal scroller.
 */

function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <p className="flex items-center gap-0.5" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          width="15"
          height="15"
          aria-hidden="true"
          fill={i < rating ? "var(--accent)" : "var(--border-strong)"}
        >
          <path d="M10 1.5l2.6 5.3 5.9.85-4.25 4.15 1 5.85L10 14.9l-5.25 2.75 1-5.85L1.5 7.65l5.9-.85z" />
        </svg>
      ))}
    </p>
  );
}

function ReviewCard({
  review,
  locale,
  ratedLabel,
  duplicate,
}: {
  review: Review;
  locale: Locale;
  ratedLabel: string;
  duplicate?: boolean;
}) {
  return (
    <figure
      className="card flex w-[19rem] shrink-0 flex-col sm:w-[22rem]"
      aria-hidden={duplicate ? "true" : undefined}
      inert={duplicate ? true : undefined}
    >
      <Stars rating={review.rating} label={ratedLabel} />

      <blockquote className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>
        {review.body[locale]}
      </blockquote>

      <figcaption
        className="mt-4 text-sm font-semibold"
        style={{ color: "var(--text)" }}
      >
        {review.author}
        {review.location ? (
          <span className="font-normal" style={{ color: "var(--text-subtle)" }}>
            {" · "}
            {review.location}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}

export function ReviewCarousel({ locale }: { locale: Locale }) {
  const list = displayReviews();
  if (list.length === 0) return null;

  const dict = getDictionary(locale);
  // Formatted for the locale, so German shows 4,8 rather than 4.8.
  const average = new Intl.NumberFormat(localeTags[locale], {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(averageRating(list));

  return (
    <section
      aria-labelledby="reviews-heading"
      // Only a top border, not the full `.section-band`: the footer below
      // draws its own top border, and two hairlines of the same colour meeting
      // would read as one thick 2px line.
      className="section-y border-t"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
    >
      <div className="container-page">
        <h2 id="reviews-heading" className="text-2xl">
          {dict.reviews.heading}
        </h2>
        <p className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>
          {fill(dict.reviews.summary, {
            rating: average,
            count: list.length,
          })}
        </p>
      </div>

      <div className="marquee mt-10">
        <div className="marquee-track">
          {list.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              locale={locale}
              ratedLabel={fill(dict.reviews.ratedLabel, {
                rating: review.rating,
              })}
            />
          ))}

          {/* Second pass makes the loop seamless. Every duplicate is a flat
              sibling — not wrapped — so the track is exactly twice the width of
              one pass and the -50% shift lands perfectly. Hidden from screen
              readers and from focus so each review is announced only once. */}
          {list.map((review) => (
            <ReviewCard
              key={`dup-${review.id}`}
              review={review}
              locale={locale}
              ratedLabel={fill(dict.reviews.ratedLabel, {
                rating: review.rating,
              })}
              duplicate
            />
          ))}
        </div>
      </div>
    </section>
  );
}
