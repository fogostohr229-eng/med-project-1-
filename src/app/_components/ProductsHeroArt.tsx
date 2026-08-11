import Image from "next/image";
import { demoHeroPhoto } from "../_data/demo-photos";

/**
 * The photograph filling the right of the products hero.
 *
 * Built to the reference swiss supplied: copy on the left, the arrangement
 * bleeding off the right edge of the screen, dissolving into the page as it
 * travels left so there is no seam between picture and background.
 *
 * ── DEMO PLACEHOLDER ─────────────────────────────────────────────────────────
 *
 * The photograph is the reference image itself, retouched only to take out a
 * garbled line on the bottle label and a printed claim on the carton — see §2
 * on why an invented claim cannot ship even in a demo. It stands in for
 * commissioned photography and is not a picture of anything this site sells.
 *
 * ── WHY IT BLEEDS RATHER THAN SITTING IN THE COLUMN ──────────────────────────
 *
 * A hero photograph with a visible right-hand edge reads as a picture pasted
 * onto a page. Running it off the screen makes it the page instead. The bleed
 * is a negative margin clipped by `.blog-hero`'s own `overflow: hidden`, so it
 * can never add a sideways scrollbar — `/layout-check` covers this route at all
 * four widths.
 *
 * On a phone there is no room for a column beside the copy, so it drops
 * underneath at a capped height, exactly as the drawn version did. The hero
 * grid is shared with the blog, so neither page can drift from the other (§6).
 */
export function ProductsHeroArt() {
  return (
    <div className="blog-hero-art hero-photo" aria-hidden="true">
      <Image
        src={demoHeroPhoto.src}
        alt=""
        width={demoHeroPhoto.width}
        height={demoHeroPhoto.height}
        /* The largest thing on the first screen of this route, so it is fetched
           with the page rather than after it. Without this the hero paints
           blank and fills in late, which is the single most visible way a page
           can look slow.

           `preload`, not the `priority` this used to say: Next 16 deprecated
           that prop, and it stopped doing anything at all. This is the one
           image on the route that is unambiguously the largest thing on the
           first screen, which is exactly the case the docs keep `preload` for
           — it puts a <link> in the head so the fetch starts before the body
           is parsed. */
        preload
        sizes="(min-width: 60rem) 60vw, 100vw"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
