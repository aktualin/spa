import { IconFrame, type IconProps } from "./icons-frame";

/** Kontrol pemutar (marquee galeri): mundur, maju, jeda, putar. */
export function ChevronLeft({ className }: IconProps) {
  return (
    <IconFrame viewBox="0 0 8 12" className={className}>
      <path d="M6.5 1L1.5 6L6.5 11" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </IconFrame>
  );
}

export function ChevronRight({ className }: IconProps) {
  return (
    <IconFrame viewBox="0 0 8 12" className={className}>
      <path d="M1.5 1L6.5 6L1.5 11" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </IconFrame>
  );
}

export function Pause({ className }: IconProps) {
  return (
    <IconFrame viewBox="0 0 12 12" className={className}>
      <path d="M3.5 1.5V10.5M8.5 1.5V10.5" stroke="currentColor" strokeLinecap="round" />
    </IconFrame>
  );
}

export function Play({ className }: IconProps) {
  return (
    <IconFrame viewBox="0 0 12 12" className={className}>
      <path d="M3 1.5L10 6L3 10.5V1.5Z" stroke="currentColor" strokeLinejoin="round" />
    </IconFrame>
  );
}
