-- "Loyalty Member" dihapus dari dropdown Service Menu (header + drawer mobile)
-- atas permintaan klien: bukan layanan, tidak termasuk daftar Services.
-- Kolom Services di footer memang tidak pernah memuatnya. Kartu highlight
-- membership di panel dropdown tidak disentuh.
--
-- Menu adalah permukaan beku (tanpa editor admin) → DELETE tanpa syarat by id.
-- Idempoten (baris yang sudah hilang tidak menghasilkan error).

DELETE FROM "MenuItem" WHERE "id" = 'menu-services-link-4';
