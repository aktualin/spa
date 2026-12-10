-- Keywords brand ("KAMASPA", "KAMA", "KAMA Spa Jakarta") ditambahkan ke
-- keywords SEO global supaya setiap halaman memuat variasi nama brand di
-- samping kata kunci lokasi/layanan. Entri lama dipertahankan: varian brand
-- ditaruh di depan (urutan menentukan mana yang bertahan saat batas 12
-- keywords per halaman tercapai), duplikat case-insensitive dibuang. Aman
-- dijalankan ulang karena baris yang sudah memuat KAMASPA dan KAMA dilewati.

UPDATE "SiteSettings"
SET "seoKeywords" = ARRAY(
  SELECT k
  FROM (
    SELECT k, ord,
      row_number() OVER (PARTITION BY lower(k) ORDER BY ord) AS rn
    FROM unnest(
      ARRAY['KAMA Spa', 'KAMASPA', 'KAMA', 'KAMA Spa Jakarta'] || "seoKeywords"
    ) WITH ORDINALITY AS t(k, ord)
  ) ranked
  WHERE rn = 1
  ORDER BY ord
)
WHERE "id" = 'singleton'
  AND NOT ("seoKeywords" @> ARRAY['KAMASPA', 'KAMA']::text[]);
