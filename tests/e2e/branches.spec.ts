import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const branchKey = "estrella-china-branch-v1";
const pendingKey = "estrella-china-whatsapp-pending-v2";

test("the welcome dialog fits five viewports and handles keyboard selection", async ({ page }, info) => {
  const dimensions = info.project.name === "mobile" ? [[360, 800], [390, 844]] : [[768, 1024], [1366, 768], [1920, 1080]];
  await mkdir(".impeccable/review-multisede", { recursive: true });
  await page.goto("/");
  const dialog = page.getByRole("dialog", { name: "Elige tu sede." });
  await expect(dialog.getByRole("heading")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeVisible();
  for (const [width, height] of dimensions) {
    await page.setViewportSize({ width, height });
    const box = await dialog.boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(width);
    expect(box!.y + box!.height).toBeLessThanOrEqual(height);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `.impeccable/review-multisede/sede-${width}.png`, animations: "disabled" });
  }
  await page.keyboard.press("Tab");
  const chorrillos = dialog.getByRole("button", { name: /^Chorrillos/ });
  await expect(chorrillos).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(dialog).not.toBeVisible();
  const switcher = page.getByRole("button", { name: /Cambiar sede.*Chorrillos/ });
  await expect(switcher).toBeFocused();
  await switcher.click();
  await expect(chorrillos).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(switcher).toBeFocused();
  await page.reload();
  await expect(dialog).not.toBeVisible();
  await expect(switcher).toBeVisible();
});

test("Surco uses its contact and district and invalidates the other branch's pending order", async ({ page }) => {
  await page.context().route("https://wa.me/**", (route) => route.abort());
  await page.addInitScript(() => {
    window.open = (url) => {
      document.documentElement.dataset.testWhatsapp = String(url);
      return null;
    };
  });
  await page.goto("/");
  const dialog = page.getByRole("dialog", { name: "Elige tu sede." });
  await dialog.getByRole("button", { name: /^Chorrillos/ }).click();
  await page.locator('.dish-card[data-dish-id="menu-02"] .dish-name').click();
  const dish = page.locator(".dish-dialog");
  await dish.getByRole("radio", { name: /^Sopa wantán/ }).check();
  await dish.getByRole("radio", { name: /^Arroz blanco/ }).check();
  await dish.locator(".config-add").click();
  await page.locator(".cart-trigger").click();
  const order = page.locator(".order-panel");
  const closeOrder = order.getByRole("button", { name: "Cerrar pedido" });
  const continueOrder = order.getByRole("button", { name: "Continuar con mi pedido" });
  const send = order.getByRole("button", { name: "Confirmar pedido en WhatsApp" });
  await continueOrder.click();
  await order.getByRole("button", { name: "Recojo en local" }).click();
  await order.getByRole("textbox", { name: "Tu nombre" }).fill("Persona de prueba");
  const phone = order.getByRole("textbox", { name: "Celular" });
  await phone.fill("812345678");
  await send.click();
  await expect(order.getByText(/Ingresa un celular peruano/)).toBeVisible();
  await phone.evaluate((input: HTMLInputElement) => {
    const clipboardData = new DataTransfer();
    clipboardData.setData("text/plain", "987 654 321");
    input.dispatchEvent(new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }));
  });
  await expect(phone).toHaveValue("987654321");
  await send.click();
  await expect(page.locator("html")).toHaveAttribute("data-test-whatsapp", /wa\.me\/51927038094\?/);
  await closeOrder.click();
  await page.getByRole("button", { name: /Cambiar sede.*Chorrillos/ }).click();
  await dialog.getByRole("button", { name: /^Surco/ }).click();
  await expect(page.locator(".catalog-intro p")).toContainText(/Surco.*Delivery y recojo/);
  await expect(page.locator("footer").locator('a[href="https://wa.me/51927038094"]')).toHaveCount(1);
  await expect(page.locator("footer").getByText(/Defensores del Morro/)).toHaveCount(0);
  await expect.poll(() => page.evaluate((key) => sessionStorage.getItem(key), pendingKey)).toBeNull();
  await page.locator(".cart-trigger").click();
  await expect(order.locator(".cart-item")).toHaveCount(1);
  await continueOrder.click();
  await order.getByRole("button", { name: "Delivery" }).click();
  const district = order.getByRole("combobox", { name: "Distrito", exact: true });
  await expect(district.locator("option:not([disabled])")).toHaveText(["Santiago de Surco"]);
  await expect(district).toHaveValue("Santiago de Surco");
  await order.getByRole("textbox", { name: "Tu nombre" }).fill("Persona de prueba");
  await phone.fill("987654321");
  await order.getByRole("textbox", { name: "Dirección de entrega" }).fill("Calle ficticia 123");
  await send.click();
  const url = new URL((await order.getByRole("link", { name: "Abrir WhatsApp", exact: true }).getAttribute("href"))!);
  expect(url.origin + url.pathname).toBe("https://wa.me/51927038094");
  expect(url.searchParams.get("text")?.replaceAll("*", "")).toContain("SEDE: SURCO");
  expect(url.searchParams.get("text")).toContain("Distrito: Santiago de Surco");
});

test("legal routes work without a valid session selection and support old links", async ({ page }) => {
  await page.addInitScript((key) => sessionStorage.setItem(key, "constructor"), branchKey);
  await page.goto("/");
  const dialog = page.getByRole("dialog", { name: "Elige tu sede." });
  await dialog.getByRole("link", { name: "Libro de Reclamaciones" }).click();
  await expect(page).toHaveURL(/\/libro-de-reclamaciones$/);
  await expect(dialog).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Libro de Reclamaciones", level: 1 })).toBeVisible();
  await page.goto("/#privacidad");
  await expect(page).toHaveURL(/\/politica-de-privacidad$/);
  await expect(page.getByRole("heading", { name: "Política de privacidad", level: 1 })).toBeVisible();
});
