import { copy } from "@/dictionaries";

/**
 * The artwork filling the right of the blog hero.
 *
 * The reference put a photograph here — a supplement jar on marble with leaves.
 * This is the drawn equivalent: a jar, a dish, a lid and foliage, composed to
 * the same rhythm, plus the round seal that sat in the corner of the reference.
 *
 * Drawn rather than shot for the §8 reasons, and one more specific to this
 * image: a photograph of a labelled pack is a picture of a product, and the
 * product on this label does not exist. The jar here carries a blank band
 * instead of lettering, which is a shape rather than a claim.
 *
 * `aria-hidden` throughout: the headline beside it already says what the page
 * is, and describing decoration to a screen reader just delays reaching it.
 */
export function BlogHeroArt() {
  return (
    <div className="blog-hero-art" aria-hidden="true">
      <svg
        viewBox="0 0 320 240"
        width="100%"
        height="100%"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
      >
        {/* The ruled ground, shared with every other drawing on the site. */}
        <g stroke="var(--grid-line)" strokeWidth="1">
          {[40, 80, 120, 160, 200].map((n) => (
            <path key={`h${n}`} d={`M0 ${n}h320`} />
          ))}
          {[40, 80, 120, 160, 200, 240, 280].map((n) => (
            <path key={`v${n}`} d={`M${n} 0v240`} />
          ))}
        </g>

        {/* A soft pool of accent behind the arrangement, so the shapes sit on
            something rather than floating on the page background. */}
        <ellipse cx="160" cy="150" rx="120" ry="58" fill="var(--accent-wash)" />

        {/* Foliage, behind everything. Long single strokes so it stays legible
            when the hero is only 300px wide on a phone. */}
        <g stroke="var(--accent-line)" strokeWidth="2">
          <path d="M28 168c34-6 58-26 70-58" />
          <path d="M52 150c-6-18 0-34 16-46M78 128c-16-6-26-20-28-38" />
          <path d="M292 172c-32-8-54-28-64-58" />
          <path d="M268 152c6-16 2-32-12-44" />
        </g>

        {/* The dish of capsules, left. */}
        <g stroke="var(--accent)" strokeWidth="2.4">
          <path d="M92 158a30 30 0 0 0 60 0z" />
          <path d="M88 158h68" />
          <rect x="106" y="140" width="20" height="9" rx="4.5" transform="rotate(-14 116 144)" />
          <rect x="122" y="146" width="20" height="9" rx="4.5" transform="rotate(9 132 150)" />
        </g>

        {/* The jar, centre. The label is a blank band on purpose. */}
        <g stroke="var(--accent)" strokeWidth="2.6">
          <path d="M146 74h44v10h-44z" />
          <path d="M142 84h52v76a10 10 0 0 1-10 10h-32a10 10 0 0 1-10-10z" />
          <path d="M146 106h44v34h-44z" />
          <path d="M154 118h28M154 128h20" stroke="var(--accent-line)" strokeWidth="2" />
        </g>

        {/* The lid, resting to the right. */}
        <g stroke="var(--accent)" strokeWidth="2.4">
          <ellipse cx="230" cy="132" rx="28" ry="12" />
          <ellipse cx="230" cy="132" rx="18" ry="7" stroke="var(--accent-line)" strokeWidth="2" />
        </g>

        {/* The seal. Drawn as a real circle of type rather than an image, so it
            stays sharp at any size and re-tints with the theme. */}
        <g transform="translate(268 176)">
          <circle r="42" fill="var(--surface-raised)" stroke="var(--accent-line)" strokeWidth="1.5" />
          <circle r="35" fill="none" stroke="var(--accent-line)" strokeWidth="1" strokeDasharray="3 4" />
          <text
            y="-10"
            textAnchor="middle"
            fill="var(--text-muted)"
            style={{ font: "600 9px system-ui, sans-serif", letterSpacing: "0.08em" }}
          >
            {copy.blog.sealLineA.toUpperCase()}
          </text>
          <text
            y="3"
            textAnchor="middle"
            fill="var(--accent)"
            style={{ font: "italic 600 11px Georgia, serif" }}
          >
            {copy.blog.sealLineB}
          </text>
          <text
            y="18"
            textAnchor="middle"
            fill="var(--text-muted)"
            style={{ font: "600 9px system-ui, sans-serif", letterSpacing: "0.08em" }}
          >
            {copy.blog.sealLineC.toUpperCase()}
          </text>
        </g>
      </svg>
    </div>
  );
}
