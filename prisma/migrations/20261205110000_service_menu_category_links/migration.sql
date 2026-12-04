-- Service Menu diseragamkan: setiap link membuka halaman kategori katalog
-- (/treatments/<kategori>), sama dengan struktur di admin. Sebelumnya campur
-- antara /treatments/... dan anchor /menu#... yang rancu (#massage memuat chair
-- + body massage sekaligus). Melengkapi 20261205090000 (Body Massage) dan
-- 20261205100000 (Add Ons):
--   Chair Services       → /treatments/reflexology (kategori "Reflexology")
--   All Day Spa Packages → /treatments/packages
--
-- Menu adalah permukaan beku (tanpa editor admin) → UPDATE tanpa syarat by id,
-- header/drawer + kolom footer. Idempoten.

UPDATE "MenuItem"
SET "linkType" = 'INTERNAL_URL'::"MenuLinkType",
    "url" = '/treatments/reflexology',
    "updatedAt" = now()
WHERE "id" IN ('menu-services-link-1', 'footer-services-1');

UPDATE "MenuItem"
SET "linkType" = 'INTERNAL_URL'::"MenuLinkType",
    "url" = '/treatments/packages',
    "updatedAt" = now()
WHERE "id" IN ('menu-services-link-3', 'footer-services-3');
