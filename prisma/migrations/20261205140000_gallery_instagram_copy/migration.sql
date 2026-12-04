-- Section Instagram di /gallery (postingan dari admin "Feed Instagram",
-- tampil di bawah album). Reader page-copy tidak punya fallback statis,
-- jadi key wajib di-INSERT. ContentBlock tanpa editor admin → INSERT bila
-- belum ada. Idempoten.

INSERT INTO "ContentBlock" ("key", "group", "value", "updatedAt") VALUES
  ('gallery.instagram_title', 'gallery', 'Moments on Instagram', now()),
  ('gallery.instagram_embed_title', 'gallery', 'Instagram post {n} of {m}', now()),
  ('gallery.instagram_view_label', 'gallery', 'View on Instagram', now())
ON CONFLICT ("key") DO NOTHING;
