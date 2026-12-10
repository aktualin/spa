/** Node Service/Product halaman katalog — lihat `structured-data.ts`. */
import { organizationId } from "./structured-data.business.ts";
import type { JsonLdNode } from "./structured-data.types.ts";
import { absoluteUrl } from "./structured-data.url.ts";

/** Satu opsi harga treatment (durasi opsional). */
export type ServiceOfferInput = { priceIdr: number; durationMin?: number };

export type TreatmentServiceInput = {
  siteUrl: string;
  path: string;
  name: string;
  description?: string | null;
  imageUrl?: string | null;
  categoryName?: string | null;
  offers?: readonly ServiceOfferInput[];
};

function offerNodes(url: string, offers: readonly ServiceOfferInput[]): JsonLdNode[] {
  return offers
    .filter((offer) => offer.priceIdr > 0)
    .map((offer) => ({
      "@type": "Offer",
      url,
      price: offer.priceIdr,
      priceCurrency: "IDR",
      availability: "https://schema.org/InStock",
      ...(offer.durationMin && offer.durationMin > 0
        ? {
            eligibleDuration: {
              "@type": "QuantitativeValue",
              unitCode: "MIN",
              value: offer.durationMin,
            },
          }
        : {}),
    }));
}

/** Treatment = `Service` yang disediakan KAMA Spa, lengkap dengan opsi harga. */
export function treatmentServiceJsonLd(input: TreatmentServiceInput): JsonLdNode {
  const url = absoluteUrl(input.siteUrl, input.path);
  const offers = offerNodes(url, input.offers ?? []);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: input.name,
    url,
    ...(input.description ? { description: input.description } : {}),
    ...(input.imageUrl ? { image: input.imageUrl } : {}),
    ...(input.categoryName ? { serviceType: input.categoryName } : {}),
    provider: { "@id": organizationId(input.siteUrl) },
    ...(offers.length > 0 ? { offers } : {}),
  };
}

export type PackageProductInput = {
  siteUrl: string;
  path: string;
  name: string;
  description?: string | null;
  imageUrl?: string | null;
  priceIdr: number;
  brandName: string;
};

/** Package = `Product` berharga tetap dengan satu Offer. */
export function packageProductJsonLd(input: PackageProductInput): JsonLdNode {
  const url = absoluteUrl(input.siteUrl, input.path);
  return {
    "@type": "Product",
    "@id": `${url}#product`,
    name: input.name,
    url,
    ...(input.description ? { description: input.description } : {}),
    ...(input.imageUrl ? { image: input.imageUrl } : {}),
    brand: { "@type": "Brand", name: input.brandName },
    ...(input.priceIdr > 0
      ? {
          offers: {
            "@type": "Offer",
            url,
            price: input.priceIdr,
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}
