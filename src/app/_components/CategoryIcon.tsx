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
 *
 * One lesson from redrawing these: fewer, longer strokes survive being shrunk.
 * Marks built from several short arcs collapse into a squiggle at 22px and fill
 * none of their badge while the simpler ones fill theirs.
 */
const paths: Record<CategoryKey, React.ReactNode> = {
  // Capsule, split across its middle.
  "pain-relief": (
    <>
      <rect x="3.2" y="8.4" width="17.6" height="7.2" rx="3.6" />
      <path d="M12 8.4v7.2" />
    </>
  ),

  // A nerve: one long fibre with branches leaving it.
  "nerve-pain": (
    <>
      <path d="M3.4 18.6c3.2 0 4.4-2.2 6-5.4s2.8-5.4 6-5.4" />
      <path d="M15.4 7.8h5.2" />
      <path d="M7.2 12.4l-2.6-2.2M10.6 16.6l-2.4 2.4M16.4 11.2l2.4 2" />
    </>
  ),

  // A dumbbell.
  "muscle-and-joint": (
    <>
      <path d="M8 12h8" />
      <path d="M6.6 8.8v6.4M17.4 8.8v6.4" />
      <path d="M4.2 10.4v3.2M19.8 10.4v3.2" />
    </>
  ),

  // A crescent moon with a small star — night, not a specific sedative.
  "anxiety-and-sleep": (
    <>
      <path d="M19.4 14.6A7.6 7.6 0 0 1 9.4 4.6a7.8 7.8 0 1 0 10 10z" />
      <path d="M15.4 4.4l.7 1.7 1.7.7-1.7.7-.7 1.7-.7-1.7-1.7-.7 1.7-.7z" />
    </>
  ),

  // Two overlapping rings — a partnership. The least literal mark that still
  // reads as this section: nothing anatomical, nothing suggestive.
  "erectile-health": (
    <>
      <circle cx="8.8" cy="14.4" r="5.2" />
      <circle cx="15.2" cy="9.6" r="5.2" />
    </>
  ),

  // A shield with a tick — defence, not a specific pathogen.
  antibiotics: (
    <>
      <path d="M12 3.4 5.2 6v6c0 4.2 2.9 7.3 6.8 8.6 3.9-1.3 6.8-4.4 6.8-8.6V6z" />
      <path d="M9.2 12.2l2 2 3.6-4" />
    </>
  ),

  // A magnifier over a plain circle — something small, found.
  antiparasitic: (
    <>
      <circle cx="10.6" cy="10.6" r="6.4" />
      <path d="M15.4 15.4 20.4 20.4" />
      <path d="M8.4 10.6h4.4M10.6 8.4v4.4" />
    </>
  ),

  // A head in profile with a settled line inside it.
  "mental-health": (
    <>
      <path d="M15.6 20.4v-3h2.2a1.4 1.4 0 0 0 1.2-2.1L17.4 12a6.6 6.6 0 1 0-11 5v3.4" />
      <path d="M8.4 11.6c1 1.1 2.1 1.1 3.1 0s2.1-1.1 3.1 0" />
    </>
  ),

  // A drop beside a measuring scale.
  "diabetes-and-metabolic-health": (
    <>
      <path d="M9.4 3.6s4.2 4.6 4.2 7.5a4.2 4.2 0 1 1-8.4 0c0-2.9 4.2-7.5 4.2-7.5z" />
      <path d="M18.4 5.5v13M16.6 8.4h3.6M16.6 12h3.6M16.6 15.6h3.6" />
    </>
  ),

  // A dial with its needle swung low — a scale reading, abstracted.
  "weight-management": (
    <>
      <path d="M3.6 17.4a8.4 8.4 0 1 1 16.8 0z" />
      <path d="M12 17.4 8.6 10.6" />
    </>
  ),

  // Heart with a pulse line through it.
  "wakefulness-and-focus": (
    <>
      <path d="M12 20.2s-7.6-4.7-7.6-9.6A4.3 4.3 0 0 1 12 7.7a4.3 4.3 0 0 1 7.6 2.9c0 4.9-7.6 9.6-7.6 9.6z" />
      <path d="M7.4 12.6h2.4l1-1.8 1.4 3 1.1-2.1h3.3" />
    </>
  ),

  // A target with two converging lines — sustained attention and direction.
  "adhd-and-focus": (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M3.5 5.5 8 10M20.5 5.5 16 10" />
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
