-- Service Menu → "Body Massage" sebelumnya mengarah ke /menu#massage, sama
-- dengan "Chair Services". Grid #massage menampilkan kategori Reflexology
-- (Chair Reflexology/Spa/Body Recovery, sortOrder 0) lebih dulu, sehingga tamu
-- yang klik Body Massage justru mendarat di kartu chair. Sekarang diarahkan ke
-- halaman detail kategori /treatments/body-massage.
--
-- Menu adalah permukaan beku (tanpa editor admin) → UPDATE tanpa syarat by id.
-- Berlaku untuk header/drawer dan kolom footer. DB kosong: tidak ada baris yang
-- cocok, seed yang mengisi. Idempoten, aman dijalankan ulang.

UPDATE "MenuItem"
SET "linkType" = 'INTERNAL_URL'::"MenuLinkType",
    "url" = '/treatments/body-massage',
    "updatedAt" = now()
WHERE "id" IN ('menu-services-link-0', 'footer-services-0');
