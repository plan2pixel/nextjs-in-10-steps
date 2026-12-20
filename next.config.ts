import type { NextConfig } from "next";

// BASE_PATH is set by the GitHub Pages workflow ("/nextjs-in-10-steps").
// Locally it is empty, so the site runs at the root.
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default config;
