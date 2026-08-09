/**
 * The abstract visual beside the homepage headline.
 *
 * It draws what the business actually does: several separate ranges (the outer
 * nodes) converging on one place (the centre). That is a picture of the idea,
 * not decoration, and it cannot go out of date or misrepresent a product.
 *
 * Original SVG, so it costs one no-op request, scales to any screen without
 * blurring, and takes its colours from the design tokens — meaning it re-tints
 * itself in dark mode with no second copy to maintain.
 *
 * Every coordinate is written out rather than generated in a loop. It is a
 * fixed composition, and a loop would invite someone to reach for Math.random()
 * and break hydration.
 */

const nodes = [
  { cx: 40, cy: 52, r: 13 },
  { cx: 47, cy: 132, r: 9 },
  { cx: 116, cy: 26, r: 8 },
  { cx: 196, cy: 44, r: 11 },
  { cx: 214, cy: 128, r: 14 },
  { cx: 132, cy: 168, r: 10 },
];

const CENTRE = { cx: 124, cy: 96, r: 26 };

export function HeroArt() {
  return (
    <svg
      viewBox="0 0 248 196"
      className="h-auto w-full"
      // Decorative: the headline beside it already says all of this in words.
      aria-hidden="true"
      focusable="false"
    >
      {/* Soft pool of accent behind the centre, so the middle reads as the
          brightest point without needing a heavier stroke. */}
      <defs>
        <radialGradient id="hero-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={CENTRE.cx} cy={CENTRE.cy} r="88" fill="url(#hero-core)" />

      {/* Spokes first, so every node sits on top of its own line. */}
      <g stroke="var(--accent-line)" strokeWidth="1.25" fill="none">
        {nodes.map((node) => (
          <line
            key={`line-${node.cx}-${node.cy}`}
            x1={node.cx}
            y1={node.cy}
            x2={CENTRE.cx}
            y2={CENTRE.cy}
          />
        ))}
      </g>

      {/* Two dashed orbits, purely to give the composition depth. */}
      <circle
        className="hero-orbit"
        cx={CENTRE.cx}
        cy={CENTRE.cy}
        r="62"
        fill="none"
        stroke="var(--accent-line)"
        strokeWidth="1"
        strokeDasharray="3 7"
      />
      <circle
        className="hero-orbit hero-orbit-reverse"
        cx={CENTRE.cx}
        cy={CENTRE.cy}
        r="86"
        fill="none"
        stroke="var(--accent-line)"
        strokeWidth="1"
        strokeDasharray="2 9"
      />

      {/* The separate ranges. They fade up in the order they are listed, which
          reads as ranges arriving one by one. The delay is derived from the
          index — a fixed sequence, not a random one, so the server and the
          browser draw the same thing. */}
      {nodes.map((node, i) => (
        <circle
          key={`node-${node.cx}-${node.cy}`}
          className="hero-node"
          style={{ animationDelay: `${i * 110}ms` }}
          cx={node.cx}
          cy={node.cy}
          r={node.r}
          fill="var(--surface-raised)"
          stroke="var(--accent-line)"
          strokeWidth="1.5"
        />
      ))}

      {/* The one place they meet. */}
      <circle
        cx={CENTRE.cx}
        cy={CENTRE.cy}
        r={CENTRE.r}
        fill="var(--surface-raised)"
        stroke="var(--accent)"
        strokeWidth="2"
      />

      {/* A capsule inside the centre — the one concrete note in the drawing,
          abstract enough that it depicts no particular product. */}
      <g
        className="hero-capsule"
        transform={`rotate(-38 ${CENTRE.cx} ${CENTRE.cy})`}
        stroke="var(--accent)"
        strokeWidth="1.75"
        fill="none"
        strokeLinecap="round"
      >
        <rect
          x={CENTRE.cx - 15}
          y={CENTRE.cy - 5.5}
          width="30"
          height="11"
          rx="5.5"
        />
        <line
          x1={CENTRE.cx}
          y1={CENTRE.cy - 5.5}
          x2={CENTRE.cx}
          y2={CENTRE.cy + 5.5}
        />
      </g>
    </svg>
  );
}
