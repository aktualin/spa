import { fillCopy } from "@/components/copy-text";
import { Instagram } from "@/components/icons";
import { PublicSectionHeader } from "@/components/public/page-parts";
import { InstagramEmbedCard } from "@/components/public/instagram-embed-card";
import { Reveal } from "@/components/reveal";
import type { InstagramItem } from "@/lib/domain/homepage";
import { instagramUsernameFromUrl } from "@/lib/domain/site-settings.social";

/**
 * Section Instagram di bawah album /gallery: postingan dari admin
 * "Feed Instagram" (embed resmi) dalam grid masonry bertema. Tanpa
 * postingan → section tidak dirender.
 */
export function GalleryInstagram({
  posts,
  instagramUrl,
  labels,
  tone,
}: {
  posts: InstagramItem[] | null;
  instagramUrl: string | null;
  labels: { title: string; follow: string; embedTitle: string; view: string };
  tone: "bg-cream" | "bg-cream-soft";
}) {
  if (!posts || posts.length === 0) return null;
  const username = instagramUrl ? instagramUsernameFromUrl(instagramUrl) : null;

  return (
    <Reveal as="section" id="instagram" className={tone}>
      <div className="container-kama py-14 md:py-16 lg:py-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <PublicSectionHeader eyebrow={username ? `@${username}` : undefined} title={labels.title} />
          {instagramUrl ? (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline shrink-0 gap-2 self-start sm:self-auto"
            >
              <Instagram className="h-4 w-4" />
              {labels.follow}
            </a>
          ) : null}
        </div>

        <div className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {posts.map((post, index) => (
            <InstagramEmbedCard
              key={post.key}
              embedUrl={post.embedUrl}
              postUrl={post.postUrl}
              title={fillCopy(labels.embedTitle, { n: index + 1, m: posts.length })}
              viewLabel={labels.view}
            />
          ))}
        </div>
      </div>
    </Reveal>
  );
}
