# Website — project med

Next.js 16 (App Router) + TypeScript + Tailwind v4. Deployed to Vercel.

Status: **foundation only.** No product pages exist yet, and the site is
noindex. See "Outstanding decisions" below.

## Running it

This machine has `node` and `corepack` but no `npm`. Use pnpm via corepack:

```bash
export PATH="$HOME/.local/bin:$PATH" && cd /home/swiss/Downloads/website-1-project-med && pnpm run dev
```

Then open http://localhost:3000 — and http://localhost:3000/style-preview for
the design system.

⚠️ **Never run `pnpm run build` while the dev server is running.** They share
the `.next` folder and the build corrupts the dev server, after which every
page 500s. Stop the dev server, build, restart. Delete `.next` if it breaks.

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
    globals.css      ALL design tokens and primitives live here
    layout.tsx       the single shared layout
    robots.ts        indexing switch
    sitemap.ts       indexing switch
    style-preview/   the design system, for approval. Unlinked from nav, always noindex
  lib/
    env.ts           environment switches (fail closed)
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
`.notice`.

Focus rules sit **outside** every `@layer` on purpose — unlayered styles beat
layered ones, so the focus ring always wins over a component's own box-shadow.
Inside `@layer base` it silently lost to `.card`'s shadow, leaving cards with
no visible focus indicator.

## Outstanding decisions

Nothing below is guessed. Each needs swiss's answer before the relevant work
can start.

- **What the products actually are** — no product copy, spec or claim exists
- **Which pages are needed**, and the one action a visitor should take
- **How customers pay** — Stripe Checkout, a hosted store, or an enquiry form
- Every `TODO` in `src/lib/site-facts.ts` (business name, contact, legal name)

The homepage lists these outstanding facts on screen, so they cannot be
forgotten or quietly filled in with something plausible.
