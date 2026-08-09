import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { copy } from "@/dictionaries";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** The line under the title on the share card. Written for this page only. */
const subtitle = "How the marketplace works.";

export default function Image() {
  return ogImage(copy.about.title, subtitle);
}
