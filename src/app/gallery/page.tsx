import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import {
  PublicEmptyState,
  PublicPageHeader,
  PublicSectionHeader,
} from "@/components/public/page-parts";
import { GalleryMarquee } from "@/components/public/gallery-marquee";
import { getGalleryAlbums } from "@/lib/content/gallery";
import { copy, getPageCopy } from "@/lib/content/page-copy";
import { photoAltText } from "@/lib/domain/gallery";
import { withPageSeo } from "@/lib/content/seo";
import { getInstagramPosts } from "@/lib/content/homepage";
import { getSiteSettings } from "@/lib/content/site";

import { GalleryInstagram } from "./gallery-instagram";
import { galleryLabels, instagramLabels } from "./gallery-labels";

export async function generateMetadata(): Promise<Metadata> {
  return withPageSeo("/gallery", {});
}

export default async function GalleryPage() {
  const [albums, pageCopy, posts, settings] = await Promise.all([
    getGalleryAlbums(),
    getPageCopy(),
    getInstagramPosts(),
    getSiteSettings(),
  ]);
  const withPhotos = albums.filter((album) => album.photos.length > 0);
  const labels = galleryLabels(pageCopy);

  return (
    <>
      <Navigation />
      <main className="flex-1">
        <PublicPageHeader
          eyebrow={copy(pageCopy, "gallery.hero.eyebrow")}
          title={copy(pageCopy, "gallery.hero.title")}
          description={copy(pageCopy, "gallery.hero.description")}
        />

        {withPhotos.length === 0 ? (
          <Reveal as="section" className="bg-cream">
            <div className="container-kama py-14 md:py-16 lg:py-20">
              <PublicEmptyState
                title={copy(pageCopy, "gallery.empty_title")}
                description={copy(pageCopy, "gallery.empty_description")}
              />
            </div>
          </Reveal>
        ) : (
          withPhotos.map((album, index) => (
            <Reveal
              key={album.slug}
              as="section"
              id={album.slug}
              className={index % 2 === 0 ? "bg-cream" : "bg-cream-soft"}
            >
              <div className="container-kama py-14 md:py-16 lg:py-20">
                {/* Deskripsi album = HTML dari editor (dirender RichText di
                    dalam header): gambar bisa di kiri/kanan teks atau blok. */}
                <PublicSectionHeader
                  eyebrow={`${album.photos.length} ${copy(pageCopy, "gallery.photo_count_suffix")}`}
                  title={album.name}
                  description={album.description || undefined}
                />
                <div className="mt-8">
                  <GalleryMarquee
                    photos={album.photos.map((photo) => ({
                      imageUrl: photo.imageUrl,
                      caption: photo.caption,
                      // Alt kosong → caption → nama album.
                      altText: photoAltText(photo, album.name),
                    }))}
                    labels={labels}
                  />
                </div>
              </div>
            </Reveal>
          ))
        )}

        {/* Instagram di bawah album; warna latar melanjutkan selang-seling album. */}
        <GalleryInstagram
          posts={posts}
          instagramUrl={settings.instagramUrl || null}
          labels={instagramLabels(pageCopy)}
          tone={Math.max(withPhotos.length, 1) % 2 === 0 ? "bg-cream" : "bg-cream-soft"}
        />
      </main>
      <Footer />
    </>
  );
}
