import type { Metadata } from "next";
import { site } from "@/lib/site-config";

/**
 * Full Open Graph block for a page. Next.js replaces (does not merge) the
 * layout's openGraph when a page sets its own, so every page passes the
 * shared site name, locale and image through this helper.
 */
export function og(
  title: string,
  description: string,
  url: string,
  type: "website" | "article" = "website",
): NonNullable<Metadata["openGraph"]> {
  const base = {
    title,
    description,
    url,
    siteName: site.name.value,
    locale: "en_IN",
    images: [{ url: "/images/doctor/dr-saloni-hero.webp", width: 1122, height: 1402, alt: "Dr. Saloni Sinha" }],
  };
  return type === "article" ? { ...base, type: "article" } : { ...base, type: "website" };
}
