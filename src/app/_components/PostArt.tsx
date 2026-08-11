import Image from "next/image";
import { demoPostPhotos, pickDemoPhoto } from "../_data/demo-photos";

/**
 * The picture at the top of an article card.
 *
 * The reference design for the blog used photography, and this now does too.
 * It previously drew a mark per section instead — a defensible idea that
 * answered the wrong question: a demo exists so the design can be judged, and a
 * drawing cannot show how a photograph will sit against a headline, how much of
 * the card it should take, or whether the date still reads at the foot.
 *
 * ── DEMO PLACEHOLDER ─────────────────────────────────────────────────────────
 *
 * Cut from the single reference photograph — see `_data/demo-photos.ts`.
 * Texture and daylight rather than packaging, on purpose: a photograph of a
 * specific pack above an article about choosing a strength would imply the
 * article is about that product, which is the kind of quiet claim §2 rules out.
 *
 * ── WHY THE SAME POST ALWAYS GETS THE SAME PICTURE ───────────────────────────
 *
 * The choice is a hash of the slug, never `Math.random()`, which would pick one
 * picture on the server and another in the browser and break hydration (§9). It
 * also means the card a reader saw last week has not quietly changed, and a
 * share image generated then still matches the page now.
 *
 * `category` is still taken so the card can go back to a per-section treatment
 * without every caller changing, and so the tag above the title and the picture
 * beneath it stay described by one component signature.
 */
export function PostArt({
  slug,
}: {
  slug: string;
  /** Kept for callers; the section is shown as a tag, not baked into the photo. */
  category?: unknown;
}) {
  const photo = pickDemoPhoto(demoPostPhotos, slug);

  return (
    <div className="media-tile aspect-[16/10]">
      <Image
        src={photo.src}
        alt=""
        width={photo.width}
        height={photo.height}
        className="h-full w-full object-cover"
        loading="lazy"
        sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 45vw, 92vw"
      />
    </div>
  );
}
