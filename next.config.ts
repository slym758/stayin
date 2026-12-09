import type { NextConfig } from "next";

// Stayin is a fully static site: every tool runs in the visitor's browser,
// so there is no server at request time. `output: "export"` writes plain
// HTML/CSS/JS to `out/`, which any static host (Cloudflare Pages) can serve.
// Cache Components / Partial Prefetching are not supported with static export.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
