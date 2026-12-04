-- Service Menu → "Add Ons" sebelumnya mengarah ke /menu#body, yaitu section
-- "Body & Scrub" yang hanya memuat add-on ber-addonSection BODY (Body Scrub,
-- Body Mask). Di admin/DB, Add-ons adalah SATU kategori (slug add-ons) berisi
-- 5 item (Body Scrub, Body Mask, Bath Ritual, Head & Scalp, Face Ritual),
-- jadi tamu mendarat di "Body" dan bukan di Add-ons. Sekarang diarahkan ke
-- halaman detail kategori /treatments/add-ons yang memuat kelimanya.
--
-- Menu adalah permukaan beku (tanpa editor admin) → UPDATE tanpa syarat by id.
-- Berlaku untuk header/drawer dan kolom footer. Idempoten.

UPDATE "MenuItem"
SET "linkType" = 'INTERNAL_URL'::"MenuLinkType",
    "url" = '/treatments/add-ons',
    "updatedAt" = now()
WHERE "id" IN ('menu-services-link-2', 'footer-services-2');
