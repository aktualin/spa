import { copy, type PageCopy } from "@/lib/content/page-copy";

/** Microcopy marquee + lightbox galeri dari CB; {n}/{m} diganti di klien. */
export function galleryLabels(pageCopy: PageCopy) {
  return {
    altFallback: copy(pageCopy, "gallery.alt_fallback") || "KAMA Spa gallery photo",
    gridAria: copy(pageCopy, "gallery.grid_aria") || "Open photo {n} of {m}",
    lightboxPrev: copy(pageCopy, "gallery.lightbox_prev") || "Previous photo",
    lightboxNext: copy(pageCopy, "gallery.lightbox_next") || "Next photo",
    lightboxClose: copy(pageCopy, "gallery.lightbox_close") || "Close preview",
    lightboxCounter: copy(pageCopy, "gallery.lightbox_counter") || "{n} / {m}",
    marqueePrev: copy(pageCopy, "gallery.marquee_prev") || "Show previous photos",
    marqueeNext: copy(pageCopy, "gallery.marquee_next") || "Show next photos",
    marqueePause: copy(pageCopy, "gallery.marquee_pause") || "Pause photo scroll",
    marqueePlay: copy(pageCopy, "gallery.marquee_play") || "Play photo scroll",
  };
}

/** Label section Instagram di /gallery. */
export function instagramLabels(pageCopy: PageCopy) {
  return {
    title: copy(pageCopy, "gallery.instagram_title") || "Moments on Instagram",
    follow: copy(pageCopy, "global.instagram_follow_label") || "Follow Us",
    embedTitle: copy(pageCopy, "gallery.instagram_embed_title") || "Instagram post {n} of {m}",
    view: copy(pageCopy, "gallery.instagram_view_label") || "View on Instagram",
  };
}
