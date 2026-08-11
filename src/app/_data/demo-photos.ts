/**
 * DEMO PLACEHOLDER photography.
 *
 * ── WHAT THESE ARE ───────────────────────────────────────────────────────────
 *
 * Every file in `/public/demo` is cut from the single reference photograph
 * swiss supplied on 2026-08-09. They stand in for product photography that does
 * not exist yet, so the cards, the blog grid and the hero can be judged with
 * real pictures in them rather than drawings.
 *
 * They are DEMO PLACEHOLDERS in the §2 sense: not a photograph of any product
 * this site sells, and never to be presented as one.
 *
 * ── WHAT WAS RETOUCHED OUT, AND WHY IT HAD TO BE ─────────────────────────────
 *
 * The carton in the reference read "Health you can trust." That is a health
 * claim, printed on a pack, on a site selling medicine — §8 says a claim in a
 * photograph is still a claim, and §2 says we do not make one we cannot stand
 * behind. It is gone from the carton face in both heroes.
 *
 * The bottle label also carried a line of text that was not words, only the
 * shape of them. Harmless, but on a card meant to be judged it reads as a
 * mistake, so it is smoothed back to a blank label. What is left on the label —
 * "DIETARY SUPPLEMENT", "60 CAPSULES" — is descriptive and claims nothing.
 *
 * Every crop below is cut from the retouched master, so nothing can reappear in
 * one of them. Cut new ones the same way.
 *
 * ── WHY THEY ARE KEPT AWAY FROM `product.image` ──────────────────────────────
 *
 * `Product.image` is the real photograph of a real pack. It feeds the product
 * schema a search engine reads, so putting a placeholder there would publish a
 * picture of one thing as a picture of another — exactly the invented fact §2
 * forbids. These are presentation only: they are chosen at render time, never
 * stored on the product record, and never reach structured data.
 *
 * When real photography arrives, set `image` on the product record. It takes
 * precedence automatically and these disappear with no other change.
 *
 * ── WHY THE CHOICE IS A HASH, NOT `Math.random()` ────────────────────────────
 *
 * A random pick would choose one picture on the server and a different one in
 * the browser, and React would tear the markup down and rebuild it (§9). A hash
 * of the slug gives the same product the same picture forever — so a card does
 * not change under a returning customer, and a screenshot taken today still
 * matches the page tomorrow.
 */

export type DemoPhoto = {
  src: string;
  width: number;
  height: number;
};

/**
 * Packs, strips and capsules — for product cards.
 *
 * Six rather than one: a catalogue page shows a dozen cards at a time, and the
 * same picture twelve times reads as a broken page rather than a designed one.
 *
 * ── EACH ONE IS A COMPOSED SHOT, NOT A DETAIL ────────────────────────────────
 *
 * These were recut on 2026-08-09. The first set was six close-ups — a bottle
 * cap filling the frame, a corner of a carton — and on a card they read as a
 * picture that had failed to load rather than a photograph of a product. Every
 * crop now contains at least one whole object with room around it, and every
 * one is 4:3, the shape of the frame it lands in, so `object-cover` has nothing
 * left to trim.
 *
 * Three of them were recut again on 2026-08-10, because the first pass fixed
 * the rule in the wrong place: it was written into this file while 04, 05 and
 * 06 still cut the bottle in half at the frame edge. Laying all six out side by
 * side is what showed it — on their own each looked like a photograph, and only
 * together was it obvious that half of them were fragments. The bottle is the
 * subject; a prop may run off the edge, the subject may not. Contact-sheet the
 * set after any recut, rather than judging one crop at a time:
 *
 *     python3 -c "
 *     from PIL import Image
 *     ims=[Image.open(f'public/demo/product-0{i}.jpg').resize((300,225)) for i in range(1,7)]
 *     s=Image.new('RGB',(900,450),'white')
 *     for i,im in enumerate(ims): s.paste(im,((i%3)*300,(i//3)*225))
 *     s.save('/tmp/contact.png')"
 *
 * The rule this is really an instance of: a placeholder has to be able to
 * stand in for the real thing. A fragment cannot, because no product
 * photographer would ever deliver one.
 */
export const demoProductPhotos: readonly DemoPhoto[] = [
  { src: "/demo/product-01.jpg", width: 1100, height: 825 },
  { src: "/demo/product-02.jpg", width: 820, height: 615 },
  { src: "/demo/product-03.jpg", width: 788, height: 591 },
  { src: "/demo/product-04.jpg", width: 848, height: 636 },
  { src: "/demo/product-05.jpg", width: 1180, height: 885 },
  { src: "/demo/product-06.jpg", width: 1244, height: 933 },
];

/**
 * Texture and light rather than packaging — for article cards.
 *
 * An article about choosing a strength should not be illustrated with a photo
 * of a specific pack: the picture would imply the article is about that
 * product. Leaves, marble and daylight carry the section without making a
 * claim.
 *
 * ── WHY THE PACKS ARE BACK IN THEM, AND WHAT REPLACED THE RULE ───────────────
 *
 * All six were recut on 2026-08-10 and the packaging-free version of the rule
 * did not survive it. A card here paints about 700 device pixels wide, and the
 * bottle sits dead centre of the one reference photograph — so every crop that
 * avoids it entirely tops out around 500px and paints soft. That is what swiss
 * was looking at when the cards were called not up to the mark: the pictures
 * were being enlarged past what they had.
 *
 * A blurred picture is a worse lie about the design than a pack in shot, so the
 * rule is now the narrower and more honest one:
 *
 *   No sharp, legible brand name as the subject of the frame.
 *
 * Sliced-through lettering is out under §8c anyway — it reads as a crop error
 * wherever it appears — and a pack sitting in a wider scene is ordinary
 * editorial photography, not a claim that the article is about that product.
 *
 * **What would actually fix this: a second reference photograph.** One master
 * cannot furnish a catalogue and a magazine both, which is why these still echo
 * the product cards more than they should. One more scene — no packaging in it
 * at all — and this file gets six genuinely editorial crops with no other
 * change. Worth asking for before the blog is shown to anyone.
 *
 * These are 16:10, the shape of `PostArt`'s frame, for the reason in §8c.
 */
export const demoPostPhotos: readonly DemoPhoto[] = [
  { src: "/demo/post-01.jpg", width: 1120, height: 700 },
  { src: "/demo/post-02.jpg", width: 700, height: 437 },
  { src: "/demo/post-03.jpg", width: 1120, height: 700 },
  { src: "/demo/post-04.jpg", width: 1120, height: 700 },
  { src: "/demo/post-05.jpg", width: 1120, height: 700 },
  { src: "/demo/post-06.jpg", width: 736, height: 460 },
];

/** The products hero. The whole arrangement, uncropped. */
export const demoHeroPhoto: DemoPhoto = {
  src: "/demo/hero-products.jpg",
  width: 1396,
  height: 1204,
};

/**
 * The blog hero. A different framing of the same scene on purpose — the two
 * heroes share a layout, so sharing the picture as well would make the blog
 * look like the catalogue with the words swapped.
 *
 * ── RECUT 2026-08-10, AND WHY ────────────────────────────────────────────────
 *
 * The first version of this file was PORTRAIT, 1194×1350, and every frame it
 * lands in is landscape: roughly 3:2 on a wide screen and 1.45:1 on a phone.
 * `object-cover` closed that gap by slicing the bottle down its left edge, so
 * the blog hero showed half a pack with the label reading "ELLNESS" — the same
 * fault that had already been found and fixed in the six product crops, left
 * standing here because the heroes were never laid out beside them.
 *
 * It is now 3:2, cut from the retouched master, with the bottle, the carton
 * and the capsule strip all whole and only props running off the edge. The
 * lesson is the one already in §8c: the frame matches the file, and a set of
 * crops is judged as a set — including the ones that are not in the set you
 * happen to be looking at.
 */
export const demoBlogHeroPhoto: DemoPhoto = {
  src: "/demo/hero-blog-wide.jpg",
  width: 1200,
  height: 800,
};

/** A small, stable integer from a string. Same input, same output, always. */
function hash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) {
    h = (h * 31 + value.charCodeAt(i)) % 100000;
  }
  return h;
}

/**
 * The placeholder for a given slug. Deterministic, so it is stable across a
 * reload, across the server and the browser, and across a redeploy.
 */
export function pickDemoPhoto(
  photos: readonly DemoPhoto[],
  slug: string,
): DemoPhoto {
  return photos[hash(slug) % photos.length];
}
