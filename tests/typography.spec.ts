import { expect, test, type Page } from "@playwright/test";

/**
 * Judul utama/hero memakai Playfair Display Italic; nama kartu Home dan
 * katalog memakai Playfair Display regular. Computed style dibaca setelah
 * document.fonts.ready supaya swap selesai (pola layout.spec.ts).
 */

async function typeOf(page: Page, selector: string) {
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  return page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const cs = getComputedStyle(el);
    return {
      family: cs.fontFamily,
      style: cs.fontStyle,
      weight: cs.fontWeight,
    };
  }, selector);
}

test("hero homepage: H1 Playfair Display italic", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const h1 = await typeOf(page, "main h1");
  expect(h1?.family).toContain("Playfair Display");
  expect(h1?.style).toBe("italic");
  const card = await typeOf(page, "h3.font-title.not-italic");
  expect(card?.family).toContain("Playfair Display");
  expect(card?.style).toBe("normal");
  expect(card?.weight).toBe("400");
});

test("/menu: judul kartu bold; harga tetap Playfair regular", async ({ page }) => {
  await page.goto("/menu", { waitUntil: "domcontentloaded" });
  const card = await typeOf(page, "h3.header-s");
  expect(card?.family).toContain("Playfair Display");
  expect(card?.style).toBe("normal");
  expect(card?.weight).toBe("700");
  const price = await typeOf(page, ".price-row_value");
  expect(price?.family).toContain("Playfair Display");
  expect(price?.style).toBe("normal");
  expect(price?.weight).toBe("400");
});

test("/treatments: H1 italic, nama treatment Playfair regular", async ({ page }) => {
  test.slow();
  await page.goto("/treatments", { waitUntil: "domcontentloaded" });
  const h1 = await typeOf(page, "h1");
  expect(h1?.family).toContain("Playfair Display");
  expect(h1?.style).toBe("italic");
  const card = await typeOf(page, "h3.header-s");
  expect(card?.family).toContain("Playfair Display");
  expect(card?.style).toBe("normal");
  expect(card?.weight).toBe("400");
});

test("/menu service detail: title bold, details and price regular Playfair", async ({ page }) => {
  await page.goto("/menu/sukma-laya", { waitUntil: "domcontentloaded" });
  const title = await typeOf(page, "h1.header-xxl");
  expect(title?.family).toContain("Playfair Display");
  expect(title?.style).toBe("normal");
  expect(title?.weight).toBe("600");
  const details = await typeOf(page, ".body-l");
  expect(details?.weight).toBe("400");
  const price = await typeOf(page, ".price-row_value");
  expect(price?.family).toContain("Playfair Display");
  expect(price?.style).toBe("normal");
  expect(price?.weight).toBe("400");
});

test("Our Story journal cards use Playfair Display regular", async ({ page }) => {
  await page.goto("/our-story/journal", { waitUntil: "domcontentloaded" });
  const card = await typeOf(page, "h2.font-title.not-italic");
  expect(card?.family).toContain("Playfair Display");
  expect(card?.style).toBe("normal");
  expect(card?.weight).toBe("400");
});