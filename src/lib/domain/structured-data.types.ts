/** Tipe JSON-LD schema.org bersama — lihat `structured-data.ts`. */

/** Satu node JSON-LD (schema.org) yang siap diserialisasi. */
export type JsonLdNode = Record<string, unknown>;

/** Satu node atau grafik beberapa node. */
export type JsonLd = JsonLdNode | JsonLdNode[];

/** Cabang terbit yang dipetakan ke node `DaySpa` per lokasi. */
export type SpaBranchInput = {
  slug: string;
  name: string;
  address: string;
  /** Nomor tampilan, mis. "+62 813-1605-2040". */
  phone: string;
  latitude: number | null;
  longitude: number | null;
};

/** Identitas bisnis dari Kontak & Umum + modul Cabang. */
export type SpaBusinessInput = {
  siteUrl: string;
  name: string;
  logoUrl: string | null;
  imageUrl: string | null;
  email: string;
  telephone: string;
  /** Profil sosial (Instagram, TikTok, …) untuk `sameAs`. */
  sameAs: readonly string[];
  branches: readonly SpaBranchInput[];
};
