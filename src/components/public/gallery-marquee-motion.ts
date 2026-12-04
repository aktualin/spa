"use client";

import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";

/** Kecepatan marquee (px/detik) — sengaja pelan. */
const SPEED = 24;
/** Jeda otomatis setelah tombol maju/mundur atau sentuhan (ms). */
const NUDGE_PAUSE = 1600;

/**
 * Gerak marquee galeri di atas kontainer scroll horizontal yang isinya
 * digandakan (set A + set B identik). Posisi disimpan sebagai float sendiri
 * karena `scrollLeft` dibulatkan browser; saat melewati lebar satu set,
 * posisi dilompatkan mundur satu set → loop mulus tanpa ujung.
 *
 * Berhenti saat hover/fokus/sentuh, tab tersembunyi, tombol jeda, dan
 * `prefers-reduced-motion` (tombol maju/mundur tetap berfungsi).
 */
export function useMarqueeMotion(trackRef: RefObject<HTMLDivElement | null>, loop: boolean) {
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const hold = useRef(false);
  const pos = useRef(0);
  const resumeAt = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || !loop || !playing || reduced) return;
    let frame = 0;
    let last = performance.now();
    pos.current = el.scrollLeft;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      // Pengguna menggeser / tombol smooth-scroll → ikuti posisi nyata.
      if (Math.abs(el.scrollLeft - pos.current) > 2) pos.current = el.scrollLeft;
      if (!hold.current && !document.hidden && now > resumeAt.current) {
        const half = el.scrollWidth / 2;
        pos.current += (SPEED * dt) / 1000;
        if (pos.current >= half) pos.current -= half;
        el.scrollLeft = pos.current;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [trackRef, loop, playing, reduced]);

  /** Geser satu foto ke depan (1) atau ke belakang (-1), tetap dalam loop. */
  function step(direction: 1 | -1) {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const size = first.getBoundingClientRect().width + gap;
    const half = el.scrollWidth / 2;
    if (loop && direction === -1 && el.scrollLeft - size < 0) el.scrollLeft += half;
    if (loop && direction === 1 && el.scrollLeft + size >= half) el.scrollLeft -= half;
    pos.current = el.scrollLeft;
    resumeAt.current = performance.now() + NUDGE_PAUSE;
    el.scrollBy({ left: direction * size, behavior: reduced ? "auto" : "smooth" });
  }

  const holdOn = () => (hold.current = true);
  const holdOff = () => {
    hold.current = false;
    resumeAt.current = performance.now() + NUDGE_PAUSE;
  };

  return {
    playing,
    canAutoplay: loop && !reduced,
    togglePlaying: () => setPlaying((value) => !value),
    step,
    holdProps: {
      onMouseEnter: holdOn,
      onMouseLeave: holdOff,
      onFocus: holdOn,
      onBlur: holdOff,
      // Sentuhan saja: klik mouse tidak boleh melepas jeda hover.
      onPointerDown: (e: PointerEvent) => e.pointerType !== "mouse" && holdOn(),
      onPointerUp: (e: PointerEvent) => e.pointerType !== "mouse" && holdOff(),
      onPointerCancel: holdOff,
    },
  };
}
