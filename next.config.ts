import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Static export: the host (Render Static Site) serves prebuilt files from out/.
  output: "export",
  // Emits projects/<slug>/index.html so clean URLs resolve without host rewrites.
  trailingSlash: true,
  // There is no image optimizer on a static host; next/image ships the originals.
  images: { unoptimized: true },
  // Pin the project root: the repo has lockfiles both here and in the Nx
  // workspace above, and letting Next guess picks the wrong one.
  turbopack: { root: __dirname },
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
