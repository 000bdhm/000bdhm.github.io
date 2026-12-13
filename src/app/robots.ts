import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Required for `output: "export"`: emit robots.txt at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Build artifacts, not content.
        disallow: ["/_next/", "/_not-found", "/404"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
