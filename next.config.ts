import type { NextConfig } from "next";

/**
 * Mirrors INDEXING_ENABLED in src/lib/env.ts.
 *
 * It is repeated rather than imported because next.config.ts is loaded before
 * the app's module aliases exist. If you ever rename SITE_INDEXING, change it
 * in BOTH places — src/lib/env.ts is the canonical definition.
 */
const INDEXING_ENABLED = process.env.SITE_INDEXING === "true";

const nextConfig: NextConfig = {
  // Next 16's default CLI checker can fail to capture `tsc --showConfig` in
  // this environment. TypeScript 5 still exposes its compiler API, so use the
  // supported API-based checker for reliable production builds.
  experimental: {
    useTypeScriptCli: false,
  },
  async headers() {
    // Belt and braces alongside robots.txt and the per-page robots meta tag.
    // The header also covers PDFs, images and anything else that is not HTML,
    // which a meta tag cannot reach.
    if (INDEXING_ENABLED) return [];

    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive, nosnippet",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
