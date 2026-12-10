/** BreadcrumbList untuk halaman detail — lihat `structured-data.ts`. */
import type { JsonLdNode } from "./structured-data.types.ts";
import { absoluteUrl } from "./structured-data.url.ts";

export type BreadcrumbItem = { name: string; path: string };

/** Remah roti berurutan; `path` relatif dijadikan URL absolut. */
export function breadcrumbJsonLd(
  siteUrl: string,
  items: readonly BreadcrumbItem[],
): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(siteUrl, item.path),
    })),
  };
}
