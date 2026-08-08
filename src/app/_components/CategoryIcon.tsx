import type { CategoryKey } from "../_data/products";

/**
 * A drawn mark for each category.
 *
 * These are original line drawings, not photographs and not a licensed icon
 * set: nothing has to be downloaded, nothing can be blocked by a content
 * policy, and they re-colour themselves in dark mode because they inherit
 * `currentColor`.
 *
 * The record is typed against CategoryKey, so adding a category to the
 * dictionaries without drawing its mark is a build error rather than a blank
 * square on the page.
 *
 * Each path is deliberately abstract. A category mark says "this is the pain
 * relief section"; it must not resemble a specific pack, since that would be
 * showing a product that does not exist.
 */
const paths: Record<CategoryKey, React.ReactNode> = {
  // Capsule, split across its middle.
  "pain-relief": (
    <>
      <rect x="3.2" y="8.4" width="17.6" height="7.2" rx="3.6" />
      <path d="M12 8.4v7.2" />
    </>
  ),

  // Thermometer with a rising bulb.
  "cold-flu": (
    <>
      <path d="M14 4.5a2 2 0 1 0-4 0v9.1a3.6 3.6 0 1 0 4 0z" />
      <path d="M16.8 7.5h2.6M16.8 11h2" />
    </>
  ),

  // A leaf with a barred vein — pollen, blocked.
  allergy: (
    <>
      <path d="M19.5 4.5c-7 0-12.4 3.6-12.4 9a5.7 5.7 0 0 0 1.3 3.7C11.8 14 15.3 12 19.5 11" />
      <path d="M4.5 19.5 9 15" />
    </>
  ),

  // A rounded vessel — the stomach, simplified.
  digestive: (
    <>
      <path d="M9 4v4.2a5.4 5.4 0 0 0 1.6 3.8l1.2 1.2a4.6 4.6 0 1 1-6.5 6.5" />
      <path d="M6.6 4h4.8" />
    </>
  ),

  // Sunburst — the shorthand for a supplement.
  vitamins: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" />
    </>
  ),

  // A droplet over a curve — moisture on skin.
  "skin-care": (
    <>
      <path d="M12 3.5s4.6 5 4.6 8.1a4.6 4.6 0 1 1-9.2 0C7.4 8.5 12 3.5 12 3.5z" />
      <path d="M4 20.4c2.6-1.4 5.3-2.1 8-2.1s5.4.7 8 2.1" />
    </>
  ),

  // Heart with a pulse line through it.
  "heart-health": (
    <>
      <path d="M12 20.2s-7.6-4.7-7.6-9.6A4.3 4.3 0 0 1 12 7.7a4.3 4.3 0 0 1 7.6 2.9c0 4.9-7.6 9.6-7.6 9.6z" />
      <path d="M7.4 12.6h2.4l1-1.8 1.4 3 1.1-2.1h3.3" />
    </>
  ),

  // Lungs, reduced to two branches.
  respiratory: (
    <>
      <path d="M12 3.6v8.8" />
      <path d="M12 8.6c-1.6 0-2.6 1-3.4 2.4-.9 1.6-1.4 3.4-1.4 5.2 0 1.6.7 2.6 2 2.6 1.1 0 2-.8 2.2-2l.6-3.6" />
      <path d="M12 8.6c1.6 0 2.6 1 3.4 2.4.9 1.6 1.4 3.4 1.4 5.2 0 1.6-.7 2.6-2 2.6-1.1 0-2-.8-2.2-2l-.6-3.6" />
    </>
  ),

  // A drop beside a measuring scale.
  diabetes: (
    <>
      <path d="M9.4 3.6s4.2 4.6 4.2 7.5a4.2 4.2 0 1 1-8.4 0c0-2.9 4.2-7.5 4.2-7.5z" />
      <path d="M18.4 5.5v13M16.6 8.4h3.6M16.6 12h3.6M16.6 15.6h3.6" />
    </>
  ),
};

export function CategoryIcon({
  category,
  size = 22,
}: {
  category: CategoryKey;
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
      // Decorative: the category name is always written next to it in text, so
      // announcing the drawing as well would just repeat itself.
      aria-hidden="true"
      focusable="false"
    >
      {paths[category]}
    </svg>
  );
}
