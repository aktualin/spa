import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  articleJsonLd,
  breadcrumbJsonLd,
  eventJsonLd,
  organizationId,
  packageProductJsonLd,
  postalAddress,
  serializeJsonLd,
  spaBusinessJsonLd,
  treatmentServiceJsonLd,
  websiteJsonLd,
} from "../../src/lib/domain/structured-data.ts";

/** JSON-LD schema.org dari konten (structured data untuk Google). */

const SITE = "https://kamaspa.id";

describe("postalAddress", () => {
  it("memisahkan jalan, kota, dan kode pos", () => {
    assert.deepEqual(
      postalAddress("Jl. Kebon Jeruk Raya No. 27, Jakarta Selatan 12130"),
      {
        "@type": "PostalAddress",
        streetAddress: "Jl. Kebon Jeruk Raya No. 27",
        addressLocality: "Jakarta Selatan",
        postalCode: "12130",
        addressCountry: "ID",
      },
    );
  });
  it("tanpa koma → semuanya jalan", () => {
    assert.deepEqual(postalAddress("Jakarta"), {
      "@type": "PostalAddress",
      streetAddress: "Jakarta",
      addressCountry: "ID",
    });
  });
});

describe("spaBusinessJsonLd", () => {
  const base = {
    siteUrl: SITE,
    name: "KAMA Spa",
    logoUrl: "https://cdn.test/logo.png",
    imageUrl: null,
    email: "marketing@kamaspa.id",
    telephone: "+62 811-8807-2287",
    sameAs: ["https://instagram.com/kama__spa"],
    branches: [
      {
        slug: "kebayoran",
        name: "KAMA Spa Kebayoran",
        address: "Jl. A No. 1, Jakarta Selatan 12130",
        phone: "+62 813-1605-2040",
        latitude: -6.24,
        longitude: 106.8,
      },
    ],
  };

  it("Organization pusat + satu DaySpa per cabang", () => {
    const nodes = spaBusinessJsonLd(base);
    assert.equal(nodes.length, 2);
    assert.equal(nodes[0]["@type"], "Organization");
    assert.equal(nodes[0]["@id"], organizationId(SITE));
    assert.equal(nodes[1]["@type"], "DaySpa");
    assert.equal(nodes[1]["@id"], `${SITE}/#branch-kebayoran`);
    assert.deepEqual(nodes[1].parentOrganization, { "@id": organizationId(SITE) });
    assert.deepEqual(nodes[1].geo, {
      "@type": "GeoCoordinates",
      latitude: -6.24,
      longitude: 106.8,
    });
  });

  it("field kosong tidak ditulis", () => {
    const [org, branch] = spaBusinessJsonLd({
      ...base,
      logoUrl: null,
      email: "",
      sameAs: [],
      branches: [{ ...base.branches[0], latitude: null, longitude: null }],
    });
    assert.equal("logo" in org, false);
    assert.equal("email" in org, false);
    assert.equal("sameAs" in org, false);
    assert.equal("geo" in branch, false);
  });
});

describe("websiteJsonLd", () => {
  it("WebSite menunjuk publisher Organization", () => {
    const node = websiteJsonLd({ siteUrl: SITE, name: "KAMA Spa" });
    assert.equal(node["@type"], "WebSite");
    assert.equal(node["@id"], `${SITE}/#website`);
    assert.deepEqual(node.publisher, { "@id": organizationId(SITE) });
    assert.equal("description" in node, false);
  });
});

describe("breadcrumbJsonLd", () => {
  it("memberi posisi berurutan dan URL absolut", () => {
    const node = breadcrumbJsonLd(SITE, [
      { name: "Home", path: "/" },
      { name: "Journal", path: "/our-story/journal" },
      { name: "Artikel", path: "/our-story/journal/a" },
    ]);
    const items = node.itemListElement as Record<string, unknown>[];
    assert.deepEqual(items.map((item) => item.position), [1, 2, 3]);
    assert.equal(items[0].item, SITE);
    assert.equal(items[1].item, `${SITE}/our-story/journal`);
    assert.equal(items[2].name, "Artikel");
  });
});

describe("treatmentServiceJsonLd", () => {
  it("Service dengan offer harga valid dan durasi", () => {
    const node = treatmentServiceJsonLd({
      siteUrl: SITE,
      path: "/treatments/body-massage/sukma-laya",
      name: "Sukma Laya",
      description: "Pijat relaksasi",
      categoryName: "Body Massage",
      offers: [{ priceIdr: 450000, durationMin: 60 }, { priceIdr: 0 }],
    });
    assert.equal(node["@type"], "Service");
    assert.equal(node["@id"], `${SITE}/treatments/body-massage/sukma-laya#service`);
    assert.equal(node.serviceType, "Body Massage");
    assert.deepEqual(node.provider, { "@id": organizationId(SITE) });
    const offers = node.offers as Record<string, unknown>[];
    assert.equal(offers.length, 1);
    assert.equal(offers[0].price, 450000);
    assert.equal(offers[0].priceCurrency, "IDR");
    assert.deepEqual(offers[0].eligibleDuration, {
      "@type": "QuantitativeValue",
      unitCode: "MIN",
      value: 60,
    });
  });

  it("tanpa offer valid → offers tidak ditulis", () => {
    const node = treatmentServiceJsonLd({
      siteUrl: SITE,
      path: "/x",
      name: "X",
      offers: [{ priceIdr: 0 }],
    });
    assert.equal("offers" in node, false);
    assert.equal("image" in node, false);
  });
});

describe("packageProductJsonLd", () => {
  it("Product dengan satu Offer", () => {
    const node = packageProductJsonLd({
      siteUrl: SITE,
      path: "/treatments/packages/day-escape",
      name: "Day Escape",
      priceIdr: 1500000,
      brandName: "KAMA Spa",
    });
    assert.equal(node["@type"], "Product");
    const offer = node.offers as Record<string, unknown>;
    assert.equal(offer.price, 1500000);
    assert.equal(offer.priceCurrency, "IDR");
  });

  it("harga 0 → tanpa Offer", () => {
    const node = packageProductJsonLd({
      siteUrl: SITE,
      path: "/p",
      name: "P",
      priceIdr: 0,
      brandName: "KAMA Spa",
    });
    assert.equal("offers" in node, false);
  });
});

describe("articleJsonLd", () => {
  it("BlogPosting lengkap dengan publisher", () => {
    const node = articleJsonLd({
      siteUrl: SITE,
      path: "/our-story/journal/a",
      headline: "Ritual Pagi",
      description: "Deskripsi",
      imageUrl: "https://cdn.test/cover.jpg",
      datePublished: "2026-01-02T03:04:05.000Z",
      section: "Wellness",
      tags: ["spa", "ritual"],
      publisherName: "KAMA Spa",
    });
    assert.equal(node["@type"], "BlogPosting");
    assert.deepEqual(node.image, ["https://cdn.test/cover.jpg"]);
    assert.equal(node.keywords, "spa, ritual");
    assert.equal(
      (node.publisher as Record<string, unknown>)["@id"],
      organizationId(SITE),
    );
    assert.equal("dateModified" in node, false);
  });
});

describe("eventJsonLd", () => {
  it("Event dengan lokasi dan tanggal", () => {
    const node = eventJsonLd({
      siteUrl: SITE,
      path: "/events/x",
      name: "Sound Bath",
      startDate: "2026-02-01T10:00:00.000Z",
      locationName: "KAMA Spa",
      organizerName: "KAMA Spa",
    });
    assert.equal(node["@type"], "Event");
    assert.deepEqual(node.location, { "@type": "Place", name: "KAMA Spa" });
    assert.equal(node.eventStatus, "https://schema.org/EventScheduled");
    assert.equal("endDate" in node, false);
  });
});

describe("serializeJsonLd", () => {
  it("meng-escape < agar tag script tidak bisa ditutup", () => {
    const json = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    assert.ok(!json.includes("</script"));
    assert.ok(json.includes("\\u003c"));
    assert.deepEqual(JSON.parse(json), { name: "</script><script>alert(1)</script>" });
  });
  it("array node tetap JSON valid", () => {
    const json = serializeJsonLd([{ "@type": "Organization" }, { "@type": "WebSite" }]);
    assert.equal((JSON.parse(json) as unknown[]).length, 2);
  });
});
