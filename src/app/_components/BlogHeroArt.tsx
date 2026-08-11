import Image from "next/image";
import { demoBlogHeroPhoto } from "../_data/demo-photos";

/**
 * The photograph filling the right of the blog hero.
 *
 * Same treatment as the products hero and the same CSS — copy left, picture
 * bleeding off the right edge and dissolving into the page as it travels left.
 * Sharing `.hero-photo` is the point: two heroes built twice drift apart, and a
 * visitor moving between the catalogue and the blog should not feel the join
 * (§6).
 *
 * ── DEMO PLACEHOLDER ─────────────────────────────────────────────────────────
 *
 * A different crop of the one reference photograph swiss supplied — see
 * `_data/demo-photos.ts`. It stands in for commissioned photography and is not
 * a picture of anything this site sells.
 */
export function BlogHeroArt() {
  return (
    <div className="blog-hero-art hero-photo" aria-hidden="true">
      <Image
        src={demoBlogHeroPhoto.src}
        alt=""
        width={demoBlogHeroPhoto.width}
        height={demoBlogHeroPhoto.height}
        /* Above the fold on this route, so it is fetched with the page rather
           than after it. `preload` rather than the deprecated `priority` — see
           `ProductsHeroArt`, which carries the full reason. */
        preload
        sizes="(min-width: 60rem) 60vw, 100vw"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
