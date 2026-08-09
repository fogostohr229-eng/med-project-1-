import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { catalogue, productBySlug } from "../../_data/catalogue";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/**
 * A share card per product, not one card shared by all eighteen.
 *
 * A link to a specific product pasted into WhatsApp or Slack shows that
 * product's own name and its own facts. One generic card for the whole
 * catalogue makes every shared link look identical, which is exactly the point
 * of giving each product its own page in the first place.
 */
export function generateStaticParams() {
  return catalogue().map((product) => ({ slug: product.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = productBySlug(slug);

  // The route only exists for slugs in the catalogue, but a card must never
  // render half-built if that ever stops being true.
  if (!product) return ogImage("Product", "");

  // The subtitle is the product's own facts, in the order they appear on the
  // pack. Nothing is invented and nothing is repeated for effect.
  const subtitle = [product.company, product.strength, product.packSize]
    .filter(Boolean)
    .join(" · ");

  return ogImage(product.name, subtitle);
}
