import { test, expect } from "@playwright/test";

test("every product has a decodable image in each catalog section", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Chorrillos Delivery y recojo", exact: true }).click();
  await expect(page.locator(".branch-dialog")).not.toBeVisible();

  const sections = [
    { name: "Menú personal", count: 52 },
    { name: "A la carta", count: 167 },
    { name: "Combos familiares", count: 10 },
  ];
  const sources = new Set<string>();
  for (const section of sections) {
    await page.locator(".section-tabs").getByRole("button", { name: section.name, exact: true }).click();
    const more = page.getByRole("button", { name: /Ver más platos/ });
    while (await more.count()) await more.click();
    const cards = page.locator(".dish-card");
    await expect(cards).toHaveCount(section.count);
    const images = cards.locator(".dish-photo-button img");
    await expect(images).toHaveCount(section.count);

    const results = await images.evaluateAll(async (elements) => Promise.all(elements.map(async (element) => {
      const image = element as HTMLImageElement;
      // Exercise every file even though offscreen images are normally loaded lazily.
      image.loading = "eager";
      try {
        await image.decode();
        return { src: image.getAttribute("src")!, valid: image.naturalWidth > 0 && image.naturalHeight > 0 };
      } catch {
        return { src: image.getAttribute("src")!, valid: false };
      }
    })));
    for (const result of results) {
      expect(result.valid, result.src).toBe(true);
      expect(sources.has(result.src), `Repeated photo ${result.src}`).toBe(false);
      sources.add(result.src);
    }
    await expect(page.getByText("Las imágenes de los platos son referenciales.", { exact: true })).toBeVisible();
  }
  expect(sources.size).toBe(229);
});
