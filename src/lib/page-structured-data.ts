/**
 * Komposisi JSON-LD per halaman detail dari entitas yang SUDAH dibaca
 * halaman (tanpa query tambahan). Aturan node-nya ada di
 * `@/lib/domain/structured-data`; berkas ini hanya merangkai.
 *
 * Implementasinya dipecah ke berkas `page-structured-data.*.ts`; berkas ini
 * hanya mengekspor ulang simbol publiknya.
 */

export {
  treatmentPageJsonLd,
  packagePageJsonLd,
} from "./page-structured-data.catalog.ts";
export {
  journalPostPageJsonLd,
  eventPageJsonLd,
} from "./page-structured-data.editorial.ts";
