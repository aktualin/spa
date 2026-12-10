import type { MetadataRoute } from "next";

import { getSeoSettings } from "@/lib/content/seo";
import { DEFAULT_DESCRIPTION, SITE_NAME } from "@/lib/domain/seo";

/**
 * `/manifest.webmanifest` — Next menautkannya otomatis di <head>.
 *
 * Nama, deskripsi, dan ikon mengikuti Kontak & Umum (bukan hardcode), warna
 * dari token brand: cream-soft `#f6f1e9` dan cocoa `#603009` (globals.css).
 */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const settings = await getSeoSettings();
  const icon = settings.faviconUrl?.trim() || "/favicon.ico";
  return {
    name: settings.seoSiteName || SITE_NAME,
    short_name: SITE_NAME,
    description: settings.seoDefaultDescription || DEFAULT_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#f6f1e9",
    theme_color: "#603009",
    icons: [{ src: icon, sizes: "any" }],
  };
}
