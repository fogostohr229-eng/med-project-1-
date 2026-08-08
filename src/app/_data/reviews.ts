import type { Localized } from "./products";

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
  body: Localized;
  /** Reviewer's display name — not translated. */
  author: string;
  /** City, not translated: German place names stay German in both versions. */
  location?: string;
};

export const reviews: Review[] = [];

export const placeholderReviews: Review[] = [
  {
    id: "r1",
    rating: 5,
    body: {
      en: "Delivery arrived on time, exactly the day they said. Everything was packed properly and nothing was missing. Really happy with them.",
      de: "Die Lieferung kam pünktlich, genau am angekündigten Tag. Alles war ordentlich verpackt und es hat nichts gefehlt. Wirklich sehr zufrieden.",
    },
    author: "Anneke V.",
    location: "Berlin",
  },
  {
    id: "r2",
    rating: 5,
    body: {
      en: "Asked a question about my order and got a proper answer within the hour. Good response, no automated runaround.",
      de: "Ich hatte eine Frage zu meiner Bestellung und bekam innerhalb einer Stunde eine richtige Antwort. Guter Service, kein automatisches Hin und Her.",
    },
    author: "Markus D.",
    location: "Hamburg",
  },
  {
    id: "r3",
    rating: 5,
    body: {
      en: "Second order now and both turned up on time. Ordering takes a couple of minutes and I do not have to plan a trip to the pharmacy.",
      de: "Jetzt schon die zweite Bestellung und beide kamen pünktlich an. Das Bestellen dauert zwei Minuten und ich muss keinen Weg zur Apotheke einplanen.",
    },
    author: "Petra S.",
    location: "München",
  },
  {
    id: "r4",
    rating: 4,
    body: {
      en: "One item was out of stock and they told me straight away rather than leaving me waiting. The rest came the next day.",
      de: "Ein Artikel war nicht vorrätig und man hat mir sofort Bescheid gegeben, statt mich warten zu lassen. Der Rest kam am nächsten Tag.",
    },
    author: "Tobias L.",
    location: "Köln",
  },
  {
    id: "r5",
    rating: 5,
    body: {
      en: "I order the repeat items for my parents and it has been reliable every time. Easy to reorder and it always shows up when promised.",
      de: "Ich bestelle die regelmäßigen Artikel für meine Eltern und es hat jedes Mal zuverlässig geklappt. Einfach nachzubestellen und immer pünktlich da.",
    },
    author: "Sofie B.",
    location: "Frankfurt",
  },
  {
    id: "r6",
    rating: 5,
    body: {
      en: "Very happy with the service. Quick delivery, fair prices, and someone actually replies when you message them.",
      de: "Sehr zufrieden mit dem Service. Schnelle Lieferung, faire Preise, und es antwortet tatsächlich jemand, wenn man schreibt.",
    },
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
