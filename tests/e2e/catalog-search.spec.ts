import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const selector = page.getByRole("dialog", { name: "Elige tu sede." });
  await selector.getByRole("button", { name: "Chorrillos Delivery y recojo" }).click();
  await expect(selector).not.toBeVisible();
});

test("search corrects spelling and carries the query into a different section", async ({ page }) => {
  const search = page.getByRole("searchbox");
  await search.fill("chaf");
  const suggestion = page.getByRole("button", { name: /Quisiste decir chaufa/ });
  await expect(suggestion).toBeVisible();
  await suggestion.click();
  await expect(search).toHaveValue("chaufa");
  await expect(search).toBeFocused();
  await expect(page.getByRole("button", { name: "Borrar búsqueda" })).toHaveCount(1);

  await search.fill("chifaukae");
  await expect(page.getByRole("button", { name: /Quisiste decir chijaukay/ })).toBeVisible();
  await expect(page.locator(".dish-card[data-dish-id='menu-02']")).toBeVisible();

  await search.fill("Taufú relleno");
  await expect(page.getByRole("heading", { name: "No encontramos ese plato." })).toBeVisible();
  await page.locator(".catalog-alternate-sections").getByRole("button", { name: "A la carta" }).click();
  await expect(search).toHaveValue("Taufú relleno");
  await expect(page.locator(".dish-card[data-dish-id='carta-taufu-relleno-vapor']")).toBeVisible();
  await page.getByRole("button", { name: "Borrar búsqueda" }).click();
  await expect(search).toHaveValue("");
  await expect(search).toBeFocused();
});

test("category controls work by keyboard, support real touch and track both edges", async ({ page, browserName }, testInfo) => {
  const sectionTabs = page.locator(".section-tabs");
  const carta = sectionTabs.getByRole("button", { name: "A la carta" });
  await carta.click();
  const track = page.getByRole("group", { name: "Categorías" });
  const left = page.getByRole("button", { name: "Desplazar categorías a la izquierda" });
  const right = page.getByRole("button", { name: "Desplazar categorías a la derecha" });
  await expect(left).toHaveAttribute("aria-disabled", "true");
  await expect(right).toHaveAttribute("aria-disabled", "false");

  await right.focus();
  const initialPosition = await track.evaluate((element) => element.scrollLeft);
  await right.press("Enter");
  await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeGreaterThan(initialPosition);
  await expect(left).toHaveAttribute("aria-disabled", "false");
  const rightPosition = await track.evaluate((element) => element.scrollLeft);
  await left.click();
  await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeLessThan(rightPosition);
  await track.evaluate((element) => { element.scrollLeft = element.scrollWidth; });
  await expect(right).toHaveAttribute("aria-disabled", "true");

  const lastCategory = track.getByRole("button", { name: "Vegetariana" });
  await lastCategory.click();
  await expect(lastCategory).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".product-count")).toHaveText("7 opciones");
  await expect.poll(() => lastCategory.evaluate((element) => {
    const button = element.getBoundingClientRect();
    const viewport = element.closest(".categories")!.getBoundingClientRect();
    return button.left >= viewport.left - 1 && button.right <= viewport.right + 1;
  })).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await sectionTabs.getByRole("button", { name: "Combos familiares" }).click();
  await expect(track).toHaveCount(0);

  if (testInfo.project.name === "mobile" && browserName === "chromium") {
    await carta.click();
    await expect(left).toHaveAttribute("aria-disabled", "true");
    await track.scrollIntoViewIfNeeded();
    const bounds = await track.boundingBox();
    if (!bounds) throw new Error("Category scroll viewport is not visible");
    const session = await page.context().newCDPSession(page);
    const center = Math.round(bounds.y + bounds.height / 2);
    const x = Math.round(bounds.x + bounds.width - 18);
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y: center }],
    });
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: x - 80, y: center }],
    });
    await session.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    await session.detach();
  }
});

test("reference notices remain available beside search results without covering the food", async ({ page }) => {
  const startCards = page.locator(".dish-grid");
  await expect(startCards.locator('img[loading="lazy"]').first()).toBeAttached();
  await page.getByRole("searchbox").fill("Pollo chijaukay");
  const card = page.locator(".dish-card[data-dish-id='menu-02']");
  const photo = card.locator(".dish-photo-button img");
  await expect(photo).toBeVisible();
  await expect.poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(card.getByText("Foto referencial", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Las imágenes de los platos son referenciales.")).toBeVisible();
  await card.getByRole("button", { name: "Ver Pollo chijaukay" }).click();
  const detail = page.getByRole("dialog", { name: "Pollo chijaukay" });
  await expect(detail.getByText("Imagen referencial del plato.")).toBeVisible();
  await expect(detail.getByText("Salado", { exact: true })).toBeVisible();
  await expect(detail.getByText("Sin picante", { exact: true })).toHaveCount(0);
});
