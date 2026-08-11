import Image from "next/image";
import type { Product } from "../_data/products";
import { demoProductPhotos, pickDemoPhoto } from "../_data/demo-photos";

/**
 * The picture on a product card.
 *
 * A real photograph wins whenever the product record has one. Until then the
 * card shows DEMO PLACEHOLDER photography — see `_data/demo-photos.ts` for what
 * that means and why it is deliberately kept off the product record.
 *
 * ── WHY A PHOTOGRAPH AND NOT A DRAWING ───────────────────────────────────────
 *
 * This used to draw the pack instead. The drawing was defensible on its own
 * terms — no licence, re-tints itself in dark mode, claims nothing — but it
 * answered a question nobody had asked. A card cannot be judged with a
 * placeholder that looks nothing like what will eventually sit there: the
 * weight of a photograph against the text, how much of the card it should take,
 * whether the price still reads first. That is the whole point of a demo.
 *
 * So: real pictures, marked plainly in the data layer as standing in for
 * photography that does not exist yet.
 *
 * ── WHY THE ALT TEXT IS EMPTY ────────────────────────────────────────────────
 *
 * `alt=""` marks a picture as decoration, which is the honest reading here: the
 * photograph is not of this product. Describing it would tell a screen reader
 * about a pack that is not the one being bought, and the name, strength and
 * pack size sit next to it in real text anyway. When a real photograph lands on
 * the record it brings its own alt text with it.
 */
export function ProductMedia({
  product,
  lead = false,
}: {
  product: Product;
  /**
   * True where this is the main picture at the top of a product page.
   *
   * It changes two things, and both matter. The picture is fetched with the
   * page instead of waiting for a scroll — the catalogue's default of lazy is
   * right for a dozen cards below the fold and wrong for the one image a
   * visitor has actually come to look at, which otherwise paints as an empty
   * box. And it is half the screen on a wide layout rather than a card's
   * width, so the browser is told to fetch a bigger file.
   *
   * `preload`, NOT `priority`. Next 16 deprecated `priority` and the dev
   * server prints the fact on every request of this page. `preload` is the
   * documented replacement and fits this exact case: it puts a `<link>` in the
   * head so the fetch starts before the body is parsed, and the docs reserve
   * it for the one image that is unambiguously the Largest Contentful Paint —
   * which the picture at the top of a product page is. Do not also set
   * `loading` or `fetchPriority` here; the docs say those two supersede it
   * rather than reinforce it. The lazy branch below is untouched by any of
   * this, because `preload` defaults to false.
   */
  lead?: boolean;
}) {
  const { image } = product;

  /*
   * One frame, 4:3, everywhere this appears — the card and the product page.
   *
   * There was a second, taller frame for the card while the picture sat in a
   * narrow column beside the text. It cropped a landscape photograph down to a
   * sliver of a bottle, so both the column and the frame are gone. 4:3 is the
   * shape of the photographs themselves, which is what makes them arrive whole
   * rather than cut.
   */
  const frame = "media-tile aspect-[4/3]";

  // The real thing, when it exists.
  if (image) {
    return (
      <div className={frame}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="h-full w-full object-cover"
          {...(lead ? { preload: true } : { loading: "lazy" as const })}
          sizes={
            lead
              ? "(min-width: 64rem) 34rem, 92vw"
              : "(min-width: 64rem) 22rem, (min-width: 40rem) 45vw, 92vw"
          }
        />
      </div>
    );
  }

  const photo = pickDemoPhoto(demoProductPhotos, product.slug);

  return (
    <div className={frame}>
      <Image
        src={photo.src}
        alt=""
        width={photo.width}
        height={photo.height}
        className="h-full w-full object-cover"
        /* On a card: a dozen of these are on screen at once and below the
           fold, so they load as the page is scrolled rather than competing
           with the copy for the first bytes. As the lead picture on a product
           page it is the opposite — see `lead` above. */
        {...(lead ? { preload: true } : { loading: "lazy" as const })}
        /* Full card width now, not a third of it — a stale `sizes` would have
           the browser fetch a picture a third the size it paints and upscale
           it, which looks exactly as soft as it sounds. */
        sizes={
          lead
            ? "(min-width: 64rem) 34rem, 92vw"
            : "(min-width: 64rem) 22rem, (min-width: 40rem) 45vw, 92vw"
        }
      />
    </div>
  );
}
