/**
 * Status tayang album di /gallery: halaman publik hanya menampilkan album
 * published yang punya minimal satu foto (lihat `src/app/gallery/page.tsx`).
 */
export function AlbumVisibilityNotice({
  slug,
  isPublished,
  photoCount,
}: {
  slug: string;
  isPublished: boolean;
  photoCount: number;
}) {
  if (isPublished && photoCount > 0) {
    return (
      <p role="status" className="mt-4 rounded-md bg-green-50 px-3 py-2 text-sm text-green-800">
        This album is live on the Gallery page.{" "}
        <a href={`/gallery#${slug}`} target="_blank" rel="noopener noreferrer" className="underline">
          View on /gallery
        </a>
      </p>
    );
  }

  const reasons = [
    !isPublished ? "it is still a draft (tick “Show on website” in Edit album details)" : null,
    photoCount === 0 ? "it has no photos yet — pick files under “Upload multiple photos” below and they are published immediately" : null,
  ].filter(Boolean);

  return (
    <p role="status" className="mt-4 rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-800">
      Not shown on /gallery yet: {reasons.join(" and ")}.
    </p>
  );
}
