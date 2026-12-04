import { prisma } from "@/lib/prisma";

/**
 * Album yang disimpan dengan cover tapi belum punya foto: cover otomatis jadi
 * foto pertama, sehingga album langsung tampil di /gallery (halaman publik
 * hanya menampilkan album yang punya foto). Album yang sudah berisi foto tidak
 * disentuh.
 */
export async function ensureCoverAsFirstPhoto(albumId: string, coverUrl: string | null) {
  if (!coverUrl) return;
  const count = await prisma.galleryPhoto.count({ where: { albumId } });
  if (count > 0) return;
  await prisma.galleryPhoto.create({ data: { albumId, imageUrl: coverUrl, sortOrder: 0 } });
}

/** Cover lama boleh dihapus dari storage hanya bila tidak dipakai sebagai foto. */
export async function isUsedAsPhoto(url: string): Promise<boolean> {
  return (await prisma.galleryPhoto.count({ where: { imageUrl: url } })) > 0;
}
