/**
 * Foto album galeri sebagai marquee horizontal pelan yang bisa dikendalikan
 * (mundur · jeda/putar · maju), digeser manual, dan diklik untuk lightbox.
 *
 * SSR/tanpa JS: satu baris foto yang bisa di-scroll biasa. Setelah hidrasi,
 * bila fotonya melebihi lebar layar, isi digandakan (salinan `aria-hidden`,
 * tidak bisa difokus) agar loop mulus; bila tidak, kontrol disembunyikan.
 */
"use client";

import { useEffect, useRef, useState } from "react";

import { fillCopy } from "@/components/copy-text";

import { GalleryLightbox, type GalleryLabels, type LightboxPhoto } from "./gallery-lightbox";
import { GalleryMarqueeControls, type MarqueeControlLabels } from "./gallery-marquee-controls";
import { useMarqueeMotion } from "./gallery-marquee-motion";

export type GalleryMarqueeLabels = GalleryLabels & MarqueeControlLabels;

export function GalleryMarquee({ photos, labels }: { photos: LightboxPhoto[]; labels: GalleryMarqueeLabels }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);
  const [open, setOpen] = useState<{ index: number; nonce: number } | null>(null);
  const motion = useMarqueeMotion(trackRef, overflows);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    // Ukur dari satu set foto (setengah isi saat sudah digandakan).
    const measure = () =>
      setOverflows((loop) => (loop ? el.scrollWidth / 2 : el.scrollWidth) > el.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (photos.length === 0) return null;
  const sets = overflows ? [0, 1] : [0];

  return (
    <div {...motion.holdProps}>
      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sets.flatMap((set) =>
          photos.map((photo, index) => (
            <button
              key={`${set}-${photo.imageUrl}-${index}`}
              type="button"
              tabIndex={set === 0 ? undefined : -1}
              aria-hidden={set === 0 ? undefined : true}
              onClick={() => setOpen((current) => ({ index, nonce: (current?.nonce ?? 0) + 1 }))}
              aria-label={fillCopy(labels.gridAria, { n: index + 1, m: photos.length })}
              className="image-container aspect-[4/3] w-[78vw] shrink-0 overflow-hidden transition-opacity hover:opacity-90 sm:w-[44vw] lg:w-[28rem]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.imageUrl}
                alt={set === 0 ? photo.altText || photo.caption || labels.altFallback : ""}
                loading="lazy"
                draggable={false}
                className="image-cover"
              />
            </button>
          )),
        )}
      </div>

      {overflows ? (
        <GalleryMarqueeControls
          labels={labels}
          playing={motion.playing}
          canAutoplay={motion.canAutoplay}
          onStep={motion.step}
          onToggle={motion.togglePlaying}
        />
      ) : null}

      {open ? (
        <GalleryLightbox key={open.nonce} photos={photos} initialIndex={open.index} labels={labels} />
      ) : null}
    </div>
  );
}
