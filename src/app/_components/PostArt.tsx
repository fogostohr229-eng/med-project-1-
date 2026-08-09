import type { PostCategoryKey } from "../_data/posts";

/**
 * The picture at the top of an article card.
 *
 * The reference design for this page used stock photography — bottles, leaves,
 * capsules on marble. This draws instead, for the reasons in §8: no licence to
 * buy or breach on a commercial site, nothing an image policy can block, no
 * extra request, and every line re-tints itself in dark mode because it takes
 * its colour from a token rather than being baked into a JPEG.
 *
 * A photograph would also be a claim. A picture of capsules on an article about
 * choosing a strength implies a specific product; a drawn composition of shapes
 * does not.
 *
 * ── WHY EACH ONE LOOKS DIFFERENT ─────────────────────────────────────────────
 *
 * The variation is derived from a hash of the slug — never `Math.random()`,
 * which would draw one thing on the server and another in the browser and break
 * hydration (§9). The same post therefore gets the same drawing forever, which
 * also means a share card generated last week still matches the card on the
 * page today.
 *
 * Real photographs drop in later without a redesign: `.media-tile` keeps the
 * frame and the ratio either way, so swapping them cannot reflow the grid.
 */

/** A small, stable integer from a string. Deterministic on both sides. */
function hash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) {
    h = (h * 31 + value.charCodeAt(i)) % 100000;
  }
  return h;
}

/** The shape family drawn for each section. */
const marks: Record<PostCategoryKey, (seed: number) => React.ReactNode> = {
  // Stacked capsules, fanned by the seed.
  supplements: (seed) => (
    <>
      <rect x="18" y="30" width="44" height="16" rx="8" transform={`rotate(${-18 + (seed % 12)} 40 38)`} />
      <rect x="38" y="52" width="44" height="16" rx="8" transform={`rotate(${12 - (seed % 10)} 60 60)`} />
      <path d="M40 30v16M60 52v16" />
    </>
  ),

  // An open page with a turned corner.
  "product-guide": (seed) => (
    <>
      <path d="M22 22h40l16 16v40H22z" />
      <path d="M62 22v16h16" />
      <path d="M32 52h30M32 62h24M32 42h14" strokeDasharray={seed % 2 ? "0" : "6 4"} />
    </>
  ),

  // Concentric arcs — a ripple.
  wellness: (seed) => (
    <>
      <circle cx="50" cy="52" r="8" />
      <path d="M32 52a18 18 0 0 1 36 0" />
      <path d="M22 52a28 28 0 0 1 56 0" strokeDasharray={seed % 2 ? "5 5" : "0"} />
      <path d="M22 66h56" />
    </>
  ),

  // A leaf on a stem.
  health: (seed) => (
    <>
      <path d="M50 78V34" />
      <path d="M50 46c0-10 8-18 20-18 0 12-8 20-20 20z" />
      <path d="M50 62c0-10-8-18-20-18 0 12 8 20 20 20z" transform={`rotate(${seed % 8} 50 56)`} />
    </>
  ),

  // A rising bar chart.
  fitness: (seed) => (
    <>
      <path d="M24 78h52" />
      <rect x="30" y={58 - (seed % 6)} width="12" height={20 + (seed % 6)} rx="3" />
      <rect x="48" y={46 - (seed % 8)} width="12" height={32 + (seed % 8)} rx="3" />
      <rect x="66" y="34" width="12" height="44" rx="3" />
    </>
  ),

  // A lightbulb, reduced to a circle and a base.
  tips: (seed) => (
    <>
      <circle cx="50" cy="46" r="16" />
      <path d="M42 66h16M44 74h12" />
      <path d="M50 30v-8M70 46h8M22 46h8" strokeDasharray={seed % 2 ? "0" : "4 4"} />
    </>
  ),
};

export function PostArt({
  slug,
  category,
}: {
  slug: string;
  category: PostCategoryKey;
}) {
  const seed = hash(slug);
  // Two washes, chosen by the seed, so a grid of six is not six identical
  // backgrounds — and so the choice is the same on every render.
  const tilt = (seed % 5) - 2;

  return (
    <div className="media-tile aspect-[16/10]">
      <svg
        viewBox="0 0 100 100"
        width="100%"
        height="100%"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        style={{ opacity: 0.85 }}
      >
        {/* The faint ruled ground, the same one behind the product tiles, so the
            blog and the catalogue look like one site. */}
        <g stroke="var(--grid-line)" strokeWidth="1">
          {[20, 40, 60, 80].map((n) => (
            <path key={`h${n}`} d={`M0 ${n}h100`} />
          ))}
          {[20, 40, 60, 80].map((n) => (
            <path key={`v${n}`} d={`M${n} 0v100`} />
          ))}
        </g>

        <g transform={`rotate(${tilt} 50 50)`}>{marks[category](seed)}</g>
      </svg>
    </div>
  );
}
