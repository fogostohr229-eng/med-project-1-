# SOP — standards for every website we build

The running list of standards for these sites. It exists so an instruction is
given **once** and then applied to every project. Copy this file into the next
repo as-is.

Every rule here carries its reason. A rule without a reason gets dropped by
whoever inherits it.

---

## 1. Mobile first, and prove it

**Rule.** No page is done until it has been looked at, as an image, at phone
width. Not reasoned about — looked at.

**Check at:** 360px and 390px wide (phones), 768px (tablet), 1440px (desktop).

**Check in both light and dark.**

**Check the longest real string, not the average one.** This rule used to say
"check in both languages", because German words are longer than English and a
row that fitted in English overflowed in German. One language per site (§5) has
removed that particular trap, but not the underlying one: a layout that fits the
copy you wrote today can still break on the longest product name, the longest
category, or the longest manufacturer. Find the longest one in the data and look
at that.

**Why.** These sites are shown to pharma companies to win work. A layout fault
on a phone is found by the buyer, not by us.

**Specific things that must be true:**

- The page never scrolls sideways. Wide things (tables, chip rows, code) scroll
  inside their own box — `.scroll-x`.
- Every tappable thing is at least 44px tall. `.btn`, `.pill` links and the
  header controls already are; anything new must match.
- No text is clipped, and no button label wraps onto two lines.
- Nothing fixed to a corner covers content it needs to be read over.
- Inputs use a 16px font, or iOS zooms the whole page when they are focused.
- **No navigation link is hidden.** A sideways-scrolling nav row is not
  acceptable: it fitted in English and cut "Kontakt" off in German, hiding the
  contact page. Below `md` the links go in a menu panel instead.
- **A text label next to a fixed-width icon needs `min-w-0`** on the text, or it
  cannot shrink and overflows its own card. Add `hyphens-auto break-words` too,
  so a long German compound can split rather than spill.
- **Two columns is often one too many at 360px.** Once an icon and padding are
  taken out, a half-width tile leaves roughly 45px for the label. Go single
  column below `sm` and step up from there.
- **Check the breakpoint itself, not just the extremes.** A layout can be fine
  at 390px and fine at 1440px and broken at exactly 768px, which is where the
  desktop nav switches on. This site switched at `lg` (1024px) while it carried
  six German nav items plus a language switch; with one language and no switch,
  the same six links fit 768px with room to spare, so it now switches at `md`.
  **Re-measure whenever a nav item is added or removed** — the breakpoint is a
  measurement, not a preference, and it changed the moment the switch went.
- **A header control counts as a nav item for that measurement.** Adding
  "Shopping cart" and "Checkout" as worded buttons pushed the actions across
  the nav at exactly 768px, and "FAQ" and "Contact" disappeared underneath
  them. The words now wait until 1024px, where all of it has been measured to
  fit; between 768 and 1024 the pair is two icons.
- **Something sitting on top of something else is invisible to
  `/layout-check`.** It measures content wider than the screen, and an overlap
  makes nothing wider — the header stayed exactly 768px while two links vanished
  under a button. Nothing but looking at it catches this, which is the whole of
  §12 in one sentence, and it is why §1a says it removes the excuse for one
  specific fault rather than replacing the eye.

### 1a. Measure it, do not only look at it

Looking catches a lot and does not scale. This site is 200 routes, and the
fault that prompted this rule — a category chip sliced through the middle of a
word at the right edge of a phone screen — was invisible until somebody
happened to screenshot that page at that width. It passed types, lint and the
build without a word.

**`/layout-check` loads every route at 360, 390, 768 and 1440 and reports any
page whose content is wider than the screen**, naming the elements responsible.
Run it after adding a page. `?auto=1` starts it without a click, so it can be
driven from a script.

**Read its verdict with `--dump-dom`, not `--screenshot`.** The checker writes
its answer into the page as text, and a screenshot only catches whichever
moment the clock ran out — every attempt caught it mid-run, reporting "9 of 76"
as though something had stalled. Warm the routes with `curl` first or the dev
server compiles each one on demand while the checker waits on it.

```bash
chromium --headless --disable-gpu --no-sandbox --window-size=1280,2000 \
  --virtual-time-budget=600000 --dump-dom \
  "http://localhost:3000/layout-check?auto=1" \
  | sed -e 's/<script[^>]*>.*<\/script>//g' -e 's/<[^>]*>/ /g' \
  | tr -s ' ' | grep -o "No page scrolls sideways[^.]*\.\|scrolls sideways at [0-9]*px"
```

Expect `No page scrolls sideways at any checked width.` Anything else names the
route and width to go and look at.

It works by measuring the pages in same-origin iframes — no dependency, no
headless browser, nothing shipped to a visitor. It skips anything inside a
`.scroll-x` box, because that is the sanctioned way to carry something wide.

**It cannot see ugly, only broken.** It replaces none of §12; it removes the
excuse for the specific fault it measures.

**The chip lesson, which is now the second time this has been learned:** a row
of pills that scrolls sideways looks like a broken layout, not like an
invitation to swipe — the last one is always sliced mid-word. Wrap the row.
§1 already recorded this about the navigation; it applies to every chip row.

## 2. Never invent a fact

**Rule.** Business facts live in `src/lib/site-facts.ts`, and each is either
confirmed by swiss or marked `TODO`. Code **hides** an unconfirmed fact rather
than guessing it.

**Why.** A guessed phone number sends a customer's message to a stranger. A
guessed registration number is a false statement on a commercial site. A missing
line reads as clean design; a wrong one does real damage.

**Applies to:** contact details, company numbers, prices, medical claims, product
information, delivery promises.

**When a demo needs a visible phone number**, use a reserved fictional range
rather than hiding the feature or inventing a number. Ofcom's drama range,
`+44 7700 900000`–`900999`, is permanently unassigned and can never reach a real
person. Mark it `DEMO PLACEHOLDER` in the code and list it as outstanding.

### 2a. Regulated credentials are stricter than ordinary facts

A licence number, a pharmacist's registration number, a VAT number or a
chamber-of-commerce number is not a fact that is merely wrong when it is wrong —
it is a **false claim to hold a legal status**, made on a site selling medicine.
Three rules on top of §2:

- **Never make one up, and never make one up "temporarily".** There is no
  version of a plausible licence number that is safe to have in the repo.
- **A demo may show them only if every value announces itself as fake.** The
  pattern is in `site-facts.ts`: `SITE_DEMO_CREDENTIALS` fills them with values
  reading `DEMO — NOT A REAL LICENCE`, and a permanent, non-dismissible banner
  sits above the header on every page while it is on. The values are ugly on
  purpose; if you feel the urge to tidy them, that urge is the hazard.
- **Fail the build on the dangerous combination.** `SITE_INDEXING` and
  `SITE_DEMO_CREDENTIALS` both `true` throws at build time. Fake regulatory
  status must never be reachable by the open web, and one environment typo
  should not be all that stands between.

**The EU common logo is not artwork and is never drawn in code** — the one
deliberate exception to §8. It is issued per member state, carries that state's
flag, and its entire meaning is that clicking it lands you on a government
register listing *this exact site*. Rendered without a working link to a real
entry it is a counterfeit trust mark — precisely what illegal pharmacies copy.
So it renders only when `registerEntryUrl` is real; until then the layout shows
an empty, honestly-labelled slot at the right size. `registerEntryUrl` stays
`TODO` even in demo mode: there is no such thing as a fake link to a register.

## 3. Placeholder content is allowed, but it must be structurally temporary

**Rule.** Invented content lives in its own file and is used **only** while the
real file is empty. The moment real content arrives, the placeholder stops being
used entirely. The two never mix.

Current examples: `_data/placeholder-products.ts` fills in while
`_data/products.ts` is empty; `placeholderReviews` fills in while `reviews` is
empty.

**Why.** The site can be demoed today without anyone having to remember to strip
fake content later — it removes itself.

**Hard limit.** Invented customer reviews must be deleted or labelled before a
site is opened to the public. Presenting them as genuine is illegal in most
markets.

### 3a. What may go in a catalogue, and what a rename does not change

A demo catalogue should be as big and as realistic as the real thing. Two parts
of "realistic" behave completely differently, and keeping them apart is the
whole rule:

- **Copy the shape.** Pack strings in the wholesaler's own wording
  (`3 strips × 10 tabs = 30 tabs`), seven-digit article numbers, three
  availability states. This is what makes a demo a real scale test — 78 rows
  exercise the grid, the anchors, the search and the filters in a way 18 never
  will.
- **Never copy the identifiers.** A SKU is a product's fingerprint. Two listings
  with different names and the same SKU are the same item, and anyone holding
  the source list can map one back to the other in a single lookup. Article
  numbers are **issued** for a placeholder catalogue, in a range the real list
  does not use, and the range is stated in the file.

**Renaming a product does not change what it is.** A controlled drug under an
invented brand name, at the real strength, in the real pack, with a Buy button
and no prescription check, is still a storefront selling that drug — and an
invented name over a real article number is specifically what an unlicensed
pharmacy looks like to anyone assessing one. So the test is not "is the name
made up", it is:

> Could this site lawfully sell this line, working the way it actually works
> today?

If not, it does not go in the catalogue — under any name. What goes in instead
is a line that answers yes, in the same category, at the same scale, so nothing
is lost from the demo except the liability.

**Prescription-only medicines are a separate bar again.** They may not be
advertised to the public at all in the EU (Directive 2001/83, Article 88), so a
public, indexable product page for one is not a licensing gap that a footer line
closes later — it is the wrong page. Real online pharmacies put them behind a
login and a verified prescription, and a demo that wants to show prescription
handling should show *that*, because the verification flow is the hard part and
the part a buyer is actually judging.

**On 2026-08-11 swiss asked for the prescription marking to come out entirely,**
and it did: the `prescriptionRequired` field, the listing badge, the product-page
row and notice, the terms clause, the FAQ entry, the blog post about it, and the
structured-data property. A half-marking was the worst of the three options — it
made a claim about what may be supplied without any flow behind it. The site now
says nothing about prescriptions in either direction, and the honest version of
this feature is the verified flow above, built deliberately, not a chip on a
card. Anything that reintroduces the wording must reintroduce the flow with it.

## 4. Indexing stays off until swiss says otherwise

**Rule.** Search engines are blocked at four independent layers, all driven by one
environment variable, `SITE_INDEXING`, which **fails closed** — only the exact
string `"true"` allows indexing.

| Layer | File |
| --- | --- |
| `robots.txt` | `src/app/robots.ts` |
| Response header | `next.config.ts` |
| Page meta tag | `src/app/[lang]/layout.tsx` |
| Sitemap | `src/app/sitemap.ts` |

**Why.** A misconfigured deploy then fails safe. The worst case is a live site
Google ignores, which is recoverable. The reverse is not.

**Going live is a deliberate act by swiss, never a side effect of a commit.**

## 5. One language per site, and all of it in one copy file

**Rule.** No user-facing string is written inside a component. Everything goes in
`src/dictionaries/en.ts`. The locale and currency are set once, in
`src/lib/format.ts`.

**One site serves one language.** A second market gets its own copy of this
repo, on its own domain, with that one copy file rewritten and the two constants
in `format.ts` changed. It does **not** get a second language bolted onto this
site.

**Why.** The two-language version cost a `[lang]` segment on every URL, a
redirect proxy, a language switch, a "we noticed you speak German" prompt, an
hreflang block on every page and a duplicate of every page for Google to weigh
up — and every one of those was a thing that could break or be got wrong. One
site per market has none of it, and separate domains are a cleaner search play
than one site trying to rank in two countries at once.

**Why the copy file stays**, even with one language: the whole voice of the site
can be read and rewritten in one place, and building the next country's site is
a copy of the repo with one file translated, rather than a hunt for hard-coded
English through forty page files.

## 6. One primitive per job

**Rule.** Before writing a new card, button, chip or link style, use an existing
primitive from `globals.css`. Never create a second version of something already
solved.

**Why.** Inventing a second card is the most common cause of visual drift, and
drift is what makes a site look cheap.

`/[lang]/style-preview` renders every primitive on one page. Keep it current — it
is the fastest way to see whether the system has drifted.

## 7. Every colour is a token

**Rule.** Components reference CSS variables, never raw hex. Colours are declared
once with `light-dark()` so there is no separate dark-mode block to keep in sync.

**Only exception:** outside brand colours (WhatsApp green, Signal blue), which are
still declared as tokens and used for nothing else.

## 8. Pictures

**Rule.** Where a design calls for a photograph, ship a photograph. Drawn SVG is
for marks, icons and diagrams — the things that genuinely are drawings.

**Superseded 2026-08-09.** This section used to say all artwork was original SVG,
and every reason it gave was true: no licence risk, nothing a content policy can
block, no extra request, and a drawing re-tints itself in dark mode. It was still
wrong, because it optimised the wrong thing. A demo exists so a design can be
judged, and a drawing cannot show what a photograph will do to a card — how much
weight it pulls against the text, how much of the card it should take, whether
the price still reads first. swiss asked for pictures three times before this was
heard. Do not re-derive the drawn-artwork argument; it has been had.

### 8c. A photograph goes in whole, and the layout bends to fit it

**Rule.** Where a photograph appears, the frame is shaped like the photograph
and shows the subject entire. Give the picture the full width of whatever
carries it, put it first, and let the text follow.

**Why.** A drawing can be authored to fit any slot it is given, so a drawn
placeholder never tests the layout. A photograph is the opposite: the product
card here had a third-width picture column beside the text, and a landscape
photograph cropped into it showed a piece of a bottle cap and no product at
all. It read as an image that had failed to load. swiss called the card
unprofessional, which is the whole verdict a demo exists to avoid.

**So, in order:**

- **The frame matches the file.** These are 4:3, so the card frame is 4:3 and
  `object-cover` has nothing left to trim. A mismatch is where the crop damage
  happens.
- **A placeholder must be a composed shot, not a detail.** Every crop contains
  at least one whole object with room around it. No product photographer
  delivers a fragment, so a fragment cannot stand in for one.
- **Cut every crop from one retouched master.** Then a thing removed for a
  reason cannot survive in one forgotten corner of one crop.
- **The lead picture on a page is never lazy-loaded.** Lazy is right for a
  dozen cards below the fold and wrong for the one image somebody came to look
  at — it paints an empty box exactly where the subject should be. Its `sizes`
  is measured too: a stale one fetches a picture a third of the size it paints
  and upscales it.
- **Judge a set of crops as a set.** Six crops looked at one at a time all
  passed; laid out as one contact sheet, three of them were plainly cutting the
  bottle in half at the frame edge. A prop may run off the edge — a glass, a
  leaf, a towel — but the subject may not. The contact-sheet snippet is in
  `_data/demo-photos.ts`; run it after any recut.

**The eager/lazy prop changed name.** `priority` is deprecated as of Next 16.
It is not inert once deprecated — it leaves the tag with no loading hint at
all, and the dev server prints a line asking for `loading="eager"` on every
request of the page. The replacements, from
`node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`:

| Want | Use |
| --- | --- |
| The one LCP image above the fold | `preload` |
| Eager, but not the LCP element | `loading="eager"` / `fetchPriority="high"` |
| Everything below the fold | `loading="lazy"` (the default) |

`preload` must not be combined with the other two — the docs say they supersede
it rather than reinforce it.

**Deleting a picture's cache after replacing the file.** Next stores optimised
copies keyed by path, so replacing a file at the same path serves the old
picture through a rebuild and a restart.

```bash
rm -rf .next/dev/cache/images   # then restart the server
```

**Check the path before trusting the command.** This used to say
`.next/cache/images`, which in the current version does not exist — so the
command deleted nothing, silently, and a recut photograph went on being served
at its old bytes through two restarts while it was being screenshotted and
judged. A clear cache is worth verifying rather than assuming:

```bash
find .next -type d -name images          # where it actually is
curl -s -o /dev/null -w '%{size_download}\n' \
  "http://localhost:3000/_next/image?url=%2Fdemo%2Fproduct-05.jpg&w=828&q=75"
```

A byte count identical to the one before the recut means it is still cached.

**Placeholder photography is fine, and must be labelled.** It lives in
`_data/demo-photos.ts`, is picked by a hash of the slug so it never changes under
a returning visitor (§9), and is kept OFF the product record — `Product.image`
feeds structured data, so a placeholder there would publish a picture of one
thing as a picture of another, which is the invented fact §2 forbids.

**Still true, and not negotiable:**

- No stock library, no licensed icon set, no external image host. Placeholders
  are cut from something swiss supplied.
- Nothing printed on a pack in a picture may make a claim. A carton reading
  "Health you can trust" is §2 in a photograph, and gets retouched out before it
  ships.
- Real photographs drop in later without a redesign — `.media-tile` keeps the
  frame and the ratio either way, so swapping them cannot reflow a grid.

## 8b. Build what the reference shows

**Rule.** When swiss supplies a reference — a screenshot, a mockup, a link, a
photograph — build that, as shown. Not an interpretation of it, not the idea
behind it. If part of it cannot ship, build the rest exactly and say which part
and why.

**Why.** A reference is the specification. Substituting something "equivalent"
throws away the one unambiguous statement of what was wanted and replaces it
with a guess, and the gap is never discovered until it is shown to a client.
Every hour spent defending the substitution is an hour not spent building.

**This applies to every page, present and future** — the catalogue, the blog, and
anything asked for later — without being restated each time.

**Where a rule genuinely blocks the reference** (§2 on invented facts, §8a on
trust marks), the conflict is worth one plain sentence at the time. Then build
everything the rule does not block.

## 9. Never use `Math.random()` or `new Date()` in a render

**Rule.** Anything that varies per item derives from stable data — a hash of the
slug, for instance.

**Why.** The server would draw one thing and the browser another, which breaks
hydration. This has already been hit once.

## 10. Browser state goes through `useSyncExternalStore`

**Rule.** Reading `localStorage` (theme, enquiry list, dismissed prompts) uses an
external store with a server snapshot. Never read storage in an effect and then
call `setState`.

**Why.** It re-renders every page a second time for nothing, and the project's
lint rules reject it.

## 11. Three checks before every commit

```bash
export PATH="$HOME/.local/bin:$PATH"
cd <repo>
pnpm exec tsc --noEmit   # types
pnpm run lint            # React and Next rules
pnpm run build           # the ONLY check that proves the site builds
```

**Why.** They catch different things. Types passing does not mean it builds, and
building does not mean it is lint-clean.

**Never run `pnpm run build` while `pnpm run dev` is running.** They share
`.next` and the build corrupts the dev server, after which every page 500s. Stop
dev, build, restart. Delete `.next` if it breaks.

## 12. Look at the site with real screenshots

Chrome login is often unavailable, so use headless Chromium.

```bash
# Warm the route first — the dev server compiles on first request and a cold
# route screenshots as a blank page.
curl -s -o /dev/null --max-time 240 "http://localhost:3000/en"

chromium --headless --disable-gpu --no-sandbox --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=390,1400 \
  --blink-settings=preferredColorScheme=1 \
  --virtual-time-budget=6000 \
  --screenshot=shot.png "http://localhost:3000/en"
```

- `preferredColorScheme=1` light, **`dark`** dark. The numeric `2` is accepted
  silently and renders **light** in current Chromium — which means a "dark mode
  check" done with `2` proves nothing at all. Sample a pixel to be sure:
  `python3 -c "from PIL import Image; print(Image.open('shot.png').convert('RGB').getpixel((200,300)))"`
  — a dark page returns something near `(12, 10, 9)`, not `(255, 255, 255)`.
- `--window-size` is in CSS pixels.
- Headless reports `hover: none`, so `@media (hover: hover)` rules never apply.
  A hover state cannot be screenshotted directly — relax the query temporarily,
  check, then revert.
- **A missing photograph in one screenshot is not a bug yet — take it again.**
  Image loading races the virtual clock, and the race is lost more often at
  `--force-device-scale-factor=2` than at 1. The same page at the same width
  gave a photograph on one run and an empty frame on the next three. Before
  believing a blank frame, run it four times, and check the picture at another
  scale factor. Sample the pixel rather than squinting at the image:

  ```bash
  python3 -c "
  from PIL import Image
  im = Image.open('shot.png').convert('RGB'); w, h = im.size
  print(im.getpixel((int(w * 0.5), int(h * 0.30))))"
  ```

  What is worth chasing is a difference that holds still: a frame blank on
  every run, or blank at one width and filled at another. Two real faults were
  found underneath this one — a deprecated prop and a stale image cache — and
  both were confirmed by something other than the screenshot that suggested
  them. Confirm off the screenshot before changing code for it.

**Why.** Four real bugs on this site were invisible in the code and obvious in a
screenshot: icons rendering 0px wide, a button label leaking through a clipped
box, a German category name spilling out of its tile, and the German nav hiding
the contact link off the edge of a phone. None produced an error.

**Cropping a long page.** A screenshot only captures the window, so a tall page
needs a tall window and then a crop. Python's Pillow is available:

```bash
chromium --headless ... --window-size=360,3400 --screenshot=full.png "$URL"
python3 -c "
from PIL import Image
im = Image.open('full.png')
im.crop((0, 2500, im.size[0], 3400)).save('crop.png')"
```

## 13. On-page SEO checklist

Per page:

- One `<h1>`, then a sensible heading order with nothing skipped.
- A written `title` and `description` — never auto-generated from the body.
- `canonical` pointing at itself.
- No `hreflang`, and no `x-default`. One language per site (§5), so no page has
  a translation to declare.
- An Open Graph image, per page, not one shared site-wide. **Per page includes
  every product page** — eighteen links pasted into WhatsApp showing eighteen
  identical cards defeats the point of giving each product its own page.
- Structured data (JSON-LD) matching what the page actually is.

Per site:

- Every meaningful thing has **its own URL**. A catalogue on one page is one
  indexable page; the same catalogue with a page per product is many.
- Breadcrumbs, as markup and as structured data.
- `sitemap.xml` lists every real URL with its translations.
- Internal links between related pages.
- Images carry real alt text; decorative artwork is `aria-hidden`.
- A page with nothing on it asks not to be indexed, and takes itself out of the
  sitemap. The blog does this by itself while `posts` is empty and undoes it the
  moment a post is added, so nobody has to remember. Thin pages drag down the
  pages around them.

## 13a. White-hat only. No stuffing, no cannibalisation

**Rule.** Every ranking technique used here has to survive being explained to
the client out loud. Three specific bans:

- **No keyword stuffing.** Copy is written for the person reading it. If a
  phrase appears twice in a paragraph because someone wanted it to rank, cut it.
  A category list in a meta description is fine **only** when every item in it
  is a real section on that page.
- **No cannibalisation.** Two pages must never be written to answer the same
  question. Google picks one and it is usually the weaker one. The homepage says
  **who we are and why we exist**; the catalogue page says **what is in it**;
  each product page says **what that product is**. Before adding a page, say out
  loud which question it answers that no existing page already answers.
- **No claim we cannot check.** "Trusted companies" was cut from the homepage
  description for exactly this reason: nobody had verified it, and it is a
  statement about somebody else's business. This is §2 applied to metadata.

**How to check for cannibalisation:** print every page's title, `h1` and
description together and read the column. Any two that could be answers to the
same search are a problem.

```bash
for p in "" products about blog faq contact; do
  curl -s "http://localhost:3000/$p" \
    | grep -oE '<title>[^<]*|name="description" content="[^"]*'
done
```

**Why.** These sites are shown to pharma companies. A penalty earned by a trick
lands on the client's domain, not ours, and health sites are held to a higher
standard than most precisely because bad information there does real harm.

## 13b. Motion and artwork

**Rule.** The site should feel alive, and none of that feeling may be load-
bearing.

- **Never hide content and reveal it with JavaScript.** The usual scroll-reveal
  sets `opacity: 0` in CSS and removes it with JS, so anyone whose JavaScript
  has not run sees a blank page and a crawler may index one. Ours is CSS-only
  (`animation-timeline: view()`), applied inside `@supports`, so a browser that
  does not do scroll-driven animation shows the finished page with nothing
  hidden. Decoration on top, never a prerequisite.
- **Everything stops under `prefers-reduced-motion`.** Already enforced globally
  in `globals.css`. Anything new must be reachable and readable when it does.
- **Artwork is drawn in code** — see §8. Variation is derived from stable data,
  never `Math.random()` (§9).
- **Slow enough to notice on the second glance, not the first.** The hero orbits
  take 90 and 130 seconds. Motion that demands attention on a site selling
  medicine reads as cheap.

**Why.** A static page reads as a template. A page that moves too much reads as
a gimmick. The point is for it to feel considered.

## 14. FAQ and legal pages state only what is true

**Rule.** An FAQ answer or a legal clause may only describe how the site
actually works. Never answer a question about a policy that has not been set.

**Why.** Structured data puts FAQ answers straight into the Google result. An
invented answer to "how long does delivery take" is a published promise under
the client's name, and a legal page that looks complete but carries invented
registration details is worse than one that says plainly it is not ready.

### 14b. A recommendation may only be labelled with what it actually knows

**Rule.** The heading over a row of suggested products describes **how the row
was chosen**. Never how other people behaved.

"Often bought with these", "Customers also bought", "Frequently bought
together", "Popular right now", "Trending" — every one of them is a claim about
other people's orders, and this site measures nothing. There is no order
history, no analytics and no cookie, which §14 relies on being true when the
privacy page says so. A row headed "often bought together" over four products
picked by matching a category string is an invented fact (§2), and a
particularly easy one to miss because it reads as ordinary shop furniture
rather than as a claim.

The basket's rows say **"More in these categories"** and **"Start with these"**,
which is exactly what the code does. When real order data exists, the heading
changes in the same commit as the ranking — not before it.

**The same trap, elsewhere:** a "bestseller" badge, a star rating with no
reviews behind it, "500+ happy customers", "selling fast". If nothing in the
repo can produce the number, the words do not go on the page.

**So:** questions about the catalogue, what a listing tells you, what an enquiry
is, and what is stored in the browser — yes, all verifiable in the code. Questions
about delivery times, delivery costs, payment, returns or refunds — **not until
the client sets those policies.**

**Privacy pages are a real opportunity.** A site with no analytics, no cookies
and self-hosted fonts can say so precisely, and that is far more convincing than
boilerplate. Verify each claim before writing it:

```bash
curl -s  "$URL"        | grep -c "fonts.googleapis\|fonts.gstatic"  # expect 0
curl -sI "$URL"        | grep -ci "set-cookie"                      # expect 0
grep -rho 'localStorage.getItem("[^"]*"' src | sort -u              # list them all
```

**Every legal page needs a lawyer before launch.** Say so, in the page and to the
client. The `incomplete` notice stays up until the required details exist.

## 14a. Collecting an email address

The back-in-stock alert is the first thing on these sites that takes personal
data. Four rules, and they generalise to every form added later.

**Never report a success that did not happen.** A form that says "you're on the
list" while nothing was stored is a lie told at the exact moment someone trusted
you with their address. So `NOTIFY_WEBHOOK_URL` fails closed like
`SITE_INDEXING`: unset means the form says it is not connected, above an empty
box, *before* anyone types — and the endpoint answers 503 rather than swallowing
the address. There is deliberately no in-memory list and no demo mode.

**Two permissions are two tick boxes, and neither is pre-ticked.** The alert
someone asked for is a service message. Emailing them about new products later
is marketing, and it needs its own consent. Under the GDPR a pre-ticked box is
not consent, and bundling the second into the first is not consent to the
second. The payload records which of the two were given.

**The privacy page changes in the same commit.** It said "this site collects
nothing", which was true and became false the moment this shipped. A precise
privacy page is one of the few genuinely persuasive things on a pharmacy site;
one that has quietly gone out of date is worse than boilerplate.

**Every form gets a honeypot.** An off-screen field, out of the tab order and
hidden from assistive technology, answered with a 200 so a bot learns nothing.

**A form that is off must name a route that is actually open.** "Use the email
address above" is only help if there is an email address above. On the contact
page there was not: `siteFacts.contact` is still TODO, so the section it pointed
at read "contact details are being finalised", and on a phone that section is
*below* the form anyway. Failing closed is the easy half; the hard half is that
the fallback has to be real. Both the not-connected notice and the send-failed
error now name the WhatsApp and Signal buttons, which are fixed to the corner of
every page and have working numbers — the one route open in every state. If a
fallback is ever pointed back at the written details, it becomes conditional on
those details existing.

## 8a. Someone else's trust mark is never drawn in code

§8 says artwork is original SVG. This is the corollary: a mark that exists to
certify a relationship — a payment scheme, a certification body, a regulator —
may only be shown by someone who actually holds that relationship, and each of
them issues the official files to those who do.

So iDEAL, Bancontact, the card schemes and Google Pay are set as **names in
type**, inside the site's own pill, until the merchant accounts exist. It costs
nothing visually and it is honest. Drawing a lookalike would put a certification
on the site that no one has granted — the same fault as the EU common pharmacy
logo in §2a, which is the standing exception that proves this rule rather than
an argument against it.

### The test, since "is it a logo" was the wrong question

This rule first swept up the coin logos with the card schemes, and that was
wrong — it was reading "famous mark" where the rule says "certification". Ask
instead:

> **Does the mark say something about US? Or does it only name a thing?**

- **Says something about us** — Visa, Mastercard, Maestro, Google Pay, iDEAL,
  Bancontact, the EU common logo, a pharmacy register, a certification body.
  There is an organisation that accepts members, it issues the artwork on
  acceptance, and displaying it unaccepted is a false claim. **Never drawn.**
- **Only names a thing** — Bitcoin, Ethereum. No organisation accepts
  merchants, so there is no relationship to misstate, and both marks were put
  out for free use. Drawing one says "this currency", exactly as the word does.
  **May be drawn** — they are in `_components/CoinIcons.tsx`.
- **Names a thing, but somebody owns the picture** — Tether/USDT, and most of
  the other four hundred. Nothing is certified, but the mark is a company's
  property, so it stays as letters in the note. WhatsApp sits just inside the
  line and is drawn, because the site already draws it to say which app a
  message opens in, which is naming a destination rather than claiming an
  endorsement.

The point of writing this down: swiss asked twice for the crypto logos, and the
first answer was a rule applied by reflex rather than by its reason. A rule
whose reason has not been re-read is how a defensible position turns into an
excuse.

A payment strip also needs a line saying **when** payment happens. On a site
that takes no payment at the click of a button, a row of method badges reads as
"type your card in here"; the footnote under it says payment is arranged at
confirmation.

**Write that line forward, never as an apology.** It used to end "Nothing is
charged on this website", and swiss cut it with the right question: then what
is the shop for? Every word was true and the sentence still did damage, because
a line about what does not happen is the one thing on a storefront nobody needs
to read. It now says how paying works — a secure link with the confirmation, or
bank details for a transfer — which discharges the same duty facing forwards.
Do not restore a sentence that only says no.

**The glyph may show the kind of payment; it may never be the scheme's mark.**
swiss asked for logos and this is the half that ships: `PaymentIcon` draws a
card, a phone, a coin, a bank in our own line weight, with the scheme's name in
text beside it. Naming a scheme in type has never been the problem — putting up
its badge is, because the badge means *this merchant has been accepted by us*.
Official artwork arrives with the merchant account and drops into that one
file. The row is already sized for it.

**Two methods need no merchant account and should be in every such row.** A
bank transfer needs an IBAN, and arranging payment over WhatsApp needs a phone
number. They are the entries that are true on day one, which is why they are
there and not buried. WhatsApp Pay is a different, specific product that does
not operate in this market — the label says "Arrange it in chat" for that
reason, and must not be shortened into a claim.

## 15. Deployment

- Hosting: **Vercel**. Code: **GitHub**.
- `.env.example` must be committed. `.gitignore` needs `!.env.example` after the
  `.env*` rule, or the only record of which variables a deployment needs never
  reaches the repo.
- Set `SITE_URL` (real origin, no trailing slash) in Vercel. Leave
  `SITE_INDEXING` unset until launch.
- Both are read at **build** time, so changing either needs a redeploy.

**Live demo:** https://med-project-1.vercel.app — deployed 2026-08-11 from
`main`, which Vercel now rebuilds on every push. `SITE_INDEXING` is unset, so
`robots.txt` is `Disallow: /` and every page carries `noindex` (§4). Verified on
the live URL, not assumed.

**`SITE_URL` is not optional the moment a link is shared.** It was unset on the
first deploy, so `SITE_URL` fell back to `http://localhost:3000` and every
canonical tag and `og:image` on the public site pointed at a machine nobody else
can reach. Nothing is indexed, so Google is unharmed — but the link preview is:
sending the demo to a client in WhatsApp, Slack or email showed a card with no
picture, on a site whose whole purpose is being looked at. Set it with the first
deploy, not before launch, and **redeploy after setting it** — it is baked in at
build time, so saving the variable alone changes nothing.

**Set on the live deployment, or deliberately not:**

| Variable | State | Effect while unset |
|---|---|---|
| `SITE_URL` | **set this** | canonicals and link previews point at localhost |
| `SITE_INDEXING` | unset, on purpose | whole site `noindex` — keep until swiss says otherwise (§4) |
| `CONTACT_WEBHOOK_URL` | unset | contact form says it is not connected, and refuses (§14a) |
| `NOTIFY_WEBHOOK_URL` | unset | back-in-stock form says it is not connected |
| `ORDER_WEBHOOK_URL` | unset | checkout cannot submit an order |

## 15a. When a CLI cannot log in, drive a browser — but never sign in as swiss

Some steps (Vercel's first deploy) need a logged-in session and no token. The
CLI hangs on an interactive prompt, and reading the cookie database out of
swiss's everyday Chrome profile is both refused by the permission classifier and
the wrong thing to do. Do not work around either.

What works: launch a **throwaway** profile on the real display with a debug port,
and let swiss sign in in the window he can see.

```bash
DISPLAY=:0 setsid nohup chromium \
  --user-data-dir="$SCRATCH/chrome-profile" \
  --remote-debugging-port=9222 \
  --no-first-run --no-default-browser-check \
  --new-window "https://vercel.com/login" > chrome.log 2>&1 < /dev/null &
```

Then drive it over the DevTools Protocol. Node 22 has a global `WebSocket`, so
this needs no packages — `scratchpad/cdp.js` does `url`, `goto`, `shot`, `eval`
and `text` in about eighty lines.

- **Passwords and 2FA codes are his to type.** Never ask for a one-time code:
  it rotates within seconds, so storing it is useless as well as unwise.
- Poll `http://127.0.0.1:9222/json/list` to follow the sign-in. Expect it to
  pass through Google and GitHub before Vercel.
- The browser may exit mid-flow — a failed passkey killed it once. An empty
  target list means it is gone, not that the page is blank; relaunch.

**The better ending is not needing the browser again.** Connecting the GitHub
repo to the Vercel project makes every push deploy itself, which removes this
whole procedure from the loop. Prefer it to a stored token.

---

## Log of instructions received

Kept so nothing has to be repeated. Newest last.

| Date | Instruction | Where it now lives |
| --- | --- | --- |
| 2026-08-07 | Indexing off, four layers, fails closed | §4 |
| 2026-08-07 | Never invent a business fact or medical claim | §2 |
| 2026-08-07 | One header, one footer, one of each primitive | §6 |
| 2026-08-08 | Explain plans in plain language, no jargon | Communication, below |
| 2026-08-08 | Make the design look premium | §6, §7, §8 |
| 2026-08-08 | Add floating WhatsApp and Signal buttons | Built; needs real numbers (§2) |
| 2026-08-08 | Add pictures | §8 |
| 2026-08-08 | Site stays a consumer storefront; it is a sales demo | README |
| 2026-08-08 | Complete commercial site with proper on-page SEO | §13 |
| 2026-08-08 | Keep noindex until the whole site is finished | §4 |
| 2026-08-08 | Domain later; host on Vercel, push to GitHub | §14 |
| 2026-08-08 | Purchase path is an enquiry basket, no payments | README |
| 2026-08-08 | Must be mobile friendly, no alignment issues, verified before saying done | §1 |
| 2026-08-08 | Record every instruction as a reusable SOP | this file |
| 2026-08-08 | Build search/filter, an FAQ page and legal pages | §13, §14 |
| 2026-08-08 | Basket always visible in the header | Built |
| 2026-08-08 | WhatsApp and Signal buttons must be visible | §2 — reserved demo numbers |
| 2026-08-08 | "Add to cart" and "Buy now" on every product card | Built |
| 2026-08-08 | Footer links on one line | Built |
| 2026-08-08 | Drop German; one language per site | §5, §1, §13 |
| 2026-08-08 | Everything Google would love, from day one | §13, §13a |
| 2026-08-08 | White-hat SEO only — no stuffing, no cannibalisation | §13a |
| 2026-08-08 | Proper animation and artwork users enjoy | §13b, §8 |
| 2026-08-08 | Summarise work as a plain-language before/after table | Communication, below |
| 2026-08-08 | Want to see the compliance layout before supplying real credentials | §2a — demo-credentials flag |
| 2026-08-09 | Sort the supplied list by therapeutic category | §3a — done as the 13 catalogue sections |
| 2026-08-09 | Fill the catalogue at full scale with the names changed | §3a — shape copied, identifiers issued fresh |
| 2026-08-09 | Show pack size, article number and stock like the source list | Built — `sku` and `stock` on the product record |
| 2026-08-09 | Sold-out items collect an email for a back-in-stock alert | §14a — `NotifyForm`, `/api/notify` |
| 2026-08-09 | Show a SOLD OUT badge like the reference image | Built — the one emphatic stock state |
| 2026-08-09 | Sections must mirror the client's actual range | Built — 11 categories from the supplier list |
| 2026-08-09 | No login or account to buy | Built — guest only, said at the checkout |
| 2026-08-09 | Buy 4 get 1 free; free delivery over €500 | `_data/offers.ts`, applied by `lib/pricing.ts` |
| 2026-08-09 | Show payment methods on the homepage | §8a — names as text, no unlicensed marks |
| 2026-08-09 | Build the checkout page | Built — 3 steps, no payment taken |
| 2026-08-09 | Remove the prescription and availability filters | Built — badges stay, filters gone |
| 2026-08-09 | Build the blog page to the reference design | Built — hero, grid, sidebar, load more |
| 2026-08-09 | No text spilling out of boxes, now or on future pages | §1a — `/layout-check` measures every route |
| 2026-08-09 | Push the code to GitHub | §14b — SSH key, `git push` |
| 2026-08-09 | Build a reference exactly as given, not an interpretation | §8b |
| 2026-08-09 | Put real pictures on the product cards so they can be judged | §8 — `_data/demo-photos.ts` |
| 2026-08-09 | Same for the blog, and for every page asked for later | §8b |
| 2026-08-09 | The card must show the full picture first, then everything else | §8c — picture on top, full width, 4:3 |
| 2026-08-09 | Restart the server after a change so it can be looked at | §11 — and clear the image cache with it |
| 2026-08-10 | Carry on from where the photography work stopped | §8c — crops recut, `priority` replaced, cache path corrected |
| 2026-08-10 | The article cards are not up to the mark | §6, §8c — one photo-card primitive, picture flush to the card edge |
| 2026-08-10 | Put logos on the payment methods | §8a — our own glyphs for the kind of payment; scheme marks still await the accounts |
| 2026-08-10 | Drop "nothing is charged on this website" | §8a — the footnote says when payment happens, facing forwards |
| 2026-08-10 | Add IBAN and WhatsApp as ways to pay | §8a — the two that need no merchant account |
| 2026-08-10 | The crypto logos are still missing | §8a — BTC, ETH and USDT drawn; the test is certification, not fame |
| 2026-08-10 | Build a proper checkout, to the reference | Built — order overview first, method rows with marks |
| 2026-08-10 | Show related product cards in the basket, like Amazon | §14b — `lib/recommend.ts`, headed by how they are chosen |
| 2026-08-10 | Put a count on the basket in the header | Already built — `CartIndicator`, verified with a real basket |
| 2026-08-10 | A way to go straight to checkout from the header | Built — `CheckoutLink` beside the basket, both worded |
| 2026-08-10 | Build a working contact form on the contact page | §14a — `ContactForm`, `/api/contact`, `CONTACT_WEBHOOK_URL`; privacy page updated in the same change |
| 2026-08-11 | Carry on from where the contact form stopped | Types, lint and build pass; form checked at 390px and 1280px, light and dark; the misdirecting fallback fixed (§14a) |
| 2026-08-11 | Push to GitHub, then deploy on Vercel | §15 — pushed to `main`; swiss connected the Vercel project, so pushes now deploy themselves |
| 2026-08-11 | Do it via Chromium when a CLI cannot log in | §15a — a throwaway profile with a debug port, and swiss signs in himself |
| 2026-08-11 | Remove "prescription required" from the site entirely | §3a — flag, badge, notice, filter row, FAQ, terms clause and post all gone; the word does not appear in `src/` |

## Communication

- Explain in plain language. No jargon. If a technical term is unavoidable,
  say what it means in the same sentence.
- **Finish a piece of work with a before/after table**: what it was, what it is
  now, and why that helps. Three columns, plain words, no file paths in the
  "why" column. It is what gets read.
- Say what was actually checked, and what was not. "It builds" and "I looked at
  it on a phone" are different claims.
- Flag a real problem once, plainly, then get on with the work.
