import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files only, so the build exports to `out`.
  output: "export",
  experimental: {
    // Put the CSS inside the HTML. The page then looks right even when the
    // browser fails to fetch the separate .css file.
    inlineCss: true,
  },
  /* config options here */
  // Static export cannot use PPR, so these server features stay off.
  // Allow the dev server to be reached over loopback and Tailscale.
  allowedDevOrigins: [
    "127.0.0.1",
    "100.81.241.124",
    "desktop-rgv2qe8-1",
    "desktop-rgv2qe8-1.tailb8c36d.ts.net",
    "*.tailb8c36d.ts.net",
  ],
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
