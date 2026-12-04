"use client";

import { useRef, useState } from "react";

import { ExternalLink } from "@/components/icons";

import { useInstagramEmbedHeight } from "./instagram-embed-height";

/**
 * Satu postingan Instagram (iframe embed resmi) dalam bingkai bertema KAMA.
 * Isi iframe milik Instagram dan tidak bisa di-styling; bingkai, tinggi,
 * skeleton, dan tautan di bawahnya yang mengikuti tema situs.
 */
export function InstagramEmbedCard({
  embedUrl,
  postUrl,
  title,
  viewLabel,
}: {
  embedUrl: string;
  postUrl: string;
  title: string;
  viewLabel: string;
}) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [loaded, setLoaded] = useState(false);
  const height = useInstagramEmbedHeight(frameRef);

  return (
    <figure className="mb-6 flex min-w-0 break-inside-avoid flex-col gap-3 rounded-2xl border border-clay/60 bg-cream-card p-2 sm:p-3">
      <div className="relative overflow-hidden rounded-xl bg-white" style={{ height }}>
        {loaded ? null : (
          <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-cream motion-reduce:animate-none" />
        )}
        <iframe
          ref={frameRef}
          src={embedUrl}
          title={title}
          loading="lazy"
          scrolling="no"
          onLoad={() => setLoaded(true)}
          className="relative block h-full w-full border-0"
        />
      </div>
      <figcaption className="px-1 pb-1">
        <a
          href={postUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-cocoa underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          {viewLabel}
          <ExternalLink className="h-3 w-3" />
        </a>
      </figcaption>
    </figure>
  );
}
