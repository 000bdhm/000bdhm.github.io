import type { Metadata } from "next";
import { NotFoundView } from "@/components/not-found-view";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `404 — ${site.name}`,
  description: "This page does not exist.",
};

/**
 * 404 page. Next.js writes it to `out/404.html`, which Cloudflare serves for
 * unknown paths (`not_found_handling: "404-page"`).
 */
export default function NotFound() {
  return <NotFoundView />;
}
