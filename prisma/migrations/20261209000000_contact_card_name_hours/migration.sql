-- Kartu info cabang di /contact menampilkan `{name} | {area}`. Judul cabang
-- utama diubah dari "South Jakarta" menjadi "KAMA Spa"; jam buka disamakan
-- dengan nilai yang sudah dipakai cabang ("Monday to Sunday — 10 AM to 9 PM"),
-- termasuk fallback jam di Kontak & Umum. Dijaga oleh nilai lama persis agar
-- suntingan admin lain tidak tertimpa. Aman dijalankan ulang.

UPDATE "Branch"
SET "name" = 'KAMA Spa'
WHERE "slug" = 'south-jakarta' AND "name" = 'South Jakarta';

UPDATE "Branch"
SET "openingHours" = ARRAY['Monday to Sunday — 10 AM to 9 PM']::text[]
WHERE "slug" = 'south-jakarta'
  AND "openingHours" = ARRAY['Mon – Sun. 10 AM – 8 PM']::text[];

UPDATE "SiteSettings"
SET "openingHours" = ARRAY['Monday to Sunday — 10 AM to 9 PM']::text[]
WHERE "id" = 'singleton'
  AND "openingHours" = ARRAY['Mon – Sun. 10 AM – 8 PM']::text[];
