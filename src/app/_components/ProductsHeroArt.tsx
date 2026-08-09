/**
 * The artwork filling the right of the products hero.
 *
 * The reference photograph was a bottle, a blister strip and a carton on a
 * stone dish with leaves behind. This is that arrangement, drawn — for the §8
 * reasons, and for one specific to a catalogue page: a photograph of a labelled
 * pack is a picture of a product, and the packs on this site do not exist yet.
 *
 * The cross on the carton is a plain cross, not a green pharmacy cross with a
 * border — that mark is regulated in several markets and means "this is a
 * pharmacy", which is precisely the claim §2a says never to draw.
 *
 * Bleeds to the right edge of the viewport on wide screens and sits under the
 * copy, capped in height, on a phone. Same rules as the blog hero, and it
 * shares its CSS so the two pages cannot drift apart.
 */
export function ProductsHeroArt() {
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
        <g stroke="var(--grid-line)" strokeWidth="1">
          {[40, 80, 120, 160, 200].map((n) => (
            <path key={`h${n}`} d={`M0 ${n}h320`} />
          ))}
          {[40, 80, 120, 160, 200, 240, 280].map((n) => (
            <path key={`v${n}`} d={`M${n} 0v240`} />
          ))}
        </g>

        {/* The stone dish everything rests on. */}
        <ellipse cx="160" cy="182" rx="126" ry="26" fill="var(--accent-wash)" />
        <path
          d="M34 182a126 26 0 0 0 252 0"
          stroke="var(--accent-line)"
          strokeWidth="2"
        />

        {/* Foliage behind, long single strokes so it survives a narrow hero. */}
        <g stroke="var(--accent-line)" strokeWidth="2">
          <path d="M96 150c-30-4-52-24-58-54" />
          <path d="M76 122c-14-8-22-22-22-40M60 138c-16 2-30-4-40-18" />
          <path d="M40 82c14 4 24 14 28 28" />
        </g>

        {/* The bottle, centre-left. Blank label band — a shape, not a claim. */}
        <g stroke="var(--accent)" strokeWidth="2.6">
          <path d="M138 62h34v12h-34z" />
          <path d="M134 74h42v92a12 12 0 0 1-12 12h-18a12 12 0 0 1-12-12z" />
          <path d="M138 100h34v40h-34z" />
          <path
            d="M146 114h18M146 124h12"
            stroke="var(--accent-line)"
            strokeWidth="2"
          />
        </g>

        {/* A blister strip, lying flat to the right of the bottle. */}
        <g stroke="var(--accent)" strokeWidth="2.2">
          <rect x="186" y="140" width="66" height="34" rx="5" />
          {[198, 216, 234].map((x) => (
            <g key={x}>
              <circle cx={x} cy="151" r="5" />
              <circle cx={x} cy="164" r="5" />
            </g>
          ))}
        </g>

        {/* The carton, standing at the right. */}
        <g stroke="var(--accent)" strokeWidth="2.4">
          <path d="M254 96h44v78h-44z" />
          <path d="M254 96l12-10h44l-12 10M298 96l12-10v78l-12 10" />
          <path d="M270 122h12M276 116v12" strokeWidth="2.6" />
        </g>

        {/* Two loose capsules on the dish. */}
        <g stroke="var(--accent)" strokeWidth="2.2">
          <rect x="104" y="168" width="22" height="10" rx="5" transform="rotate(-12 115 173)" />
          <rect x="122" y="176" width="22" height="10" rx="5" transform="rotate(8 133 181)" />
        </g>
      </svg>
    </div>
  );
}
