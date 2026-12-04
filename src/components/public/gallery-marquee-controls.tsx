import { ChevronLeft, ChevronRight, Pause, Play } from "@/components/icons";

export type MarqueeControlLabels = {
  marqueePrev: string;
  marqueeNext: string;
  marqueePause: string;
  marqueePlay: string;
};

const control =
  "flex size-11 items-center justify-center rounded-full border border-cocoa/40 text-cocoa transition-colors hover:bg-cocoa hover:text-cream-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa";

/** Tombol mundur · jeda/putar · maju di bawah marquee galeri. */
export function GalleryMarqueeControls({
  labels,
  playing,
  canAutoplay,
  onStep,
  onToggle,
}: {
  labels: MarqueeControlLabels;
  playing: boolean;
  canAutoplay: boolean;
  onStep: (direction: 1 | -1) => void;
  onToggle: () => void;
}) {
  return (
    <div className="mt-6 flex items-center justify-end gap-2">
      <button type="button" className={control} aria-label={labels.marqueePrev} onClick={() => onStep(-1)}>
        <ChevronLeft className="h-3 w-2" />
      </button>
      {canAutoplay ? (
        <button
          type="button"
          className={control}
          aria-label={playing ? labels.marqueePause : labels.marqueePlay}
          aria-pressed={!playing}
          onClick={onToggle}
        >
          {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
        </button>
      ) : null}
      <button type="button" className={control} aria-label={labels.marqueeNext} onClick={() => onStep(1)}>
        <ChevronRight className="h-3 w-2" />
      </button>
    </div>
  );
}
