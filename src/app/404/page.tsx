import type { Metadata } from "next";
import { NotFoundView } from "@/components/not-found-view";

export const metadata: Metadata = {
  title: "404",
  description: "This page does not exist.",
  // A real URL that shows the 404 page, used as the target for mistyped
  // subdomains (Cloudflare redirect rule). It must not be indexed.
  robots: { index: false, follow: false },
};

export default function NotFoundPath() {
  return <NotFoundView />;
}
