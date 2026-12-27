import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves plain files: build to `out`, with no image server.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true, qualities: [75, 85] },
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
