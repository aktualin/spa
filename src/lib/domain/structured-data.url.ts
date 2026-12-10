/** URL absolut untuk node JSON-LD — lihat `structured-data.ts`. */

/** `siteUrl` + path relatif; "/" dan string kosong kembali ke `siteUrl`. */
export function absoluteUrl(siteUrl: string, path: string): string {
  if (!path || path === "/") return siteUrl;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
