import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
