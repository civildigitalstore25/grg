import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export: `npm run build` writes plain files to ./out,
  // which Nginx on the Hostinger VPS serves directly (no Node process).
  output: "export",
  trailingSlash: true, // /about -> /about/index.html, works without rewrite rules
  images: { unoptimized: true }, // no image optimizer on a static host
  // cacheComponents / partialPrefetching removed: they break `output: "export"`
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
