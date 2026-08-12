import type { Post, PostCategoryKey } from "./posts";

/**
 * Placeholder blog posts.
 *
 * ── WHY THESE ARE ABOUT THE SITE, NOT ABOUT HEALTH ───────────────────────────
 *
 * A blog on a site that sells medicine is read as advice whether or not it
 * calls itself advice, and Google holds it to a higher standard for exactly
 * that reason. So no post here tells anyone what to take, what a symptom means,
 * or what will help them — that copy has to be written by a person, reviewed by
 * a pharmacist, and signed.
 *
 * What these DO cover is verifiable from the code and the packaging: how the
 * catalogue is organised, how to read a strength line, how to read a pack,
 * what an article number is, what the site stores. Every sentence is
 * checkable, which is the same rule the FAQ follows (§14).
 *
 * That is not a compromise for the demo — it is what the real blog should open
 * with. "How our catalogue is organised" is a page only this business can
 * write, and it competes with nobody.
 *
 * Real posts go in `posts.ts`. When that file has entries this one stops being
 * used and can be deleted.
 */

const post = (
  slug: string,
  title: string,
  excerpt: string,
  publishedAt: string,
  category: PostCategoryKey,
  readingMinutes: number,
  body: string[],
): Post => ({
  slug,
  title,
  excerpt,
  publishedAt,
  author: "The MediMarket team",
  category,
  readingMinutes,
  body,
});

export const placeholderPosts: Post[] = [
  post(
    "how-the-catalogue-is-organised",
    "How our catalogue is organised",
    "Why the shelves are grouped the way they are, and the fastest route to what you came for.",
    "2026-08-08",
    "product-guide",
    5,
    [
      "The catalogue is grouped by what a product is for rather than by the company that makes it. Someone looking for something usually knows the problem, not the manufacturer, so the sections are named after the problem.",
      "Every section has its own address. That means a link to a section is a link you can send to somebody, and it opens exactly where you expect rather than at the top of a long page.",
      "Search covers the product name, the company, the strength, the pack size and the section it sits in. Accents are ignored, so a name typed without them still matches.",
    ],
  ),
  post(
    "reading-the-strength-line",
    "What the strength line actually says",
    "“500 mg tablet” and “500 mg / 30 mg tablet” are not the same shape of thing. Here is how to tell them apart.",
    "2026-08-07",
    "product-guide",
    4,
    [
      "The strength line says two things at once: how much is in one unit, and what that unit is. “500 mg tablet” is a tablet; “120 mg/5 ml suspension” is a liquid measured with the syringe in the box. The unit matters as much as the number, because the two are never interchangeable.",
      "A line with a slash in it — “500 mg / 30 mg tablet” — is a combination, meaning the unit holds two active ingredients at those two strengths. One number belongs to each. It is not a range and it is not a total.",
      "The strength is printed exactly as it appears on the pack, and it is one of the fields search covers. Typing a strength is a quick way to narrow a section down when several listings share a name.",
    ],
  ),
  post(
    "reading-a-pack-size",
    "Reading a pack size properly",
    "“3 strips × 10 tabs = 30 tabs” looks like jargon. It is the most useful line on the listing.",
    "2026-08-06",
    "tips",
    4,
    [
      "Pack sizes are written the way the warehouse writes them: how many strips, how many units per strip, and the total. The total is the number that matters when you are comparing two listings.",
      "Two products at the same price are not the same price if one holds thirty units and the other holds ten. The pack line is the only place that difference is visible.",
      "Where a product is not supplied in strips — a bottle, a single pen, a box of sachets — the line says so plainly instead of forcing it into a format that does not fit.",
    ],
  ),
  post(
    "what-an-article-number-is",
    "What an article number is for",
    "The seven digits on every listing, and why quoting them makes an order faster.",
    "2026-08-05",
    "product-guide",
    3,
    [
      "Every listing carries an article number. It identifies that exact product, in that exact pack, without depending on how the name is spelled or which strength you meant.",
      "Quoting it when you get in touch removes the whole round of questions that starts with “which one did you mean?”.",
      "It is on the product page in the details table, and it travels with the product when you send a basket.",
    ],
  ),
  post(
    "when-something-is-sold-out",
    "When something is sold out",
    "What the badge means, what happens next, and how to be told the moment it returns.",
    "2026-08-04",
    "tips",
    3,
    [
      "Availability on a listing is reported as one of three states, and it is what the stock record says rather than a promise about delivery.",
      "A sold-out product stays on the site rather than disappearing. Hiding it would leave you thinking it is not stocked at all, when the truth is that it is simply not here this week.",
      "Leaving an address on a sold-out listing means one message when it is back, and nothing else. It is a separate tick box from anything else we might send.",
    ],
  ),
  post(
    "what-this-site-stores",
    "What this site stores about you",
    "No accounts, no cookies, no analytics — and exactly what is kept in your own browser.",
    "2026-08-03",
    "wellness",
    5,
    [
      "There are no accounts on this site and no sign-in. Nothing is kept about you unless you send it yourself.",
      "Two things live in your own browser: whether you prefer the light or dark appearance, and what is in your basket. Both stay on your device and are readable only by this site. Clearing your browser data removes them.",
      "The pages set no cookies, run no analytics, and load their fonts from this site rather than from another company — so opening a page contacts nobody but us.",
    ],
  ),
  post(
    "why-there-is-no-account",
    "Why there is no account to create",
    "Guest checkout, and what you give up by not having a password to forget.",
    "2026-08-02",
    "tips",
    4,
    [
      "Most shops ask you to register before they will let you order. We ask for the details needed to deliver the order and confirm it, and nothing else.",
      "The trade-off is real and worth stating: without an account there is no order history waiting for you next time. Keeping your confirmation is how you keep the record.",
      "Your basket still survives a reload, because it is kept in your own browser rather than on a server that needed to know who you are.",
    ],
  ),
  post(
    "how-an-order-is-confirmed",
    "How an order is confirmed",
    "What happens between pressing the button and anything being sent.",
    "2026-08-01",
    "product-guide",
    4,
    [
      "Placing an order is a request. Nothing is reserved, charged or dispatched on the strength of it alone.",
      "We come back with availability and the final total including delivery, and anything else the order needs settled before it goes out.",
      "Crypto can be paid through the website. Other methods are arranged after the cart is sent by WhatsApp or email, and no card details are entered on these pages.",
    ],
  ),
  post(
    "comparing-two-strengths",
    "Comparing two strengths sensibly",
    "Why the same product appears several times, and what actually differs between the rows.",
    "2026-07-31",
    "supplements",
    5,
    [
      "Where a product is supplied at more than one strength, each is its own listing with its own article number and its own availability. They are not variants hidden behind a dropdown.",
      "That means one strength can be in stock while another is not, and the page tells you so directly rather than after you have chosen.",
      "Which strength is appropriate is a question for a doctor or a pharmacist, and nothing on this site answers it.",
    ],
  ),
  post(
    "what-the-manufacturer-supplies",
    "Where product information comes from",
    "Whose words are on a product page, and which words you will never find there.",
    "2026-07-30",
    "health",
    4,
    [
      "Product information is supplied by the company that makes the product and reproduced as they publish it. It is not rewritten to sound better.",
      "It is not medical advice and does not replace a pharmacist or a doctor. The packaging and the leaflet inside it remain the authority.",
      "Where we have nothing from the manufacturer, the page says so rather than filling the space with something plausible.",
    ],
  ),
  post(
    "keeping-medicines-at-home",
    "Storing what you have ordered",
    "The instructions on the pack, and why the pack is the only place to read them.",
    "2026-07-29",
    "wellness",
    3,
    [
      "Storage instructions are printed on the packaging and vary by product. Some need refrigeration in transit and on arrival; most do not.",
      "Anything sent cold is packed for it and labelled, so the requirement is visible before the box is opened.",
      "Where storage matters, the manufacturer's wording is the instruction to follow — not a general rule from a website.",
    ],
  ),
  post(
    "how-search-works-here",
    "Getting more out of the search box",
    "What the search covers, what it ignores, and the shortest route to a product.",
    "2026-07-28",
    "fitness",
    3,
    [
      "Search looks at the product name, the company, the strength, the pack size and the section. A part of any of them is enough.",
      "Accents are ignored on both sides, so a name typed on a phone keyboard still matches one printed with them.",
      "Choosing a section first and then typing narrows things faster than typing a longer phrase.",
    ],
  ),
];
