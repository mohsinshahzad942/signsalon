import type { NextConfig } from "next";

/**
 * Static export, so the site can be hosted anywhere (GitHub Pages, Netlify, S3, cPanel).
 * NEXT_PUBLIC_BASE_PATH is set when the site lives in a sub-folder, e.g. "/signsalon"
 * on https://<user>.github.io/signsalon. Leave it empty on a custom domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
  poweredByHeader: false,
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
