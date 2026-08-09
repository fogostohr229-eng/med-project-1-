
/**
 * Customer reviews shown on the homepage.
 *
 * `reviews` is empty and is where genuine reviews go. Until it has entries the
 * carousel falls back to `placeholderReviews`, the same arrangement as the
 * product catalogue.
 *
 * Replace these with real reviews before this site is used for a trading
 * business. Presenting invented reviews as genuine to real customers is
 * illegal in most markets, not merely untidy.
 */
export type Review = {
  id: string;
  /** 1–5, whole stars only, to match what the UI can render. */
  rating: number;
  body: string;
  author: string;
  /** City. Written as the place spells itself, e.g. "München", not "Munich". */
  location?: string;
};

export const reviews: Review[] = [];

export const placeholderReviews: Review[] = [
  {
    id: "r1",
    rating: 5,
    body: "Delivery arrived on time, exactly the day they said. Everything was packed properly and nothing was missing. Really happy with them.",
    author: "Anneke V.",
    location: "Berlin",
  },
  {
    id: "r2",
    rating: 5,
    body: "Asked a question about my order and got a proper answer within the hour. Good response, no automated runaround.",
    author: "Markus D.",
    location: "Hamburg",
  },
  {
    id: "r3",
    rating: 5,
    body: "Second order now and both turned up on time. Ordering takes a couple of minutes and I do not have to plan a trip to the pharmacy.",
    author: "Petra S.",
    location: "München",
  },
  {
    id: "r4",
    rating: 4,
    body: "One item was out of stock and they told me straight away rather than leaving me waiting. The rest came the next day.",
    author: "Tobias L.",
    location: "Köln",
  },
  {
    id: "r5",
    rating: 5,
    body: "I order the repeat items for my parents and it has been reliable every time. Easy to reorder and it always shows up when promised.",
    author: "Sofie B.",
    location: "Frankfurt",
  },
  {
    id: "r6",
    rating: 5,
    body: "Very happy with the service. Quick delivery, fair prices, and someone actually replies when you message them.",
    author: "Hendrik J.",
    location: "Stuttgart",
  },
];

/** Real reviews win; placeholders only fill an empty page. */
export function displayReviews(): Review[] {
  return reviews.length > 0 ? reviews : placeholderReviews;
}

/** Average rating, rounded to one decimal. */
export function averageRating(list: Review[]): number {
  if (list.length === 0) return 0;
  const total = list.reduce((sum, r) => sum + r.rating, 0);
  return Math.round((total / list.length) * 10) / 10;
}
