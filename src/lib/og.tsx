import { ImageResponse } from "next/og";
import { isTodo, siteFacts } from "./site-facts";

/**
 * Shared Open Graph card generator.
 *
 * Every page calls this with its own title and subtitle, so no two pages share
 * a card. Output is a real 1200x630 PNG (raster, never SVG), generated at build
 * time and cached.
 *
 * Colours are the design tokens' literal values — an image is rendered outside
 * the browser, so it cannot read CSS variables. If a token changes in
 * globals.css, change it here too.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const BG = "#0C0A09";
const TEXT = "#FAFAF9";
const MUTED = "#B5AEA7";
const ACCENT = "#2DD4BF";

export function ogImage(title: string, subtitle: string) {
  const brand = isTodo(siteFacts.name) ? "Site in build" : siteFacts.name;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: BG,
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: ACCENT,
              marginRight: 16,
            }}
          />
          <div style={{ display: "flex", fontSize: 28, color: MUTED }}>
            {brand}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 600,
              color: TEXT,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              color: MUTED,
              marginTop: 24,
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            height: 8,
            width: 160,
            backgroundColor: ACCENT,
            borderRadius: 4,
          }}
        />
      </div>
    ),
    OG_SIZE,
  );
}
