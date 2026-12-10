/** Event untuk halaman detail event — lihat `structured-data.ts`. */
import { organizationId } from "./structured-data.business.ts";
import type { JsonLdNode } from "./structured-data.types.ts";
import { absoluteUrl } from "./structured-data.url.ts";

export type EventInput = {
  siteUrl: string;
  path: string;
  name: string;
  description?: string | null;
  imageUrl?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  locationName?: string | null;
  organizerName: string;
};

/** `Event` luring; kolom kosong tidak ditulis ke node. */
export function eventJsonLd(input: EventInput): JsonLdNode {
  const url = absoluteUrl(input.siteUrl, input.path);
  return {
    "@type": "Event",
    "@id": `${url}#event`,
    name: input.name,
    url,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    organizer: {
      "@type": "Organization",
      "@id": organizationId(input.siteUrl),
      name: input.organizerName,
    },
    ...(input.description ? { description: input.description } : {}),
    ...(input.imageUrl ? { image: [input.imageUrl] } : {}),
    ...(input.startDate ? { startDate: input.startDate } : {}),
    ...(input.endDate ? { endDate: input.endDate } : {}),
    ...(input.locationName
      ? { location: { "@type": "Place", name: input.locationName } }
      : {}),
  };
}
