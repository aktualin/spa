/**
 * Kartu paket (All Day Spa / bundle) untuk katalog publik.
 */
import Link from "next/link";

import type { CatalogPackage } from "@/lib/content/catalog";
import { copy, getPageCopy } from "@/lib/content/page-copy";
import { formatCompactIdr, formatDuration } from "@/lib/domain/pricing";
import { formatIdr } from "@/lib/format";

import { CatalogBadges } from "./catalog-badges";
import { CatalogWaCta } from "./catalog-cta";
import { toPlainText } from "@/lib/domain/rich-text";

type PackageCardProps = {
  pkg: CatalogPackage;
  serviceMenuCard?: boolean;
  withCta?: boolean;
};

export async function PackageCard({
  pkg,
  serviceMenuCard = false,
  withCta = false,
}: PackageCardProps) {
  const pageCopy = await getPageCopy();
  return (
    <div className={`package-card w-dyn-item ${serviceMenuCard ? "service-menu-card" : ""}`}>
      <Link href={`/treatments/packages/${pkg.slug}`} className="package-card_image image-container">
        {pkg.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={pkg.imageUrl}
            alt={pkg.name}
            loading="lazy"
            className="image-cover"
          />
        ) : null}
      </Link>
      <div className="package-card_body">
        <div className="eyebrow-s text-style-allcaps">{copy(pageCopy, "global.package_label")}</div>
        <CatalogBadges
          isNew={pkg.isNew}
          isBestSeller={pkg.isBestSeller}
          newLabel={copy(pageCopy, "global.badge_new")}
          bestSellerLabel={copy(pageCopy, "global.badge_best_seller")}
        />
        <h3
          className={`header-s ${serviceMenuCard ? "font-title not-italic font-bold" : ""}`}
        >
          <Link href={`/treatments/packages/${pkg.slug}`}>{pkg.name}</Link>
        </h3>
        {pkg.description ? (
          <div className="body-m text-color-gray">
            {toPlainText(pkg.description)}
          </div>
        ) : null}

        {pkg.items.length > 0 ? (
          <div className="package-includes">
            {pkg.items.map((item, index) => (
              <span key={`${item.label}-${index}`} className="package-includes_item">
                {item.label}
              </span>
            ))}
          </div>
        ) : null}

        <div className="treatment-card_price-row">
          <span className="caption-s text-color-gray">
            {pkg.durationMin
              ? formatDuration(pkg.durationMin)
              : copy(pageCopy, "global.duration_label")}
          </span>
          <span>{formatCompactIdr(pkg.priceIdr)}</span>
        </div>

        {withCta ? (
          <CatalogWaCta
            context="package"
            custom={pkg.whatsappMessage}
            values={{
              package: pkg.name,
              price: formatIdr(pkg.priceIdr),
              duration: pkg.durationMin ? formatDuration(pkg.durationMin) : null,
            }}
            label={copy(pageCopy, "global.book_via_whatsapp")}
          />
        ) : null}
      </div>
    </div>
  );
}

export default PackageCard;
