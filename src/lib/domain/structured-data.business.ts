/** Node bisnis & situs (Organization, WebSite, DaySpa per cabang) — lihat `structured-data.ts`. */
import type {
  JsonLdNode,
  SpaBranchInput,
  SpaBusinessInput,
} from "./structured-data.types.ts";

/** @id stabil Organization — dirujuk node lain di halaman yang sama. */
export function organizationId(siteUrl: string): string {
  return `${siteUrl}/#organization`;
}

/** @id stabil node DaySpa satu cabang. */
export function branchNodeId(siteUrl: string, slug: string): string {
  return `${siteUrl}/#branch-${slug}`;
}

/**
 * Alamat satu baris dari admin → PostalAddress.
 * Bagian setelah koma terakhir dibaca sebagai kota; kode pos 5 digit di
 * ujungnya dipisah ke `postalCode`.
 */
export function postalAddress(address: string): JsonLdNode {
  const clean = address.trim();
  const comma = clean.lastIndexOf(",");
  const street = comma > 0 ? clean.slice(0, comma).trim() : clean;
  const tail = comma > 0 ? clean.slice(comma + 1).trim() : "";
  const locality = /^(.*?)[,\s]+(\d{5})$/.exec(tail);
  return {
    "@type": "PostalAddress",
    ...(street ? { streetAddress: street } : {}),
    ...(tail ? { addressLocality: locality ? locality[1].trim() : tail } : {}),
    ...(locality ? { postalCode: locality[2] } : {}),
    addressCountry: "ID",
  };
}

function geoNode(branch: SpaBranchInput): JsonLdNode | null {
  if (branch.latitude === null || branch.longitude === null) return null;
  return {
    "@type": "GeoCoordinates",
    latitude: branch.latitude,
    longitude: branch.longitude,
  };
}

function branchNode(input: SpaBusinessInput, branch: SpaBranchInput): JsonLdNode {
  const geo = geoNode(branch);
  return {
    "@type": "DaySpa",
    "@id": branchNodeId(input.siteUrl, branch.slug),
    name: branch.name,
    url: input.siteUrl,
    parentOrganization: { "@id": organizationId(input.siteUrl) },
    ...(branch.address ? { address: postalAddress(branch.address) } : {}),
    ...(branch.phone ? { telephone: branch.phone } : {}),
    ...(geo ? { geo } : {}),
    ...(input.imageUrl ? { image: input.imageUrl } : {}),
  };
}

/** Organization pusat + satu node DaySpa untuk setiap cabang terbit. */
export function spaBusinessJsonLd(input: SpaBusinessInput): JsonLdNode[] {
  const organization: JsonLdNode = {
    "@type": "Organization",
    "@id": organizationId(input.siteUrl),
    name: input.name,
    url: input.siteUrl,
    ...(input.logoUrl ? { logo: input.logoUrl } : {}),
    ...(input.email ? { email: input.email } : {}),
    ...(input.telephone ? { telephone: input.telephone } : {}),
    ...(input.sameAs.length > 0 ? { sameAs: [...input.sameAs] } : {}),
  };
  return [organization, ...input.branches.map((branch) => branchNode(input, branch))];
}

/** WebSite root; `publisher` menunjuk Organization yang sama. */
export function websiteJsonLd(input: {
  siteUrl: string;
  name: string;
  description?: string | null;
}): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": `${input.siteUrl}/#website`,
    url: input.siteUrl,
    name: input.name,
    ...(input.description ? { description: input.description } : {}),
    inLanguage: "en",
    publisher: { "@id": organizationId(input.siteUrl) },
  };
}
