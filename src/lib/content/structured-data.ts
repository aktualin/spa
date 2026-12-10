/**
 * Grafik JSON-LD tingkat situs dari konten database (Kontak & Umum + Cabang).
 *
 * Tidak di-cache sendiri: semua bacaan di bawahnya (`getSiteSettings`,
 * `getBranches`, `getSeoSettings`) sudah `"use cache"` dengan tag masing-masing,
 * jadi perakitan node ini murah dan otomatis ikut segar saat admin menyimpan.
 */
import {
  spaBusinessJsonLd,
  websiteJsonLd,
  type JsonLdNode,
} from "@/lib/domain/structured-data";
import { DEFAULT_DESCRIPTION, SITE_NAME } from "@/lib/domain/seo";
import { formatPhoneDisplay } from "@/lib/domain/site-settings";
import { getSiteUrl } from "@/lib/site-url";

import { getBranches } from "./branches";
import { getSeoSettings } from "./seo";
import { getSiteSettings } from "./site";

/**
 * Organization + WebSite + satu `DaySpa` per cabang terbit.
 * Dipakai di beranda dan kontak; identitas diambil dari pengaturan admin.
 */
export async function getSiteStructuredData(): Promise<JsonLdNode[]> {
  const [settings, branches, seo] = await Promise.all([
    getSiteSettings(),
    getBranches(),
    getSeoSettings(),
  ]);

  const siteUrl = getSiteUrl();
  const name = seo.seoSiteName || SITE_NAME;
  const description = seo.seoDefaultDescription || DEFAULT_DESCRIPTION;

  return [
    ...spaBusinessJsonLd({
      siteUrl,
      name,
      logoUrl: settings.logoLockupUrl || settings.logoMarkLightUrl || null,
      imageUrl: seo.defaultOgImageUrl,
      email: settings.email,
      telephone: settings.phone || formatPhoneDisplay(settings.whatsappNumber),
      sameAs: [settings.instagramUrl, settings.tiktokUrl, settings.facebookUrl].filter(
        (url) => url.trim().length > 0,
      ),
      branches: branches.map((branch) => ({
        slug: branch.slug,
        name: branch.name,
        address: branch.address,
        phone: branch.phone,
        latitude: branch.latitude,
        longitude: branch.longitude,
      })),
    }),
    websiteJsonLd({ siteUrl, name, description }),
  ];
}
