"use client";

import { useEffect, useState, type RefObject } from "react";

const INSTAGRAM_ORIGIN = "https://www.instagram.com";

/**
 * Perkiraan tinggi embed sebelum Instagram melapor: header (~60px) + media
 * potret 4:5 (rasio paling umum di feed) + footer (~190px). Lebih baik sedikit
 * ruang putih di dalam kartu daripada footer terpotong.
 */
export function estimateEmbedHeight(width: number): number {
  return Math.round(width * 1.25 + 250);
}

/**
 * Tinggi iframe embed Instagram. Iframe embed mengirim `postMessage`
 * `{type: "MEASURE", details: {height}}` ke halaman induk (mekanisme yang
 * dipakai embed.js resmi); pesan hanya diterima dari origin Instagram dan
 * dari iframe milik kartu ini. Sebelum itu tinggi diperkirakan dari lebar.
 */
export function useInstagramEmbedHeight(frameRef: RefObject<HTMLIFrameElement | null>) {
  const [estimate, setEstimate] = useState(560);
  const [measured, setMeasured] = useState<number | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(() => setEstimate(estimateEmbedHeight(frame.clientWidth)));
    observer.observe(frame);

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== INSTAGRAM_ORIGIN || event.source !== frame.contentWindow) return;
      let payload: unknown = event.data;
      if (typeof payload === "string") {
        try {
          payload = JSON.parse(payload);
        } catch {
          return;
        }
      }
      const message = payload as { type?: string; details?: { height?: unknown } } | null;
      const height = Number(message?.details?.height);
      if (message?.type === "MEASURE" && height > 100 && height < 5000) setMeasured(Math.ceil(height));
    };
    window.addEventListener("message", onMessage);
    return () => {
      observer.disconnect();
      window.removeEventListener("message", onMessage);
    };
  }, [frameRef]);

  return measured ?? estimate;
}
