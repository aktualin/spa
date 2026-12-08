/**
 * Kartu treatment untuk katalog publik (/treatments).
 *
 * Memakai kelas legacy yang sama dengan halaman /menu supaya tampilannya
 * konsisten: `.treatment-card`, `.treatment-card_image`, `.price-row`, dll.
 */
import Link from "next/link";

import type { CatalogTreatment } from "@/lib/content/catalog";
import { copy, getPageCopy } from "@/lib/content/page-copy";
import { formatCompactIdr, formatDuration } from "@/lib/domain/pricing";

import { CatalogBadges } from "./catalog-badges";
import { CatalogWaCta } from "./catalog-cta";
import { toPlainText } from "@/lib/domain/rich-text";

type TreatmentCardProps = {
  treatment: CatalogTreatment;
  serviceMenuCard?: boolean;
  /** Tampilkan tombol WhatsApp di dalam kartu. */
  withCta?: boolean;
};

export async function TreatmentCard({
  treatment,
  serviceMenuCard = false,
  withCta = false,
}: TreatmentCardProps) {
  const pageCopy = await getPageCopy();
  const first = treatment.options[0];

  return (
    <div className={`treatment-card w-dyn-item ${serviceMenuCard ? "service-menu-card" : ""}`}>
      <Link
        href={`/treatments/${treatment.categorySlug}/${treatment.slug}`}
        className="treatment-card_image image-container"
      >
        {treatment.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={treatment.imageUrl}
            alt={treatment.name}
            loading="lazy"
            className="image-cover"
          />
        ) : null}
      </Link>
      <div className="treatment-card_body">
        <div className="eyebrow-s text-style-allcaps">{treatment.categoryName}</div>
        <CatalogBadges
          isNew={treatment.isNew}
          isBestSeller={treatment.isBestSeller}
          newLabel={copy(pageCopy, "global.badge_new")}
          bestSellerLabel={copy(pageCopy, "global.badge_best_seller")}
        />
        <h3
          className={`header-s ${serviceMenuCard ? "font-title not-italic font-bold" : ""}`}
        >
          <Link href={`/treatments/${treatment.categorySlug}/${treatment.slug}`}>
            {treatment.name}
          </Link>
        </h3>
        {treatment.description ? (
          <div className="body-m text-color-gray">
            {toPlainText(treatment.description)}
          </div>
        ) : null}

        {treatment.options.length > 0 ? (
          <div>
            {treatment.options.map((option) => (
              <div key={`${option.label}-${option.durationMin}`} className="price-row">
                <span className="price-row_duration">
                  {option.label || formatDuration(option.durationMin)}
                </span>
                <span>{formatCompactIdr(option.priceIdr)}</span>
              </div>
            ))}
          </div>
        ) : first ? (
          <div className="treatment-card_price-row">
            <span className="caption-s text-color-gray">
              {first.label || formatDuration(first.durationMin)}
            </span>
            <span>{formatCompactIdr(first.priceIdr)}</span>
          </div>
        ) : null}

        {withCta ? (
          <CatalogWaCta
            context="treatment"
            custom={treatment.whatsappMessage}
            values={{ treatment: treatment.name, category: treatment.categoryName }}
            label={copy(pageCopy, "global.book_via_whatsapp")}
          />
        ) : null}
      </div>
    </div>
  );
}

export default TreatmentCard;
