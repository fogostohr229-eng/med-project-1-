import type { Metadata } from "next";
import { CategoryIcon } from "../_components/CategoryIcon";
import { StockBadge } from "../_components/StockBadge";
import { HeroArt } from "../_components/HeroArt";
import type { CategoryKey } from "../_data/products";
import { copy } from "@/dictionaries";

export const metadata: Metadata = {
  title: "Design system",
  // Never indexed, even after the site goes live.
  robots: { index: false, follow: false },
};


const swatches = [
  { token: "--bg", label: "Page background", light: "#FFFFFF", dark: "#0C0A09" },
  { token: "--surface", label: "Surface", light: "#FAFAF9", dark: "#16130F" },
  { token: "--surface-raised", label: "Raised surface", light: "#FFFFFF", dark: "#1C1917" },
  { token: "--border", label: "Border", light: "#E7E5E4", dark: "#2F2B28" },
  { token: "--text", label: "Body text", light: "#1C1917", dark: "#FAFAF9" },
  { token: "--text-muted", label: "Muted text", light: "#57534E", dark: "#B5AEA7" },
  { token: "--accent", label: "Accent", light: "#0D6E66", dark: "#2DD4BF" },
  { token: "--accent-quiet", label: "Accent tint", light: "#F0FAF8", dark: "#10312D" },
];

function Section({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t pt-10" style={{ borderColor: "var(--border)" }}>
      <h2 className="text-2xl">{title}</h2>
      {note ? (
        <p
          className="prose-measure mt-2 text-sm"
          style={{ color: "var(--text-muted)" }}
        >
          {note}
        </p>
      ) : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function StylePreview() {
  return (
    <div className="container-page flex flex-col gap-12 py-16">
      <header>
        <p
          className="mb-3 text-sm font-medium tracking-wide uppercase"
          style={{ color: "var(--accent)" }}
        >
          For approval
        </p>
        <h1>Design system</h1>
        <p
          className="prose-measure mt-4 text-lg"
          style={{ color: "var(--text-muted)" }}
        >
          Every style the site uses, on one page. Switch your device between
          light and dark to see both. Press <kbd>Tab</kbd> to check focus rings.
          Approve or tell me what to change before I build real pages.
        </p>
      </header>

      <Section
        title="Colour"
        note="One accent, used sparingly, plus a neutral ramp. Body text passes 4.5:1 contrast in both modes."
      >
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {swatches.map((s) => (
            <li key={s.token}>
              <div
                className="h-16 w-full rounded-[var(--radius)] border"
                style={{
                  backgroundColor: `var(${s.token})`,
                  borderColor: "var(--border-strong)",
                }}
              />
              <p className="mt-2 text-sm font-medium">{s.label}</p>
              <p className="font-mono text-xs" style={{ color: "var(--text-subtle)" }}>
                {s.token}
              </p>
              <p className="font-mono text-xs" style={{ color: "var(--text-subtle)" }}>
                {s.light} / {s.dark}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Typography"
        note="Sizes scale with the viewport. Body copy is capped at a 68-character measure so it never runs the full width of a desktop screen."
      >
        <div className="flex flex-col gap-6">
          {/* Rendered as divs, not real headings: this is a type specimen, and
              a second <h1> would corrupt the page's heading outline. */}
          <div className="as-h1">Heading one sets the page</div>
          <div className="as-h2">Heading two opens a section</div>
          <div className="as-h3">Heading three groups a few paragraphs</div>
          <p className="prose-measure">
            This is body text at 17px with 1.7 line-height. It stops at a
            comfortable reading measure rather than stretching across the whole
            window, which is the single biggest difference between a page that
            feels considered and one that feels like a template.
          </p>
          <p className="prose-measure text-sm" style={{ color: "var(--text-muted)" }}>
            Small muted text, for captions, footnotes and secondary detail.
          </p>
        </div>
      </Section>

      <Section
        title="Buttons"
        note="Every button is at least 44px tall, so it is a legal tap target on a phone. Try tabbing to them."
      >
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-primary">
            Primary action
          </button>
          <button type="button" className="btn btn-secondary">
            Secondary
          </button>
          <button type="button" className="btn btn-ghost">
            Ghost
          </button>
          <button type="button" className="btn btn-primary" disabled>
            Disabled
          </button>
        </div>
      </Section>

      <Section
        title="Links"
        note="No underline until hover, and the colour comes from the accent token — never set inline on the page."
      >
        <p className="prose-measure">
          Here is a{" "}
          <a className="link" href="https://www.w3.org/WAI/WCAG22/quickref/">
            standard link inside a paragraph
          </a>
          , and here is a{" "}
          <a className="link-quiet" href="https://www.w3.org/WAI/WCAG22/quickref/">
            quiet link
          </a>{" "}
          used in navigation and footers.
        </p>
      </Section>

      <Section
        title="Cards"
        note="One shared hover-lift: a 2px rise and a soft shadow. Interactive cards are real links, not divs with click handlers."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="card">
            <h3 className="text-base">Static card</h3>
            <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
              No hover state, because nothing happens when you click it.
            </p>
          </div>
          <a className="card" href="https://www.w3.org/WAI/WCAG22/quickref/">
            <h3 className="text-base">Interactive card</h3>
            <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
              Lifts on hover and is reachable by keyboard.
            </p>
          </a>
          <a className="card" href="https://www.w3.org/WAI/WCAG22/quickref/">
            <h3 className="text-base">Same rule, every card</h3>
            <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
              Defined once in globals.css so cards cannot drift apart.
            </p>
          </a>
        </div>
      </Section>

      <Section
        title="Form fields"
        note="The focus glow sits on the outer shell, so you never get a hard rectangle drawn inside a rounded box. The checkbox stays visually small but its tap target is 44px tall."
      >
        <div className="grid max-w-xl gap-5">
          <div>
            <label className="field-label" htmlFor="preview-name">
              Full name
            </label>
            <div className="field-shell">
              <input id="preview-name" type="text" placeholder="Jane Smith" />
            </div>
          </div>

          <div>
            <label className="field-label" htmlFor="preview-email">
              Email address
            </label>
            <div className="field-shell">
              <input
                id="preview-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="jane@example.com"
              />
            </div>
          </div>

          <label className="checkbox-target">
            <input type="checkbox" />
            <span className="text-sm" style={{ color: "var(--text-muted)" }}>
              Keep me updated
            </span>
          </label>

          <p className="notice">
            These fields are a style demonstration only — they are not wired to
            anything, which is why there is no submit button pretending to work.
          </p>
        </div>
      </Section>

      <Section
        title="Pills"
        note="One chip for three jobs: category labels, the offer and stock badges, and the jump links on the products page. All three used to be separate blocks of inline style, which is how they drifted apart."
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="pill">Plain label</span>
          <span className="pill pill-accent">Accented</span>
          <span className="pill">
            <CategoryIcon category="pain-relief" size={18} />
            With a mark
          </span>
          <a className="pill" href="#pills">
            A pill that is a link — 44px tall
          </a>
        </div>

        <p className="mt-6 text-sm" style={{ color: "var(--text-muted)" }}>
          Availability is the same pill with a coloured dot — not a fourth badge
          shape. The words carry the meaning; the dot only makes it findable in a
          grid. The last one is a product whose stock has never been reported,
          which is deliberately not the same as being in stock.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <StockBadge stock="in" />
          <StockBadge stock="low" />
          <StockBadge stock="out" />
          <StockBadge stock="unknown" />
        </div>
      </Section>

      <Section
        title="Drawn artwork"
        note="Original SVG, not photographs and not a licensed icon set. Nothing is downloaded, nothing can be blocked by a content policy, and every line takes its colour from a token so dark mode needs no second copy. Real photographs replace the product tiles the moment a product record has one."
      >
        <div className="flex flex-col gap-8">
          <div>
            <p className="mb-4 text-sm" style={{ color: "var(--text-muted)" }}>
              One mark per category. The set is typed against the category keys,
              so adding a category without drawing its mark fails the build
              rather than leaving a blank square.
            </p>
            {/* Read from the copy file rather than listed here. This block was
                a hardcoded array and silently went stale the moment the
                categories changed — which is the drift this whole page exists
                to catch. */}
            <ul className="flex flex-wrap gap-3">
              {(Object.keys(copy.categories) as CategoryKey[]).map((key) => (
                <li key={key} className="flex flex-col items-center gap-2">
                  <span className="icon-badge">
                    <CategoryIcon category={key} />
                  </span>
                  <span
                    className="font-mono text-xs"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    {key}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid items-center gap-8 sm:grid-cols-2">
            <div>
              <p
                className="mb-4 text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                The homepage visual. It draws the actual proposition — several
                separate ranges converging on one place — rather than decorating
                the space.
              </p>
              <div className="max-w-xs">
                <HeroArt />
              </div>
            </div>

            <div>
              <p
                className="mb-4 text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                <code>.media-tile</code> — the frame a picture sits in. The
                ratio and rounding do not change when a drawing is swapped for a
                photograph, so adding real images later cannot reflow the grid.
              </p>
              <div className="media-tile aspect-[4/3] max-w-xs">
                <span className="icon-badge">
                  <CategoryIcon category="pain-relief" size={24} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Wide content"
        note="Tables scroll inside their own container. Narrow your window to the width of a phone: this table scrolls, the page does not."
      >
        <div className="scroll-x rounded-[var(--radius-lg)] border" style={{ borderColor: "var(--border)" }}>
          <table className="w-full min-w-[46rem] text-sm">
            <thead>
              <tr style={{ backgroundColor: "var(--surface)" }}>
                {["Primitive", "Defined in", "Used for", "Hover", "Focus"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left font-semibold"
                    style={{ color: "var(--text)" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                [".btn", "globals.css", "Every action on the site", "Colour shift", "Soft glow"],
                [".card", "globals.css", "Grouped content", "2px lift + shadow", "Soft glow"],
                [".link", "globals.css", "Inline text links", "Underline", "Soft glow"],
                [".field-shell", "globals.css", "All inputs", "Border darkens", "Glow on shell"],
                [".pill", "globals.css", "Chips, tags, jump links", "Accent tint (links only)", "Soft glow"],
                [".hero-wash", "globals.css", "Top of every page", "—", "—"],
                [".section-band", "globals.css", "Alternating sections", "—", "—"],
                [".media-tile", "globals.css", "Where a picture goes", "—", "—"],
                [".icon-badge", "globals.css", "A drawn mark in a frame", "—", "—"],
                [".float-btn", "globals.css", "WhatsApp / Signal buttons", "2px lift + label", "Soft glow"],
              ].map((row) => (
                <tr key={row[0]} className="border-t" style={{ borderColor: "var(--border)" }}>
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className="px-4 py-3"
                      style={{
                        color: i === 0 ? "var(--text)" : "var(--text-muted)",
                        fontFamily: i === 0 ? "ui-monospace, monospace" : undefined,
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  );
}
