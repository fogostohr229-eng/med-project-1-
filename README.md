# Website — project med

Next.js 16 (App Router) + TypeScript + Tailwind v4. Deployed to Vercel.

Status: **the site is built and works, but its content is still placeholder.**
Eleven pages plus a page per product, in English, light and dark. The products,
the reviews and most of the business details are stand-ins. The site is noindex.
See "Outstanding decisions" below.

## Running it

This machine has `node` and `corepack` but no `npm`. Use pnpm via corepack:

```bash
export PATH="$HOME/.local/bin:$PATH" && cd /home/swiss/Downloads/website-1-project-med && pnpm run dev
```

Then open http://localhost:3000. The design system is at
http://localhost:3000/style-preview.

⚠️ **Never run `pnpm run build` while the dev server is running.** They share
the `.next` folder and the build corrupts the dev server, after which every
page 500s. Stop the dev server, build, restart. Delete `.next` if it breaks.

Before committing, run all three — they catch different things:

```bash
pnpm exec tsc --noEmit   # types
pnpm run lint            # React and Next rules
pnpm run build           # the only one that proves the site actually builds
```

## One language per site

This site serves **one** language. It used to serve two, and dropping the second
one removed a `[lang]` segment from every URL, a redirect proxy, a language
switch, a "we noticed you speak German" prompt, an hreflang block on every page,
and a duplicate of every page for Google to weigh against its twin.

**A second market gets its own copy of this repo**, on its own domain, with the
copy file rewritten and two constants changed. It does not get a second language
bolted onto this one. Separate sites on separate domains is a cleaner search
play than one site trying to rank in two countries at once.

**All visible text lives in `src/dictionaries/en.ts`, never in a component.**
That is what makes the above a one-file job instead of a hunt for hard-coded
English through forty page files.

Locale and currency are set once, in **`src/lib/format.ts`**:

```ts
export const LOCALE_TAG = "en-GB";   // the <html lang> and all number/date formatting
export const CURRENCY   = "EUR";     // what formatPrice() renders
```

Prices and dates go through `formatPrice()` and `formatDate()` from that file.
Do not write a second price formatter; there used to be one fixed to Irish
English and it was deleted for exactly this reason.

## Light and dark

The visitor's system setting is the starting point. Pressing the toggle stores a
choice, and a stored choice then outranks the system.

A small script in `src/app/layout.tsx` applies the saved theme **before
the first paint** — without it the page renders in the system theme and then
snaps to the chosen one on every single navigation.

`ThemeToggle` and the cart both read browser storage through
`useSyncExternalStore`. That is deliberate: storage lives outside React, and
reading it in an effect and then calling `setState` re-renders every page a
second time for nothing. The project's lint rules reject that pattern.

## The 404 page

`src/app/not-found.tsx` renders it, inside the normal layout, with the header
and footer around it.

**It lives at the root now, and that is only possible because `[lang]` is gone.**
While the root layout sat on a dynamic `[lang]` segment, a root-level not-found
file was silently ignored — Next handled a root 404 through its own internal
route and showed its bare grey default — so the file had to live inside a
catch-all route instead. With the segment removed, the root position is the one
that renders, and the catch-all it needed is deleted.

`NotFoundContent` used to run in the browser purely to read the language out of
the address. There is no language to read now, so it renders on the server like
everything else and ships no JavaScript.

## Indexing is off, and stays off

Search engines are blocked at four independent layers:

| Layer | File | What it does |
| --- | --- | --- |
| `robots.txt` | `src/app/robots.ts` | `Disallow: /` for every crawler |
| Response header | `next.config.ts` | `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet` |
| Page meta tag | `src/app/layout.tsx` | `<meta name="robots" content="noindex, nofollow, nocache">` |
| Sitemap | `src/app/sitemap.ts` | Returns an empty sitemap |

All four are driven by one environment variable, `SITE_INDEXING`, defined in
`src/lib/env.ts`. It **fails closed**: only the exact string `"true"` allows
indexing, so an unset or mistyped value leaves the site private.

Each page declares its own canonical URL. There is no `hreflang` and no
`x-default`, because no page has a translation to declare.

Two pages ask not to be indexed even after the switch is on: `/cart`, whose
content is whatever one visitor happened to add, and `/style-preview`, which is
internal. The blog adds itself to that list automatically while it has no posts,
and takes itself off the moment one is added.

### To go live in search (only on swiss's explicit say-so)

1. Vercel → Project → Settings → Environment Variables
2. Add `SITE_INDEXING` = `true` and `SITE_URL` = the real origin, no trailing slash
3. Redeploy — the variable is read at build time, so a redeploy is required
4. Verify on the live URL: `curl -sS https://<domain>/robots.txt` and check the
   `X-Robots-Tag` header is gone

`/style-preview` stays noindex even after indexing is switched on.

## Structure

```
src/
  app/
    _components/     shared components — one header, one footer, never per-page copies
    _data/           content as data: products, posts, reviews, navigation
    globals.css      ALL design tokens and primitives live here
    layout.tsx       the single shared layout, at the root
    page.tsx         the homepage
    not-found.tsx    the 404, at the root — see "The 404 page"
    robots.ts        indexing switch
    sitemap.ts       indexing switch
    opengraph-image.tsx   share card — one per page, alongside that page
    products/[slug]/ a page and a share card per product
    style-preview/   the design system, for approval. Unlinked from nav, always noindex
  dictionaries/      all visible text, en.ts
  lib/
    env.ts           environment switches (fail closed)
    format.ts        the locale and currency, and the price/date formatters
    site-facts.ts    single source of truth for every repeated value
```

## Design system

Every colour, size, radius and shadow is a token in `globals.css`. Components
reference tokens, never raw hex values.

**Before writing a new card / button / link style, use one of the existing
primitives.** Inventing a second version of something already solved is the
most common cause of visual drift.

Primitives: `.container-page`, `.prose-measure`, `.link`, `.link-quiet`,
`.btn` (+ `.btn-primary` / `.btn-secondary` / `.btn-ghost`), `.card`,
`.field-shell`, `.field-label`, `.checkbox-target`, `.scroll-x`, `.skip-link`,
`.notice`, `.pill` (+ `.pill-accent`), `.hero-wash`, `.section-band`,
`.section-y`, `.eyebrow`, `.rule`, `.media-tile`, `.icon-badge`, `.float-btn`.

`/style-preview` renders every one of them on a single page, with a table of
what each is for. Keep it up to date — it is the fastest way to check the system
has not drifted.

Focus rules sit **outside** every `@layer` on purpose — unlayered styles beat
layered ones, so the focus ring always wins over a component's own box-shadow.
Inside `@layer base` it silently lost to `.card`'s shadow, leaving cards with
no visible focus indicator.

### Two CSS traps already paid for

**`svg { height: auto }` collapses icons inside flex rows.** The base rule that
stops oversized media overflowing leaves an SVG's height indefinite, and a flex
item with an indefinite size may shrink to nothing. The category marks were in
the HTML at 0px wide, with no error anywhere. Fixed by
`svg[width][height] { height: unset; flex-shrink: 0 }` — scoped by attribute so
drawings meant to fill their box are untouched.

**`overflow: hidden` clips at the padding edge, not the content edge.** The
floating buttons hide their label with `max-width: 0`. Any padding on that label
therefore stayed visible, so the collapsed button read "Me" instead of being a
circle. The label now carries no padding; the growing space lives on the parent.

## Pictures

There are no photographs on the site. Every picture is original SVG drawn in
code, which means nothing is downloaded, nothing can be blocked by a content
policy, no licence applies, and each drawing re-tints itself in dark mode:

- `HeroArt` — the homepage visual. It draws the actual proposition (several
  ranges converging on one place) rather than decorating the space.
- `CategoryIcon` — one mark per category. The record is typed against the
  category keys, so adding a category without drawing its mark fails the build.
- `ProductMedia` — the tile on a product card. It varies per product from a hash
  of the slug, **never `Math.random()`**, which would draw one thing on the
  server and another in the browser and break hydration.

**Adding real photographs:** put the file in `public/`, then fill in the
product's `image` field (`src`, `alt`, `width`, `height`).
`ProductMedia` prefers a real photograph automatically, and `.media-tile` keeps
the same frame and ratio either way, so the grid cannot reflow when you do it.

Nothing drawn resembles a specific pack, deliberately — a picture of a medicine
that does not exist would be a claim about a product.

## Product pages, product copy, and the cart

Every product has **its own page** at `/products/[slug]`, built at compile time.
That is the point: 78 products are 78 indexable URLs rather than one catalogue
page, each with its own title, description, canonical, share card and structured
data. `generateStaticParams` reads the catalogue, so a new product gets a page,
a share card, a sitemap entry and a set of links without anyone remembering.

### Facts and words are kept apart

A stock system holds **facts** — name, manufacturer, strength, pack size, price,
SKU. It almost never holds the **words** a search engine ranks: the description,
the use cases people actually type into Google, the questions they ask before
buying. Those are written by a person.

So they live in two files, and `catalogue()` merges them:

| File | Holds | Replaced by |
| --- | --- | --- |
| `_data/products.ts` | the facts | a real backend, one day |
| `_data/product-content.ts` | the written copy, keyed by slug | nobody — a person writes it |

Connect a backend tomorrow and it supplies the facts while the copy file keeps
supplying the words. Neither overwrites the other, and reconnecting a backend
cannot wipe the copy.

**A product with no entry in the copy file still works** — it shows its short
description and its specifications, and nothing looks broken. Copy is added
product by product, best-selling first, rather than all-or-nothing.

⚠️ **For a real medicine, that file may only rephrase what the manufacturer has
already approved.** What a medicine treats, who should not take it and how it is
taken are regulated statements. A plausible-sounding indication written for SEO
is publishing medical advice nobody signed off.

### The cart

Visitors add products, review them at `/cart`, and send the lot as one message.
There is no payment step and no server:

- The list holds **slugs**, not copies of products, so a stored item cannot go
  stale when a price changes.
- Sending opens the visitor's own email client or WhatsApp with the list already
  written out. Nothing is transmitted until they press send themselves, which
  means no backend to break and no fake "thanks, we'll be in touch" screen
  swallowing an enquiry.
- With no contact details set, the send section explains that rather than
  offering a button that goes nowhere.

`/cart` is `noindex` on purpose — its content is whatever one visitor happened
to add.

## Search and filtering

`ProductBrowser` filters the catalogue in the browser, over a list the server
already rendered — so there is no request per keystroke and the unfiltered HTML
still contains every product and every link to it.

With nothing typed and no filter chosen it renders the **original grouped view**,
a section per category with its `id` anchor intact. That is what a search engine
and a first-time visitor see, and it is what the homepage category tiles link to.
Only once a filter is active does it switch to a flat list of matches.

Search strips accents both ways, so "Munchen" finds "München" and "creme" finds
"crème" — few people reach for the accented key on a phone.

## FAQ and legal pages

`/faq` is built from `_data/faq.ts` and emits `FAQPage` structured data
from the same list, so page and markup cannot disagree. It uses real
`<details>` elements: they open without JavaScript, are keyboard operable for
free, and find-in-page can search inside a closed one.

⚠️ **Every answer must be true of the site as built.** There are deliberately no
questions about delivery times, delivery costs, payment, returns or refunds —
those are policies that do not exist yet, and Google puts FAQ answers directly
into the search result, so an invented one becomes a published promise.

`/imprint`, `/privacy` and `/terms` share one `LegalPage` shell.

- **Imprint** — legally required for a commercial site in much of the EU. Every field
  is gated on `site-facts`, and the "incomplete" warning stays until the legal
  name, address and contact are all confirmed. It does not disappear as soon as
  one field is filled in.
- **Privacy** — describes what the site actually does, which is unusually little:
  no accounts, no analytics, no advertising, no cookies, self-hosted fonts, and
  **two** settings in local storage that never leave the device — the theme and
  the cart. Every claim is checkable in the code; if any of that changes, this
  page must change with it. It already caught one: the page claimed three
  settings, including a language prompt that no longer exists.
- **Terms** — describes the real arrangement (an enquiry is not an order,
  product info comes from manufacturers) and states nothing about delivery,
  payment or returns.

**All three need a lawyer before this site goes public.** The pages say so.

## Structured data

Emitted as JSON-LD by `src/lib/structured-data.ts`. This is what produces rich
results rather than a bare blue link.

| Page | Data |
| --- | --- |
| Every page | `Organization` + `WebSite` (once, from the layout) |
| Every page with a trail | `BreadcrumbList`, emitted by `PageHeader` from the same array it renders |
| Product | `Product` with `Offer`, plus `FAQPage` when that product has questions written |
| Products listing | `ItemList` of everything it links to |
| FAQ | `FAQPage`, built from the same list the page renders |

Breadcrumbs are markup and structured data from **one array**, passed to
`PageHeader` as `crumbs`. Keeping them together is the point: a visible trail
that disagrees with the data a crawler reads loses the rich result rather than
earning it.

Product `FAQPage` data is emitted **only** when that product actually shows
questions on the page. FAQ markup for questions a visitor cannot see is exactly
what earns a manual penalty.

**Two rules keep it honest.** It must describe what is actually on the page, and
nothing unconfirmed is emitted. `availability` is deliberately absent — we do not
track stock, and claiming `InStock` for something we cannot confirm is a false
statement to a search engine. `aggregateRating` likewise: there are no
per-product reviews, so none is claimed.

## Mobile

Read `SOP.md` §1 before changing any layout. The short version: check 360px and
390px, in light **and** dark, and look at the screenshots rather than reasoning
about them.

The header is one row at every width. Below `md` (768px) the nav links move into
a menu panel, because a sideways-scrolling row hides whichever link is last, and
last here is Contact.

**That breakpoint is a measurement and it moved.** It was `lg` while the site
carried six German nav items plus a language switch. With one language and no
switch, the same six links fit 768px with room to spare — checked at exactly
768px, not assumed. Re-measure whenever a nav item is added or removed.

## Motion

The site moves, and none of the movement is load-bearing.

- **Scroll reveal** (`.reveal`) is pure CSS, built on `animation-timeline:
  view()` and applied only inside `@supports`. The usual approach sets
  `opacity: 0` and removes it with JavaScript, which shows a blank page to
  anyone whose JS has not run and can get one indexed that way. Here the default
  state is visible; a browser without scroll-driven animation simply shows the
  finished page.
- **The hero artwork** turns two dashed orbits in opposite directions over 90 and
  130 seconds, and fades its outer nodes up in sequence. Slow enough to notice on
  the second glance, not the first.
- **Everything stops** under `prefers-reduced-motion`, enforced globally in
  `globals.css`. The review marquee needs its own override after that reset,
  because the global rule would otherwise snap it to its end frame instead of
  stopping it — see the comment in the file.

## The floating WhatsApp and Signal buttons

Built, styled and tested. They render **only** once the numbers exist:

```ts
// src/lib/site-facts.ts
whatsapp: "31612345678",   // digits only, no plus, no spaces
signal:   "+31612345678",  // with the plus
```

Nothing else needs changing. A guessed number sends a customer's message to
whoever actually owns it, which is why the buttons stay hidden rather than
shipping with a placeholder.

On a pointer device the label slides out on hover; on a phone there is no hover,
so it stays a circle and the icon carries it. The icons keep WhatsApp's green and
Signal's blue (`--brand-whatsapp`, `--brand-signal`) — the only colours on the
site that are not ours. People scan for the green, not for a button.

## What on the site is not real

The site presents as finished so it can be shown to people. Some of what is
shown is a stand-in, and every stand-in disappears the moment the real thing
arrives:

- **Products** — `src/app/_data/products.ts` is empty, so the site falls back to
  the invented catalogue in `placeholder-products.ts`. Add real listings and the
  placeholders stop being used entirely. The two never mix.
- **Reviews** — same arrangement in `src/app/_data/reviews.ts`. Showing invented
  reviews to real customers is illegal in most markets, not merely untidy.
- **Product copy** — `_data/product-content.ts` describes invented products, so
  it is written freely. For a real medicine it may only rephrase the
  manufacturer's approved wording. Only one product has copy so far; the rest
  fall back to their short description, which is why they look thinner.
- **Business details** — anything marked `TODO` in `src/lib/site-facts.ts` is
  hidden rather than guessed. That is why there is no phone number on the
  contact page and no floating WhatsApp button: a wrong number sends a
  customer's message to a stranger.
- **Pictures** — drawn in code, not photographed. See "Pictures" above.

## Outstanding decisions

Nothing below is guessed. Each needs swiss's answer before the relevant work
can start.

- **What the products actually are** — no product copy, spec or claim exists
- **How customers pay** — Stripe Checkout, a hosted store, or an enquiry form.
  Until this is answered there is no way to buy anything; the contact page is
  the only route to a sale.
- Every `TODO` in `src/lib/site-facts.ts` (real business name, contact details,
  legal name, registration numbers)
- **Blog content** — `posts.ts` is empty on purpose. Health content on a site
  that lists medicines reads as advice whether or not it is labelled as such, so
  it needs a named author and a reviewer.
