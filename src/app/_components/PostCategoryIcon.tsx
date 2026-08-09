import type { PostCategoryKey } from "../_data/posts";

/**
 * A drawn mark for each blog section.
 *
 * Kept separate from `CategoryIcon` rather than sharing it: the blog sections
 * and the product shelves are different sets, and a single component typed
 * against both would let a product category be passed where an article
 * category belongs and still compile.
 *
 * Same rules as the other set — original line drawings, `currentColor` so they
 * re-tint in dark mode, and few enough strokes to survive being shown at 16px
 * in a sidebar row.
 */
const paths: Record<PostCategoryKey, React.ReactNode> = {
  // A capsule.
  supplements: (
    <>
      <rect x="3.5" y="8.6" width="17" height="6.8" rx="3.4" />
      <path d="M12 8.6v6.8" />
    </>
  ),

  // An open book.
  "product-guide": (
    <>
      <path d="M12 6.6C10.4 5.2 8 4.6 4.5 4.6v12C8 16.6 10.4 17.2 12 18.6" />
      <path d="M12 6.6c1.6-1.4 4-2 7.5-2v12c-3.5 0-5.9.6-7.5 2z" />
    </>
  ),

  // Concentric ripple.
  wellness: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M6.6 12a5.4 5.4 0 0 1 10.8 0" />
      <path d="M3 15.6h18" />
    </>
  ),

  // A leaf.
  health: (
    <>
      <path d="M12 20V9" />
      <path d="M12 12.5c0-4 3.2-7 8-7 0 4.8-3.2 7.8-8 7.8z" />
      <path d="M12 16c0-3.2-2.6-5.6-6.4-5.6 0 3.8 2.6 6.2 6.4 6.2z" />
    </>
  ),

  // Rising bars.
  fitness: (
    <>
      <path d="M4 19h16" />
      <path d="M7.5 19v-5M12 19v-8.5M16.5 19v-12" />
    </>
  ),

  // A lightbulb.
  tips: (
    <>
      <circle cx="12" cy="10" r="5" />
      <path d="M9.6 17.4h4.8M10.6 20.2h2.8" />
    </>
  ),
};

export function PostCategoryIcon({
  category,
  size = 18,
}: {
  category: PostCategoryKey;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      // Decorative: the section name is always written beside it.
      aria-hidden="true"
      focusable="false"
    >
      {paths[category]}
    </svg>
  );
}
