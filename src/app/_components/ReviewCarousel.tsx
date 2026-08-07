import { averageRating, displayReviews, type Review } from "../_data/reviews";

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

function Stars({ rating }: { rating: number }) {
  return (
    <p
      className="flex items-center gap-0.5"
      aria-label={`Rated ${rating} out of 5`}
    >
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
  duplicate,
}: {
  review: Review;
  duplicate?: boolean;
}) {
  return (
    <figure
      className="card flex w-[19rem] shrink-0 flex-col sm:w-[22rem]"
      aria-hidden={duplicate ? "true" : undefined}
      inert={duplicate ? true : undefined}
    >
      <Stars rating={review.rating} />

      <blockquote
        className="mt-3 text-sm"
        style={{ color: "var(--text-muted)" }}
      >
        {review.body}
      </blockquote>

      <figcaption
        className="mt-4 text-sm font-semibold"
        style={{ color: "var(--text)" }}
      >
        {review.author}
        {review.location ? (
          <span
            className="font-normal"
            style={{ color: "var(--text-subtle)" }}
          >
            {" · "}
            {review.location}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}

export function ReviewCarousel() {
  const list = displayReviews();
  if (list.length === 0) return null;

  const average = averageRating(list);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="border-t py-14"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
    >
      <div className="container-page">
        <h2 id="reviews-heading" className="text-2xl">
          What customers say
        </h2>
        <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
          {average} out of 5, based on {list.length}{" "}
          {list.length === 1 ? "review" : "reviews"}.
        </p>
      </div>

      <div className="marquee mt-8">
        <div className="marquee-track">
          {list.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}

          {/* Second pass makes the loop seamless. Every duplicate is a flat
              sibling — not wrapped — so the track is exactly twice the width of
              one pass and the -50% shift lands perfectly. Hidden from screen
              readers and from focus so each review is announced only once. */}
          {list.map((review) => (
            <ReviewCard key={`dup-${review.id}`} review={review} duplicate />
          ))}
        </div>
      </div>
    </section>
  );
}
