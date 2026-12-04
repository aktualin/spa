-- Label aksesibel kontrol marquee di /gallery (mundur · jeda/putar · maju).
-- Reader page-copy tidak punya fallback statis, jadi key wajib di-INSERT.
-- ContentBlock tanpa editor admin → INSERT bila belum ada. Idempoten.

INSERT INTO "ContentBlock" ("key", "group", "value", "updatedAt") VALUES
  ('gallery.marquee_prev', 'gallery', 'Show previous photos', now()),
  ('gallery.marquee_next', 'gallery', 'Show next photos', now()),
  ('gallery.marquee_pause', 'gallery', 'Pause photo scroll', now()),
  ('gallery.marquee_play', 'gallery', 'Play photo scroll', now())
ON CONFLICT ("key") DO NOTHING;
