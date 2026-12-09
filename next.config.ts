import type { NextConfig } from "next";

// BUILD_EXPORT=1 turns on the fully static export used for GitHub Pages.
// NEXT_PUBLIC_BASE_PATH (e.g. /ict-codelab) is needed when the site is
// served from a GitHub Pages PROJECT URL (username.github.io/<repo>).
const isExport = process.env.BUILD_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export" as const } : {}),
  ...(basePath ? { basePath } : {}),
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
