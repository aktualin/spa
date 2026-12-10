/** Path kanonik `/menu/[slug]` — lihat `page.tsx`. */
import { getCatalog, getPackage } from "@/lib/content/catalog";

/**
 * `/menu/[slug]` dan halaman detail `/treatments/...` menampilkan isi yang
 * sama, dan hanya yang `/treatments/...` masuk sitemap. Jadi `/menu/[slug]`
 * menunjuk ke sana lewat canonical supaya Google tidak mengindeks dua URL
 * untuk satu isi. Slug tak dikenal → canonical ke dirinya sendiri.
 */
export async function menuCanonicalPath(slug: string): Promise<string> {
  const catalog = await getCatalog();
  for (const category of catalog) {
    if (category.kind !== "TREATMENT") continue;
    const treatment = category.treatments.find((t) => t.slug === slug);
    if (treatment) return `/treatments/${category.slug}/${treatment.slug}`;
  }
  const pkg = await getPackage(slug);
  return pkg ? `/treatments/packages/${pkg.slug}` : `/menu/${slug}`;
}
