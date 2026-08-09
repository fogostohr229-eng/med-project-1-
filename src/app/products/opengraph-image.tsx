import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { copy } from "@/dictionaries";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** The line under the title on the share card. Written for this page only. */
const subtitle = "Everything in one place, by category.";

export default function Image() {
  return ogImage(copy.products.title, subtitle);
}
