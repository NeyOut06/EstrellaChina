import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const evidence = path.resolve(process.env.QA_ARTIFACT_DIR || ".impeccable/review-v2");

test("catalog, persistent cart, delivery and pickup generate the correct WhatsApp order", async ({
  page,
}, info) => {
  await mkdir(evidence, { recursive: true });
  const consoleErrors: string[] = [];
  page.on("pageerror", (error) => consoleErrors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Dos culturas.",
  );
  await page.screenshot({
    path: path.join(evidence, `hero-${info.project.name}.png`),
  });
  await page.getByRole("searchbox").fill("plato-inexistente-xyz");
  await expect(
    page.getByRole("heading", { name: "No encontramos ese antojo" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Ver toda la carta", exact: true })
    .click();
  await page.getByRole("button", { name: "Entradas", exact: true }).click();
  await expect(page.locator(".dish-card")).toHaveCount(1);
  await page
    .getByRole("button", {
      name: "Agregar Wantán frito al pedido",
      exact: true,
    })
    .click();
  await page.locator(".cart-trigger").click();
  await page
    .getByRole("button", {
      name: "Aumentar cantidad de Wantán frito",
      exact: true,
    })
    .click();
  await expect(page.locator(".grand-total")).toContainText("28.00");
  await page
    .getByRole("button", { name: "Cerrar pedido", exact: true })
    .click();
  await expect(page.locator(".order-panel")).not.toBeVisible();
  await page.reload();
  await page.locator(".cart-trigger").click();
  await expect(page.locator(".quantity-value")).toHaveText("2");
  await page
    .getByRole("button", { name: "Continuar con mi pedido", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirmar pedido en WhatsApp", exact: true })
    .click();
  await expect(
    page.getByText("Escribe la dirección completa: calle y número.", {
      exact: true,
    }),
  ).toBeVisible();
  await page
    .getByRole("textbox", { name: "Tu nombre", exact: true })
    .fill("Cliente de prueba");
  await page
    .getByRole("textbox", { name: "Celular", exact: true })
    .fill("900000000");
  await page
    .getByRole("textbox", { name: "Dirección de entrega", exact: true })
    .fill("Calle de prueba 123");
  await page
    .getByRole("textbox", { name: "Distrito", exact: true })
    .fill("Chorrillos");
  await page.screenshot({
    path: path.join(evidence, `checkout-delivery-${info.project.name}.png`),
  });
  await page
    .getByRole("button", { name: "Recojo en local", exact: true })
    .click();
  await expect(
    page.locator('input[name="address"],input[name="district"]'),
  ).toHaveCount(0);
  await page.screenshot({
    path: path.join(evidence, `checkout-pickup-${info.project.name}.png`),
  });
  // Exercise message preparation without contacting WhatsApp or sending a message.
  await page
    .context()
    .route("https://wa.me/**", (route) =>
      route.fulfill({
        status: 200,
        contentType: "text/html",
        body: "<p>Destino de prueba</p>",
      }),
    );
  await page
    .getByRole("button", { name: "Confirmar pedido en WhatsApp", exact: true })
    .click();
  const href = await page
    .getByRole("link", { name: "Abrir WhatsApp" })
    .getAttribute("href");
  const target = new URL(href!);
  expect(target.hostname).toBe("wa.me");
  expect(target.pathname).toBe("/51927038094");
  const message = target.searchParams.get("text")!;
  expect(message).toContain("2 x Wantán frito");
  expect(message).toContain("S/ 28.00");
  expect(message).toContain("RECOJO EN LOCAL");
  expect(message).not.toContain("Calle de prueba 123");
  await page
    .getByRole("button", { name: "Volver a mi pedido", exact: true })
    .click();
  await page
    .getByRole("button", {
      name: "Disminuir cantidad de Wantán frito",
      exact: true,
    })
    .click();
  await expect(page.locator(".grand-total")).toContainText("14.00");
  await page
    .getByRole("button", {
      name: "Eliminar Wantán frito del pedido",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("heading", { name: "El antojo empieza aquí." }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Explorar la carta", exact: true })
    .click();
  await expect(page.locator(".order-panel")).not.toBeVisible();
  await page
    .getByRole("button", { name: "Toda la carta", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Solo sin picante", exact: true })
    .click();
  await expect(page.locator(".dish-card")).toHaveCount(12);
  await page
    .getByRole("button", { name: "Solo sin picante", exact: true })
    .click();
  await expect(page.locator(".dish-card")).toHaveCount(13);
  for (const image of await page.locator('img[loading="lazy"]').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty("complete", true);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({
    path: path.join(evidence, `${info.project.name}.png`),
    fullPage: true,
  });
  await page.locator("#carta").scrollIntoViewIfNeeded();
  await page.screenshot({
    path: path.join(evidence, `menu-${info.project.name}.png`),
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(consoleErrors).toEqual([]);
});

test("real external geometry loads, rotates, zooms and resets", async ({
  page,
}, info) => {
  test.skip(
    info.project.name !== "desktop",
    "External geometry checked once; touch controls use the same viewer.",
  );
  await page.goto("/");
  expect(await page.locator("iframe").count()).toBe(0);
  await page
    .getByRole("button", { name: "Ver un plato en 360°", exact: true })
    .click();
  expect(await page.locator("iframe").count()).toBe(0);
  await page
    .getByRole("button", { name: "Abrir vista 360°", exact: true })
    .click();
  await expect(
    page.getByText("Modelo 3D · arrastra para girar", { exact: true }),
  ).toBeVisible({ timeout: 60000 });
  const model = page.frameLocator(
    'iframe[title="Vista 360° real de Arroz al wok"]',
  );
  const canvas = model.locator("canvas:visible").first();
  await expect(canvas).toBeVisible();
  await page.screenshot({ path: path.join(evidence, "model-before.png") });
  const first = await canvas.screenshot();
  const rect = await canvas.boundingBox();
  if (!rect) throw new Error("Missing model canvas");
  await page.mouse.move(rect.x + rect.width * 0.4, rect.y + rect.height * 0.45);
  await page.mouse.down();
  await page.mouse.move(
    rect.x + rect.width * 0.75,
    rect.y + rect.height * 0.5,
    { steps: 20 },
  );
  await page.mouse.up();
  await page
    .getByRole("button", { name: "Girar a la derecha", exact: true })
    .click();
  await expect(async () =>
    expect(Buffer.compare(await canvas.screenshot(), first)).not.toBe(0),
  ).toPass({ timeout: 5000 });
  await page.screenshot({ path: path.join(evidence, "model-rotated.png") });
  await page
    .getByRole("button", { name: "Ampliar visualización", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Restablecer vista", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Cerrar detalle del plato", exact: true })
    .click();
  await expect(page.locator(".dish-dialog")).not.toBeVisible();
});
