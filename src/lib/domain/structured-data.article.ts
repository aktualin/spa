/** BlogPosting untuk halaman Journal — lihat `structured-data.ts`. */
import { organizationId } from "./structured-data.business.ts";
import type { JsonLdNode } from "./structured-data.types.ts";
import { absoluteUrl } from "./structured-data.url.ts";

export type ArticleInput = {
  siteUrl: string;
  path: string;
  headline: string;
  description?: string | null;
  imageUrl?: string | null;
  datePublished?: string | null;
  dateModified?: string | null;
  section?: string | null;
  tags?: readonly string[];
  publisherName: string;
};

/** `BlogPosting`; author & publisher menunjuk Organization situs. */
export function articleJsonLd(input: ArticleInput): JsonLdNode {
  const url = absoluteUrl(input.siteUrl, input.path);
  const publisher = {
    "@type": "Organization",
    "@id": organizationId(input.siteUrl),
    name: input.publisherName,
  };
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: input.headline,
    url,
    inLanguage: "en",
    author: publisher,
    publisher,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(input.description ? { description: input.description } : {}),
    ...(input.imageUrl ? { image: [input.imageUrl] } : {}),
    ...(input.datePublished ? { datePublished: input.datePublished } : {}),
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
    ...(input.section ? { articleSection: input.section } : {}),
    ...(input.tags && input.tags.length > 0 ? { keywords: input.tags.join(", ") } : {}),
  };
}
