/** Komposisi JSON-LD halaman editorial (journal & event) — lihat `page-structured-data.ts`. */
import type { PublicEvent } from "@/lib/content/events";
import type { JournalPost } from "@/lib/content/journal";
import { journalPath } from "@/lib/domain/journal";
import { SITE_NAME } from "@/lib/domain/seo";
import { toPlainText } from "@/lib/domain/rich-text";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  eventJsonLd,
  type JsonLdNode,
} from "@/lib/domain/structured-data";
import { getSiteUrl } from "@/lib/site-url";

const HOME = { name: "Home", path: "/" };
const JOURNAL = { name: "Journal", path: "/our-story/journal" };
const EVENTS = { name: "Events", path: "/events" };

/** Artikel Journal: Breadcrumb + BlogPosting. */
export function journalPostPageJsonLd(post: JournalPost): JsonLdNode[] {
  const siteUrl = getSiteUrl();
  const path = journalPath(post.slug);
  return [
    breadcrumbJsonLd(siteUrl, [HOME, JOURNAL, { name: post.title, path }]),
    articleJsonLd({
      siteUrl,
      path,
      headline: post.title,
      description: post.excerpt,
      imageUrl: post.coverUrl,
      datePublished: post.publishedAt?.toISOString() ?? null,
      dateModified: post.updatedAt?.toISOString() ?? null,
      section: post.category,
      tags: post.tags,
      publisherName: SITE_NAME,
    }),
  ];
}

/** Detail event: Breadcrumb + Event. */
export function eventPageJsonLd(event: PublicEvent): JsonLdNode[] {
  const siteUrl = getSiteUrl();
  const path = `/events/${event.slug}`;
  return [
    breadcrumbJsonLd(siteUrl, [HOME, EVENTS, { name: event.title, path }]),
    eventJsonLd({
      siteUrl,
      path,
      name: event.title,
      description: toPlainText(event.description, 250) || null,
      imageUrl: event.coverUrl,
      startDate: event.startDate?.toISOString() ?? null,
      endDate: event.endDate?.toISOString() ?? null,
      locationName: event.location,
      organizerName: SITE_NAME,
    }),
  ];
}
