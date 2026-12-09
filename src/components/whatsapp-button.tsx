import { Directions, WhatsAppBrand } from "./icons";
import { getBranches } from "@/lib/content/branches";
import { copy, getPageCopy } from "@/lib/content/page-copy";
import { whatsAppHref } from "@/lib/content/whatsapp";
import { FLAGSHIP_LOCATION_SLUG } from "@/lib/domain/site-settings";

/**
 * The floating WhatsApp button (bottom-right on every page).
 *
 * It uses the official WhatsApp glyph and a soft pulse so it reads as the
 * primary contact action without shouting.
 *
 * Nomor dan pesan (template "default") dibaca dari modul Kontak & Umum;
 * label aksesibel dari CB global.fab_aria.
 */
export async function WhatsAppButton() {
  const [href, pageCopy, branches] = await Promise.all([
    whatsAppHref("default"),
    getPageCopy(),
    getBranches(),
  ]);
  const directions = branches.find(
    (branch) => branch.slug === FLAGSHIP_LOCATION_SLUG,
  ) ?? branches[0];
  if (!href && !directions?.mapsUrl) return null;
  const ariaLabel = copy(pageCopy, "global.fab_aria") || "Chat via WhatsApp";
  const directionsLabel =
    copy(pageCopy, "contact.location.directions") || "Get directions";
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      {directions?.mapsUrl ? (
        <a
          href={directions.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={directionsLabel}
          title={directionsLabel}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-cocoa text-cream-soft shadow-lg shadow-black/20 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa sm:h-14 sm:w-14"
        >
          <Directions className="h-6 w-6 sm:h-7 sm:w-7" />
        </a>
      ) : null}
      {href ? (
        <a
          href={href}
          data-wa-context="default"
          target="_blank"
          rel="noopener noreferrer"
          className="kama-whatsapp-fab group flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/20 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25d366] sm:h-14 sm:w-14"
          aria-label={ariaLabel}
        >
          <WhatsAppBrand className="relative z-[1] h-7 w-7 transition-transform duration-300 group-hover:rotate-6 sm:h-8 sm:w-8" />
        </a>
      ) : null}
    </div>
  );
}
