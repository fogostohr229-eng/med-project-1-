# Website — project med

Next.js 16 (App Router) + TypeScript + Tailwind v4. Deployed to Vercel.

Status: **the site is built and works, but its content is still placeholder.**
Five pages, in English and German, light and dark. The products, the reviews and
most of the business details are stand-ins. The site is noindex. See
"Outstanding decisions" below.

## Running it

This machine has `node` and `corepack` but no `npm`. Use pnpm via corepack:

```bash
export PATH="$HOME/.local/bin:$PATH" && cd /home/swiss/Downloads/website-1-project-med && pnpm run dev
```

Then open http://localhost:3000 — it redirects to `/en`. The design system is at
http://localhost:3000/en/style-preview.

⚠️ **Never run `pnpm run build` while the dev server is running.** They share
the `.next` folder and the build corrupts the dev server, after which every
page 500s. Stop the dev server, build, restart. Delete `.next` if it breaks.

Before committing, run all three — they catch different things:

```bash
pnpm exec tsc --noEmit   # types
pnpm run lint            # React and Next rules
pnpm run build           # the only one that proves the site actually builds
```

## Languages

English and German, both built at compile time. Nothing is translated in the
browser, so there is no flash of the wrong language.

Every address carries its language: `/en/products`, `/de/products`. A visitor
who types a bare address is redirected — `/products` → `/en/products`. That
redirect lives in **`src/proxy.ts`**.

> `proxy.ts` is Next 16's new name for what used to be `middleware.ts`. It is
> not a file you invented; see `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md`.

**All visible text lives in `src/dictionaries/`, never in a component.**
`en.ts` defines the shape and `de.ts` is typed against it, so a forgotten
translation is a build error rather than an English sentence appearing on a
German page. Adding a word means adding it to both files.

Anything language-dependent — prices, dates, the language names — goes through
`src/lib/i18n.ts`. German shows `5,49 €`, English shows `€5.49`. Do not write a
second price formatter; there used to be one fixed to Irish English and it was
deleted for exactly this reason.

## Light and dark

The visitor's system setting is the starting point. Pressing the toggle stores a
choice, and a stored choice then outranks the system.

A small script in `src/app/[lang]/layout.tsx` applies the saved theme **before
the first paint** — without it the page renders in the system theme and then
snaps to the chosen one on every single navigation.

`ThemeToggle` and `LanguagePrompt` both read browser storage through
`useSyncExternalStore`. That is deliberate: storage lives outside React, and
reading it in an effect and then calling `setState` re-renders every page a
second time for nothing. The project's lint rules reject that pattern.

## The 404 page

`src/app/[lang]/[...rest]/page.tsx` catches any address that matches no real
page and calls `notFound()`; `src/app/[lang]/[...rest]/not-found.tsx` renders
the result inside the normal layout, in the visitor's language.

**The not-found file must stay in that folder.** Put it at the top of `[lang]/`
and it is silently ignored — this app's root layout sits on a dynamic `[lang]`
segment, so Next handles a root-level 404 through its own internal route and
shows its bare grey default instead. Both positions were built and tested; only
this one renders.

## Indexing is off, and stays off

Search engines are blocked at four independent layers:

| Layer | File | What it does |
| --- | --- | --- |
| `robots.txt` | `src/app/robots.ts` | `Disallow: /` for every crawler |
| Response header | `next.config.ts` | `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet` |
| Page meta tag | `src/app/[lang]/layout.tsx` | `<meta name="robots" content="noindex, nofollow, nocache">` |
| Sitemap | `src/app/sitemap.ts` | Returns an empty sitemap |

All four are driven by one environment variable, `SITE_INDEXING`, defined in
`src/lib/env.ts`. It **fails closed**: only the exact string `"true"` allows
indexing, so an unset or mistyped value leaves the site private.

Each page also declares its own canonical URL and points at its translation with
`hreflang`, so once indexing is on the two languages are treated as one page in
two languages rather than duplicates competing with each other.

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
    robots.ts        indexing switch
    sitemap.ts       indexing switch
    [lang]/          every page, once, served in both languages
      layout.tsx     the single shared layout — this is the root layout
      [...rest]/     catches unmatched addresses and renders the 404
      style-preview/ the design system, for approval. Unlinked from nav, always noindex
  dictionaries/      all visible text, en.ts + de.ts
  lib/
    env.ts           environment switches (fail closed)
    i18n.ts          locales, price and date formatting, locale-aware paths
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

`/en/style-preview` renders every one of them on a single page, with a table of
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
product's `image` field (`src`, `alt` in both languages, `width`, `height`).
`ProductMedia` prefers a real photograph automatically, and `.media-tile` keeps
the same frame and ratio either way, so the grid cannot reflow when you do it.

Nothing drawn resembles a specific pack, deliberately — a picture of a medicine
that does not exist would be a claim about a product.

## Product pages and the enquiry list

Every product has **its own page** at `/[lang]/products/[slug]`, built at compile
time. That is the point: 18 products are 36 indexable URLs rather than two, each
with its own title, description, canonical, `hreflang` and structured data.
`generateStaticParams` reads the catalogue, so a new product gets a page, a
sitemap entry and a set of links without anyone remembering to add them.

The **enquiry list** replaces a basket. Visitors add products, review them at
`/[lang]/enquiry`, and send the lot as one message. There is no payment step and
no server:

- The list holds **slugs**, not copies of products, so a stored item cannot go
  stale when a price changes.
- Sending opens the visitor's own email client or WhatsApp with the list already
  written out. Nothing is transmitted until they press send themselves, which
  means no backend to break and no fake "thanks, we'll be in touch" screen
  swallowing an enquiry.
- With no contact details set, the send section explains that rather than
  offering a button that goes nowhere.

`/[lang]/enquiry` is `noindex` on purpose — its content is whatever one visitor
happened to add.

## Search and filtering

`ProductBrowser` filters the catalogue in the browser, over a list the server
already rendered — so there is no request per keystroke and the unfiltered HTML
still contains every product and every link to it.

With nothing typed and no filter chosen it renders the **original grouped view**,
a section per category with its `id` anchor intact. That is what a search engine
and a first-time visitor see, and it is what the homepage category tiles link to.
Only once a filter is active does it switch to a flat list of matches.

Search strips accents both ways, so "Erkaltung" finds "Erkältung" — few people
type the umlaut on a phone.

## FAQ and legal pages

`/[lang]/faq` is built from `_data/faq.ts` and emits `FAQPage` structured data
from the same list, so page and markup cannot disagree. It uses real
`<details>` elements: they open without JavaScript, are keyboard operable for
free, and find-in-page can search inside a closed one.

⚠️ **Every answer must be true of the site as built.** There are deliberately no
questions about delivery times, delivery costs, payment, returns or refunds —
those are policies that do not exist yet, and Google puts FAQ answers directly
into the search result, so an invented one becomes a published promise.

`/imprint`, `/privacy` and `/terms` share one `LegalPage` shell.

- **Imprint** — legally required for a German-facing commercial site. Every field
  is gated on `site-facts`, and the "incomplete" warning stays until the legal
  name, address and contact are all confirmed. It does not disappear as soon as
  one field is filled in.
- **Privacy** — describes what the site actually does, which is unusually little:
  no accounts, no analytics, no advertising, no cookies, self-hosted fonts, and
  three settings in local storage that never leave the device. Every claim is
  checkable in the code; if any of that changes, this page must change with it.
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
| Product | `Product` with `Offer`, plus `BreadcrumbList` |
| Products listing | `ItemList` of everything it links to |
| FAQ | `FAQPage`, built from the same list the page renders |

**Two rules keep it honest.** It must describe what is actually on the page, and
nothing unconfirmed is emitted. `availability` is deliberately absent — we do not
track stock, and claiming `InStock` for something we cannot confirm is a false
statement to a search engine. `aggregateRating` likewise: there are no
per-product reviews, so none is claimed.

## Mobile

Read `SOP.md` §1 before changing any layout. The short version: check 360px and
390px, in **German as well as English**, and look at the screenshots.

The header is one row at every width. Below `md` the nav links move into a menu
panel — the previous sideways-scrolling row fitted in English and cut "Kontakt"
off in German, hiding the contact page on the language most of these visitors
read.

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
