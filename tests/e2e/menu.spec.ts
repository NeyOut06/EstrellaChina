import { test, expect, type Locator, type Page } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const cartStorageKey = "estrella-china-cart-v1";
const pendingOrderKey = "estrella-china-whatsapp-pending-v2";

const evidence = path.resolve(
  process.env.QA_ARTIFACT_DIR || ".impeccable/review-catalog",
);

async function openCatalog(page: Page) {
  const errors: string[] = [];
  const modelRequests: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    window.open = (url) => {
      document.documentElement.dataset.whatsappOpens = String(
        Number(document.documentElement.dataset.whatsappOpens ?? 0) + 1,
      );
      document.documentElement.dataset.whatsappUrl = String(url);
      return null;
    };
  });
  await page
    .context()
    .route(/https:\/\/(?:wa\.me|api\.whatsapp\.com)\//, (route) =>
      route.abort(),
    );
  await page.route(/(?:sketchfab|model-viewer)/, (route) => {
    modelRequests.push(route.request().url());
    return route.abort();
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Chorrillos Delivery y recojo", exact: true }).click();
  await expect(page.locator(".branch-dialog")).not.toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Elige tu antojo.",
  );
  return async () => {
    expect(errors).toEqual([]);
    expect(modelRequests).toEqual([]);
    await expect(page.locator("iframe")).toHaveCount(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  };
}

async function capture(page: Page, name: string) {
  await mkdir(evidence, { recursive: true });
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.screenshot({
    path: path.join(evidence, `${name}.png`),
    animations: "disabled",
  });
}

async function openDish(page: Page, id: string): Promise<Locator> {
  await page.locator(`.dish-card[data-dish-id="${id}"] .dish-name`).click();
  const dialog = page.locator(".dish-dialog");
  await expect(dialog).toBeVisible();
  return dialog;
}

async function closeDish(page: Page) {
  await page
    .getByRole("button", { name: "Cerrar detalle del plato", exact: true })
    .click();
  await expect(page.locator(".dish-dialog")).not.toBeVisible();
}

async function addConfigured(page: Page, dialog: Locator) {
  await dialog.locator(".config-add").click();
  await expect(page.locator(".dish-dialog")).not.toBeVisible();
}

async function switchSection(page: Page, name: string, count: number) {
  await page
    .locator(".section-tabs")
    .getByRole("button", { name, exact: true })
    .click();
  await expect(page.locator(".product-count")).toHaveText(`${count} opciones`);
}

async function preparedMessage(page: Page): Promise<string> {
  await page
    .getByRole("button", { name: "Confirmar pedido en WhatsApp", exact: true })
    .click();
  const href = await page
    .getByRole("link", { name: "Abrir WhatsApp", exact: true })
    .getAttribute("href");
  const target = new URL(href!);
  expect(await page.locator("html").getAttribute("data-whatsapp-url")).toBe(
    href,
  );
  expect(target.origin).toBe("https://wa.me");
  expect(target.pathname).toBe("/51927038094");
  return target.searchParams.get("text")!;
}

test("catalog sections, search, ordering, pagination and two mobile columns", async ({
  page,
}, info) => {
  const verify = await openCatalog(page);
  await expect(page.locator(".product-count")).toHaveText("52 opciones");
  await expect(page.locator(".dish-card")).toHaveCount(24);
  await expect(page.getByText("Sin picante", { exact: true })).toHaveCount(0);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await capture(page, `catalog-${info.project.name}`);
  if (info.project.name === "mobile") {
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      const boxes = await page.locator(".dish-card").evaluateAll((cards) =>
        cards.slice(0, 3).map((card) => {
          const box = card.getBoundingClientRect();
          return { x: box.x, y: box.y, right: box.right, width: box.width };
        }),
      );
      expect(boxes).toHaveLength(3);
      expect(Math.abs(boxes[0].y - boxes[1].y)).toBeLessThan(2);
      expect(boxes[1].x).toBeGreaterThan(boxes[0].x + boxes[0].width);
      expect(boxes[1].right).toBeLessThanOrEqual(width);
      expect(boxes[2].y).toBeGreaterThan(boxes[0].y);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
    await page.setViewportSize({ width: 390, height: 844 });
  }
  await page.getByRole("button", { name: /Ver más platos/ }).click();
  await expect(page.locator(".dish-card")).toHaveCount(48);
  await page.getByRole("button", { name: /Ver más platos/ }).click();
  await expect(page.locator(".dish-card")).toHaveCount(52);
  await expect(
    page.getByRole("button", { name: /Ver más platos/ }),
  ).toHaveCount(0);
  await page.getByRole("searchbox").fill("plato-inexistente-xyz");
  await expect(
    page.getByRole("heading", {
      name: "No encontramos ese plato.",
      exact: true,
    }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Ver todas las opciones", exact: true })
    .click();
  await expect(page.locator(".dish-card")).toHaveCount(24);
  await page
    .locator(".categories")
    .getByRole("button", { name: "Chaufas", exact: true })
    .click();
  await expect(page.locator(".dish-card")).toHaveCount(7);
  expect(
    (await page.locator(".dish-name h3").allTextContents()).every((name) =>
      /chaufa/i.test(name),
    ),
  ).toBe(true);
  await page.getByRole("searchbox").fill("langostinos");
  await expect(page.locator(".product-count")).toHaveText("1 opción");
  await expect(
    page.locator('.dish-card[data-dish-id="menu-25"]'),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Borrar búsqueda", exact: true })
    .click();
  await page
    .locator(".categories")
    .getByRole("button", { name: "Todos", exact: true })
    .click();
  await page
    .getByRole("combobox", { name: "Ordenar productos", exact: true })
    .selectOption("price-up");
  await expect(page.locator(".dish-card").first()).toHaveAttribute(
    "data-dish-id",
    "menu-50",
  );
  await page
    .getByRole("combobox", { name: "Ordenar productos", exact: true })
    .selectOption("price-down");
  await expect(page.locator(".dish-card").first()).toHaveAttribute(
    "data-dish-id",
    "menu-01",
  );
  await page
    .getByRole("combobox", { name: "Ordenar productos", exact: true })
    .selectOption("name");
  const names = await page.locator(".dish-name h3").allTextContents();
  expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "es")));
  await page
    .getByRole("combobox", { name: "Ordenar productos", exact: true })
    .selectOption("menu");
  await switchSection(page, "A la carta", 167);
  await expect(page.locator(".dish-card")).toHaveCount(24);
  await switchSection(page, "Combos familiares", 10);
  await expect(page.locator(".dish-card")).toHaveCount(10);
  await verify();
});

test("personal-menu choices stay distinct through persistence, delivery and pickup", async ({
  page,
}, info) => {
  const verify = await openCatalog(page);
  let dialog = await openDish(page, "menu-02");
  await expect(dialog.locator("fieldset.choice-group")).toHaveCount(2);
  await expect(dialog.locator(".config-add")).toBeDisabled();
  await dialog.getByRole("radio", { name: /^Sopa wantán/ }).check();
  await expect(dialog.locator(".config-add")).toBeDisabled();
  await dialog.getByRole("radio", { name: /^Arroz blanco/ }).check();
  await expect(dialog.locator(".config-add")).toBeEnabled();
  await expect(dialog.locator(".config-add")).toContainText("21.00");
  await capture(page, `choices-menu-${info.project.name}`);
  await addConfigured(page, dialog);
  dialog = await openDish(page, "menu-02");
  await expect(dialog.getByRole("radio", { checked: true })).toHaveCount(0);
  await dialog.getByRole("radio", { name: /^Wantán frito/ }).check();
  await dialog.getByRole("radio", { name: /^Porción de chaufa/ }).check();
  await expect(dialog.locator(".config-add")).toContainText("21.00");
  await addConfigured(page, dialog);
  await page.getByRole("searchbox").fill("52");
  dialog = await openDish(page, "menu-52");
  await expect(dialog.locator("fieldset.choice-group")).toHaveCount(1);
  await expect(
    dialog.getByRole("group", { name: /acompañamiento/i }),
  ).toHaveCount(0);
  await expect(dialog.locator(".config-add")).toBeDisabled();
  await dialog.getByRole("radio", { name: /^Sopa wantán/ }).check();
  await expect(dialog.locator(".config-add")).toBeEnabled();
  await expect(dialog.locator(".config-add")).toContainText("19.00");
  await closeDish(page);
  await page
    .getByRole("button", { name: "Borrar búsqueda", exact: true })
    .click();
  await page.locator(".cart-trigger").click();
  let panel = page.locator(".order-panel");
  await expect(panel.locator(".cart-item")).toHaveCount(2);
  let soup = panel.locator(".cart-item").filter({ hasText: "Sopa wantán" });
  let wonton = panel.locator(".cart-item").filter({ hasText: "Wantán frito" });
  await expect(soup).toContainText("Arroz blanco");
  await expect(wonton).toContainText("Porción de chaufa");
  await soup.getByRole("button", { name: /^Aumentar cantidad de/ }).click();
  await expect(soup.locator(".quantity-value")).toHaveText("2");
  await expect(wonton.locator(".quantity-value")).toHaveText("1");
  await expect(panel.locator(".grand-total")).toContainText("67.00");
  await capture(page, `cart-variants-${info.project.name}`);
  await panel
    .getByRole("button", { name: "Cerrar pedido", exact: true })
    .click();
  await expect(panel).not.toBeVisible();
  await page.reload();
  await page.locator(".cart-trigger").click();
  panel = page.locator(".order-panel");
  soup = panel.locator(".cart-item").filter({ hasText: "Sopa wantán" });
  wonton = panel.locator(".cart-item").filter({ hasText: "Wantán frito" });
  await expect(panel.locator(".cart-item")).toHaveCount(2);
  await expect(soup.locator(".quantity-value")).toHaveText("2");
  await expect(wonton.locator(".quantity-value")).toHaveText("1");
  await panel
    .getByRole("button", { name: "Continuar con mi pedido", exact: true })
    .click();
  await panel
    .getByRole("button", { name: "Confirmar pedido en WhatsApp", exact: true })
    .click();
  await expect(
    panel.getByText("Escribe la dirección completa: calle y número.", {
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    panel.getByText("Selecciona uno de los distritos de entrega.", {
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.locator("html")).not.toHaveAttribute("data-whatsapp-opens");
  await panel
    .getByRole("textbox", { name: "Tu nombre", exact: true })
    .fill("Cliente de prueba");
  await panel
    .getByRole("textbox", { name: "Celular", exact: true })
    .fill("900000000");
  await panel
    .getByRole("textbox", { name: "Dirección de entrega", exact: true })
    .fill("Calle de prueba 123");
  await panel
    .getByRole("combobox", { name: "Distrito", exact: true })
    .selectOption("Chorrillos");
  await capture(page, `checkout-delivery-${info.project.name}`);
  const delivery = await preparedMessage(page);
  for (const text of [
    "*MODALIDAD:* DELIVERY",
    "Dirección: Calle de prueba 123",
    "Cantidad: 2\nEntrada: Sopa wantán\nAcompañamiento: Arroz blanco\nPrecio: S/ 42.00",
    "Cantidad: 1\nEntrada: Wantán frito\nAcompañamiento: Porción de chaufa\nPrecio: S/ 21.00",
    "Subtotal: S/ 63.00",
    "Delivery: S/ 4.00",
    "*TOTAL: S/ 67.00*",
  ])
    expect(delivery).toContain(text);
  await panel.getByRole("button", { name: "Aún no lo envié" }).click();
  await panel
    .getByRole("button", { name: "Recojo en local", exact: true })
    .click();
  await expect(
    panel.locator('[name="address"], [name="district"], [name="reference"]'),
  ).toHaveCount(0);
  await capture(page, `checkout-pickup-${info.project.name}`);
  const pickup = await preparedMessage(page);
  for (const text of [
    "*MODALIDAD: RECOJO EN LOCAL*",
    "Sopa wantán",
    "Wantán frito",
    "*TOTAL: S/ 63.00*",
  ])
    expect(pickup).toContain(text);
  expect(pickup).not.toContain("Calle de prueba 123");
  expect(pickup).not.toContain("Delivery:");
  await panel.getByRole("button", { name: "Aún no lo envié" }).click();
  await panel
    .getByRole("button", { name: "Volver a mi pedido", exact: true })
    .click();
  await soup.getByRole("button", { name: /^Disminuir cantidad de/ }).click();
  await expect(soup.locator(".quantity-value")).toHaveText("1");
  await expect(wonton.locator(".quantity-value")).toHaveText("1");
  await soup.getByRole("button", { name: /^Eliminar/ }).click();
  await expect(panel.locator(".cart-item")).toHaveCount(1);
  await expect(wonton.locator(".quantity-value")).toHaveText("1");
  await expect(panel.locator(".grand-total")).toContainText("21.00");
  await panel
    .getByRole("button", { name: "Cerrar pedido", exact: true })
    .click();
  await expect(panel).not.toBeVisible();
  await verify();
});

test("carta portions, noodle extras and family alternatives preserve prices and conditions", async ({
  page,
}, info) => {
  const verify = await openCatalog(page);
  await switchSection(page, "A la carta", 167);
  await page.getByRole("searchbox").fill("Arroz chaufa con pollo");
  let dialog = await openDish(page, "carta-chaufa-pollo");
  await expect(dialog.locator("fieldset.choice-group")).toHaveCount(1);
  await expect(dialog.getByRole("group", { name: /entrada/i })).toHaveCount(0);
  await expect(
    dialog.getByRole("radio", { name: "Personal", exact: true }),
  ).toBeChecked();
  await expect(dialog.locator(".config-add")).toContainText("13.50");
  await dialog.getByRole("radio", { name: /^Familiar/ }).check();
  await expect(dialog.locator(".config-add")).toContainText("39.00");
  await addConfigured(page, dialog);
  await page.getByRole("searchbox").fill("Tallarín saltado con pollo");
  dialog = await openDish(page, "carta-tallarin-pollo");
  await expect(dialog.getByRole("group", { name: /entrada/i })).toHaveCount(0);
  await expect(dialog.locator(".config-add")).toBeEnabled();
  await expect(dialog.locator(".config-add")).toContainText("30.00");
  await dialog.getByRole("radio", { name: /^Tallarín crocante/ }).check();
  await dialog.getByRole("radio", { name: /^Agregar champiñón/ }).check();
  await dialog
    .getByRole("radio", { name: /^Agregar huevo de codorniz/ })
    .check();
  await dialog.getByRole("radio", { name: /^Agregar Wand Yi/ }).check();
  await expect(dialog.locator(".config-add")).toContainText("49.00");
  await dialog
    .getByRole("group", { name: /^Porción de champiñón/ })
    .getByRole("radio", { name: "Sin extra", exact: true })
    .check();
  await expect(dialog.locator(".config-add")).toContainText("44.00");
  await dialog.getByRole("radio", { name: /^Agregar champiñón/ }).check();
  await capture(page, `carta-tallarin-${info.project.name}`);
  await addConfigured(page, dialog);
  await switchSection(page, "Combos familiares", 10);
  dialog = await openDish(page, "familia-10-b");
  await expect(dialog.locator(".config-included li")).toHaveCount(6);
  await expect(dialog.locator(".config-pricing")).toContainText(
    "Tarjeta Dcto. Estrella China",
  );
  await expect(dialog.locator("fieldset.choice-group")).toHaveCount(1);
  await expect(dialog.getByRole("radio")).toHaveCount(3);
  await expect(dialog.locator(".config-add")).toBeDisabled();
  await dialog.getByRole("radio", { name: /^Wantán frito/ }).check();
  await expect(dialog.getByRole("radio", { checked: true })).toHaveCount(1);
  await dialog
    .getByRole("radio", { name: /^Tallarín con chancho familiar/ })
    .check();
  await expect(dialog.getByRole("radio", { checked: true })).toHaveCount(1);
  await expect(
    dialog.getByRole("radio", { name: /^Wantán frito/ }),
  ).not.toBeChecked();
  await expect(dialog.locator(".config-add")).toBeEnabled();
  await expect(dialog.locator(".config-add")).toContainText("320.00");
  await capture(page, `combo-10b-${info.project.name}`);
  await expect(page.locator("iframe")).toHaveCount(0);
  await addConfigured(page, dialog);
  await page.locator(".cart-trigger").click();
  const panel = page.locator(".order-panel");
  await expect(panel.locator(".cart-item")).toHaveCount(3);
  await expect(panel.locator(".grand-total")).toContainText("412.00");
  const familyLine = panel
    .locator(".cart-item")
    .filter({ hasText: "Menú familiar 10B" });
  await expect(familyLine.locator(".cart-item-choices")).toContainText(
    "Tallarín con chancho familiar",
  );
  await expect(familyLine.locator(".cart-item-choices")).not.toContainText(
    "Sopa wantán",
  );
  await expect(familyLine.locator(".cart-item-choices")).not.toContainText(
    "Wantán frito",
  );
  await expect(familyLine.locator(".cart-item-pricing-note")).toContainText(
    "Tarjeta Dcto.",
  );
  await panel
    .getByRole("button", { name: "Continuar con mi pedido", exact: true })
    .click();
  await panel
    .getByRole("button", { name: "Recojo en local", exact: true })
    .click();
  await panel
    .getByRole("textbox", { name: "Tu nombre", exact: true })
    .fill("Cliente de prueba");
  await panel
    .getByRole("textbox", { name: "Celular", exact: true })
    .fill("900000000");
  const message = await preparedMessage(page);
  for (const text of [
    "Porción: Familiar",
    "Tallarín crocante",
    "Agregar champiñón",
    "Agregar huevo de codorniz",
    "Agregar Wand Yi",
    "Entrada: Tallarín con chancho familiar",
    "Precio con Tarjeta Dcto. Estrella China.",
    "*TOTAL: S/ 408.00*",
  ])
    expect(message).toContain(text);
  await panel
    .getByRole("button", { name: "Cerrar pedido", exact: true })
    .click();
  await expect(panel).not.toBeVisible();
  await verify();
});

test("delivery has four fixed districts and rejects a tampered district", async ({
  page,
}) => {
  const verify = await openCatalog(page);
  const dialog = await openDish(page, "menu-02");
  await dialog.getByRole("radio", { name: /^Sopa wantán/ }).check();
  await dialog.getByRole("radio", { name: /^Porción de chaufa/ }).check();
  await addConfigured(page, dialog);
  await page.locator(".cart-trigger").click();
  const panel = page.locator(".order-panel");
  await expect(panel.locator(".grand-total")).toContainText("25.00");
  await panel.getByRole("button", { name: "Continuar con mi pedido" }).click();
  await panel
    .getByRole("textbox", { name: "Tu nombre", exact: true })
    .fill("Cliente de prueba");
  await panel
    .getByRole("textbox", { name: "Celular", exact: true })
    .fill("900000000");
  await panel
    .getByRole("textbox", { name: "Dirección de entrega", exact: true })
    .fill("Calle de prueba 123");
  const district = panel.getByRole("combobox", {
    name: "Distrito",
    exact: true,
  });
  const allowed = ["Chorrillos", "Barranco", "Santiago de Surco", "Miraflores"];
  await expect(district.locator("option:not([disabled])")).toHaveText(allowed);
  await district.evaluate((node: HTMLSelectElement) => {
    node.add(new Option("San Isidro", "San Isidro"));
    node.value = "San Isidro";
    node.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await panel
    .getByRole("button", { name: "Confirmar pedido en WhatsApp" })
    .click();
  await expect(
    panel.getByText("Selecciona uno de los distritos de entrega.", {
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.locator("html")).not.toHaveAttribute("data-whatsapp-opens");
  for (const name of allowed) {
    await district.selectOption(name);
    await expect(panel.locator(".order-summary")).toContainText(name);
    await expect(panel.locator(".grand-total")).toContainText("25.00");
    const message = await preparedMessage(page);
    expect(message).toContain(`Distrito: ${name}\n`);
    expect(message).toContain(
      "Subtotal: S/ 21.00\nDelivery: S/ 4.00\n*TOTAL: S/ 25.00*",
    );
    await panel.getByRole("button", { name: "Aún no lo envié" }).click();
  }
  await Promise.all([
    page.waitForURL(/\/politica-de-privacidad$/, { waitUntil: "load" }),
    panel.getByRole("link", { name: "Política de privacidad" }).click(),
  ]);
  await expect(page.getByRole("heading", { name: "Política de privacidad", exact: true })).toBeVisible();
  await expect(panel).not.toBeVisible();
  await verify();
});

test("WhatsApp cancellation preserves the cart and confirmation resets only that order", async ({
  page,
}, info) => {
  const verify = await openCatalog(page);
  async function addChijaukay() {
    const dialog = await openDish(page, "menu-02");
    await dialog.getByRole("radio", { name: /^Sopa wantán/ }).check();
    await dialog.getByRole("radio", { name: /^Arroz blanco/ }).check();
    await addConfigured(page, dialog);
  }
  await addChijaukay();
  await page.locator(".cart-trigger").click();
  const panel = page.locator(".order-panel");
  await panel.getByText("Agregar observación", { exact: true }).click();
  await panel
    .getByRole("textbox", { name: /^Observación para Pollo chijaukay/ })
    .fill("Salsa aparte");
  await panel.getByRole("button", { name: "Continuar con mi pedido" }).click();
  await panel
    .getByRole("button", { name: "Recojo en local", exact: true })
    .click();
  await panel
    .getByRole("textbox", { name: "Tu nombre", exact: true })
    .fill("Primer cliente");
  await panel
    .getByRole("textbox", { name: "Celular", exact: true })
    .fill("900000000");
  await panel
    .getByRole("textbox", { name: /Observaciones del pedido/ })
    .fill("Cubiertos para dos");
  await panel.getByText("Ver mis 1 producto", { exact: true }).click();
  await expect(panel.locator(".checkout-order-details")).toContainText(
    "Salsa aparte",
  );
  await page.evaluate(() =>
    window.localStorage.setItem("unrelated-preference", "kept"),
  );
  await panel.locator("form").evaluate((form: HTMLFormElement) => {
    form.requestSubmit();
    form.requestSubmit();
  });
  await expect(page.locator("html")).toHaveAttribute(
    "data-whatsapp-opens",
    "1",
  );
  await expect(
    panel.getByRole("heading", { name: "¿Ya enviaste tu pedido?" }),
  ).toBeVisible();
  const href = await panel
    .getByRole("link", { name: "Abrir WhatsApp" })
    .getAttribute("href");
  const message = new URL(href!).searchParams.get("text")!;
  expect(message).toContain("Observaciones: Salsa aparte");
  expect(message).toContain("Observaciones del pedido: Cubiertos para dos");
  expect(message).toMatch(/PEDIDO NUEVO — #[A-F0-9-]{36}/);
  let storage = await page.evaluate(
    ({ cartStorageKey, pendingOrderKey }) => ({
      cart: localStorage.getItem(cartStorageKey),
      pending: sessionStorage.getItem(pendingOrderKey),
    }),
    { cartStorageKey, pendingOrderKey },
  );
  expect(storage.cart).toContain("menu-02");
  expect(JSON.parse(storage.pending!)).toMatchObject({ branchId: "chorrillos", snapshot: storage.cart });
  expect(JSON.stringify(storage)).not.toMatch(
    /Primer cliente|Salsa aparte|Cubiertos para dos|900000000/,
  );
  await capture(page, `checkout-handoff-${info.project.name}`);
  await panel.getByRole("button", { name: "Aún no lo envié" }).click();
  await expect(
    panel.getByRole("textbox", { name: "Tu nombre", exact: true }),
  ).toHaveValue("Primer cliente");
  const submitted = await preparedMessage(page);
  expect(submitted).toContain("Primer cliente");
  await page.reload();
  await expect(
    panel.getByRole("heading", { name: "¿Ya enviaste tu pedido?" }),
  ).toBeVisible();
  await expect(panel.getByRole("link", { name: "Abrir WhatsApp" })).toHaveCount(
    0,
  );
  await panel.getByRole("button", { name: "Cerrar pedido" }).click();
  await expect(panel).not.toBeVisible();
  await addChijaukay();
  await page.locator(".cart-trigger").click();
  await panel.getByRole("button", { name: "Sí, ya lo envié" }).click();
  await expect(panel.locator(".cart-item")).toHaveCount(1);
  await expect(panel.locator(".quantity-value")).toHaveText("1");
  await panel.getByRole("button", { name: "Continuar con mi pedido" }).click();
  await expect(
    panel.getByRole("textbox", { name: "Tu nombre", exact: true }),
  ).toHaveValue("");
  await expect(
    panel.getByRole("textbox", { name: "Celular", exact: true }),
  ).toHaveValue("");
  await panel
    .getByRole("button", { name: "Recojo en local", exact: true })
    .click();
  await panel
    .getByRole("textbox", { name: "Tu nombre", exact: true })
    .fill("Segundo cliente");
  await panel
    .getByRole("textbox", { name: "Celular", exact: true })
    .fill("911111111");
  const second = await preparedMessage(page);
  expect(second).toContain("Nombre: Segundo cliente");
  expect(second).not.toMatch(
    /Primer cliente|Salsa aparte|Cubiertos para dos|900000000/,
  );
  expect(second.match(/#[A-F0-9-]{36}/)?.[0]).not.toBe(
    submitted.match(/#[A-F0-9-]{36}/)?.[0],
  );
  await panel.getByRole("button", { name: "Sí, ya lo envié" }).click();
  await expect(
    panel.getByRole("heading", { name: "Tu carrito está vacío" }),
  ).toBeVisible();
  await expect(panel.locator(".grand-total")).toContainText("S/ 0.00");
  await expect
    .poll(() =>
      page.evaluate((key) => localStorage.getItem(key), cartStorageKey),
    )
    .toBeNull();
  expect(
    await page.evaluate((key) => sessionStorage.getItem(key), pendingOrderKey),
  ).toBeNull();
  expect(
    await page.evaluate(() => localStorage.getItem("unrelated-preference")),
  ).toBe("kept");
  await panel.getByRole("button", { name: "Cerrar pedido" }).click();
  await expect(panel).not.toBeVisible();
  await verify();
});
