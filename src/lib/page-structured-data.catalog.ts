/** Komposisi JSON-LD halaman katalog — lihat `page-structured-data.ts`. */
import type { CatalogPackage, CatalogTreatment } from "@/lib/content/catalog";
import { SITE_NAME } from "@/lib/domain/seo";
import { toPlainText } from "@/lib/domain/rich-text";
import {
  breadcrumbJsonLd,
  packageProductJsonLd,
  treatmentServiceJsonLd,
  type JsonLdNode,
} from "@/lib/domain/structured-data";
import { getSiteUrl } from "@/lib/site-url";

const HOME = { name: "Home", path: "/" };

/** Detail treatment: Breadcrumb + Service dengan opsi harga. */
export function treatmentPageJsonLd(
  treatment: CatalogTreatment,
  categorySlug: string,
): JsonLdNode[] {
  const siteUrl = getSiteUrl();
  const path = `/treatments/${categorySlug}/${treatment.slug}`;
  return [
    breadcrumbJsonLd(siteUrl, [
      HOME,
      { name: treatment.categoryName, path: `/treatments/${categorySlug}` },
      { name: treatment.name, path },
    ]),
    treatmentServiceJsonLd({
      siteUrl,
      path,
      name: treatment.name,
      description: toPlainText(treatment.description, 200) || null,
      imageUrl: treatment.imageUrl,
      categoryName: treatment.categoryName,
      offers: treatment.options.map((option) => ({
        priceIdr: option.priceIdr,
        durationMin: option.durationMin,
      })),
    }),
  ];
}

/** Detail paket: Breadcrumb + Product dengan satu Offer. */
export function packagePageJsonLd(pkg: CatalogPackage): JsonLdNode[] {
  const siteUrl = getSiteUrl();
  const path = `/treatments/packages/${pkg.slug}`;
  return [
    breadcrumbJsonLd(siteUrl, [
      HOME,
      { name: "Packages", path: "/treatments/packages" },
      { name: pkg.name, path },
    ]),
    packageProductJsonLd({
      siteUrl,
      path,
      name: pkg.name,
      description: toPlainText(pkg.description, 200) || null,
      imageUrl: pkg.imageUrl,
      priceIdr: pkg.priceIdr,
      brandName: SITE_NAME,
    }),
  ];
}
