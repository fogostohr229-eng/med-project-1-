import Image from "next/image";
import { CategoryIcon } from "./CategoryIcon";
import type { Product } from "../_data/products";

/**
 * The picture at the top of a product card.
 *
 * A real photograph wins whenever the product record has one. Until then the
 * card shows drawn artwork: a tinted field, a fine grid, and the category's
 * mark. That keeps the grid looking designed rather than gap-toothed, without
 * showing a photograph of a pack that does not exist.
 *
 * The artwork varies from product to product, which stops a page of six cards
 * looking like one card repeated. The variation is derived from the product's
 * slug — NOT from Math.random(), which would draw one thing on the server and a
 * different thing in the browser and break hydration.
 */

/** Small, stable hash of a string. Same slug always gives the same number. */
function hashSlug(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) % 100000;
  }
  return hash;
}

export function ProductMedia({
  product,
  variant = "tile",
}: {
  product: Product;
  /**
   * "tile" keeps the 4:3 frame used above a stacked card. "row" fills the
   * height of the card beside it instead — a short 4:3 frame next to four
   * lines of text left a band of empty surface under the picture and made
   * every card look unfinished.
   */
  variant?: "tile" | "row";
}) {
  const { image, category } = product;
  const frame = variant === "row" ? "media-tile h-full min-h-[8rem]" : "media-tile aspect-[4/3]";

  if (image) {
    return (
      <div className={frame}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const seed = hashSlug(product.slug);
  // Two decimals of spread, so no two neighbouring cards share a centre.
  const x = 18 + (seed % 55);
  const y = 12 + ((seed >> 3) % 40);
  const angle = seed % 360;

  return (
    <div
      className={frame}
      style={{
        backgroundImage: `radial-gradient(circle at ${x}% ${y}%, var(--accent-wash-strong), transparent 62%), linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)`,
      }}
    >
      {/* A single wide arc, rotated per product. Drawn at low opacity so it
          reads as texture behind the mark rather than as a second symbol. */}
      <svg
        viewBox="0 0 120 90"
        className="absolute inset-0 h-full w-full"
        style={{ opacity: 0.5 }}
        aria-hidden="true"
        focusable="false"
      >
        <g transform={`rotate(${angle} 60 45)`}>
          <circle
            cx="60"
            cy="45"
            r="30"
            fill="none"
            stroke="var(--accent-line)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="60"
            cy="45"
            r="42"
            fill="none"
            stroke="var(--accent-line)"
            strokeWidth="1"
          />
        </g>
      </svg>

      {/* In a row the mark is drawn straight onto the field at a larger size:
          the small white badge reads as a button when it is the only object in
          a tall frame, and a bigger mark fills the space the way the pack
          photograph it stands in for eventually will. */}
      {category ? (
        variant === "row" ? (
          <span className="relative" style={{ color: "var(--accent)" }}>
            <CategoryIcon category={category} size={40} />
          </span>
        ) : (
          <span className="icon-badge relative">
            <CategoryIcon category={category} size={24} />
          </span>
        )
      ) : null}
    </div>
  );
}
