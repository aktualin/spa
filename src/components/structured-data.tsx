import { serializeJsonLd, type JsonLd } from "@/lib/domain/structured-data";

/**
 * JSON-LD schema.org (hasil kaya Google). Datanya dibangun dari konten
 * database, jadi otomatis ikut berubah saat admin mengubah isi halaman.
 */
export function StructuredData({ data }: { data: JsonLd | null | undefined }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
