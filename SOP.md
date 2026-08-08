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

**Check in both languages.** German words are longer than English. A row that
fits in English overflows in German — this is the single most common way these
sites break.

**Check in both light and dark.**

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
  desktop nav switches on. Six German nav items need ~600px on their own; with a
  wordmark and controls that does not fit a tablet, so this site switches at
  `lg` (1024px), not `md`. Re-measure whenever a nav item is added.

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

## 5. All visible text lives in the dictionaries

**Rule.** No user-facing string is written inside a component. Everything goes in
`src/dictionaries/en.ts`, and `de.ts` is typed against it.

**Why.** A forgotten translation becomes a **build error** instead of an English
sentence appearing on a German page.

**Write German as German**, not a word-for-word translation. Formal "Sie".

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

## 8. Pictures are drawn in code

**Rule.** Artwork is original SVG. No stock photography, no licensed icon sets, no
external image requests.

**Why.** No licence risk on a commercial site, nothing a content policy can block,
no extra requests, and each drawing re-tints itself in dark mode. Also: a
photograph of a medicine pack that does not exist would be a claim about a
product.

Real photographs drop in later without a redesign — `.media-tile` keeps the same
frame and ratio either way, so adding them cannot reflow a grid.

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

- `preferredColorScheme=1` light, `2` dark. Headless defaults to dark.
- `--window-size` is in CSS pixels.
- Headless reports `hover: none`, so `@media (hover: hover)` rules never apply.
  A hover state cannot be screenshotted directly — relax the query temporarily,
  check, then revert.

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
- `hreflang` for every language plus `x-default`.
- An Open Graph image, per page, not one shared site-wide.
- Structured data (JSON-LD) matching what the page actually is.

Per site:

- Every meaningful thing has **its own URL**. A catalogue on one page is one
  indexable page; the same catalogue with a page per product is many.
- Breadcrumbs, as markup and as structured data.
- `sitemap.xml` lists every real URL with its translations.
- Internal links between related pages.
- Images carry real alt text; decorative artwork is `aria-hidden`.

## 14. FAQ and legal pages state only what is true

**Rule.** An FAQ answer or a legal clause may only describe how the site
actually works. Never answer a question about a policy that has not been set.

**Why.** Structured data puts FAQ answers straight into the Google result. An
invented answer to "how long does delivery take" is a published promise under
the client's name, and a legal page that looks complete but carries invented
registration details is worse than one that says plainly it is not ready.

**So:** questions about the catalogue, prescription marking, what an enquiry is,
and what is stored in the browser — yes, all verifiable in the code. Questions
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

## 15. Deployment

- Hosting: **Vercel**. Code: **GitHub**.
- `.env.example` must be committed. `.gitignore` needs `!.env.example` after the
  `.env*` rule, or the only record of which variables a deployment needs never
  reaches the repo.
- Set `SITE_URL` (real origin, no trailing slash) in Vercel. Leave
  `SITE_INDEXING` unset until launch.
- Both are read at **build** time, so changing either needs a redeploy.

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

## Communication

- Explain in plain language. No jargon. If a technical term is unavoidable,
  say what it means in the same sentence.
- Say what was actually checked, and what was not. "It builds" and "I looked at
  it on a phone" are different claims.
- Flag a real problem once, plainly, then get on with the work.
