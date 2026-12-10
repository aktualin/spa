/** Serialisasi aman JSON-LD untuk <script> inline — lihat `structured-data.ts`. */
import type { JsonLd } from "./structured-data.types.ts";

/**
 * `JSON.stringify` dengan `<` dan pemisah baris Unicode di-escape, sehingga
 * teks konten admin tidak bisa menutup tag `<script>` (XSS) dan JSON-nya
 * tetap valid untuk dibaca crawler.
 */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
