import assert from "node:assert/strict";
import test from "node:test";
import type { Dish } from "../src/types/dish.ts";
import type { CartItem, CustomerDetails } from "../src/types/order.ts";
import {
  cartItemKey,
  cartSubtotal,
  itemUnitPrice,
  sanitizeCart,
  serializeCart,
} from "../src/lib/cart.ts";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "../src/lib/whatsapp.ts";

const personal: Dish = {
  id: "fixture-menu-pollo",
  name: "Pollo del menú",
  description: "Menú con entrada y acompañamiento incluidos.",
  price: 21,
  image: "",
  category: "pollos",
  section: "menu",
  ingredients: [],
  flavors: [],
  spice: 0,
  choiceGroups: [
    {
      id: "entrada",
      label: "Entrada",
      required: true,
      options: [
        { id: "sopa", label: "Sopa wantán", priceDelta: 0 },
        { id: "wantan", label: "Wantán frito", priceDelta: 0 },
      ],
    },
    {
      id: "arroz",
      label: "Acompañamiento",
      required: true,
      options: [
        { id: "blanco", label: "Arroz blanco", priceDelta: 0 },
        { id: "chaufa", label: "Porción de chaufa", priceDelta: 0 },
      ],
    },
  ],
};

const carta: Dish = {
  ...personal,
  id: "fixture-carta-chaufa",
  name: "Chaufa de pollo",
  section: "carta",
  category: "chaufas",
  price: 13.5,
  choiceGroups: [
    {
      id: "porcion",
      label: "Porción",
      required: true,
      options: [
        { id: "personal", label: "Personal", priceDelta: 0 },
        { id: "familiar", label: "Familiar", priceDelta: 25.5 },
      ],
    },
    {
      id: "champinon",
      label: "Champiñón",
      required: false,
      options: [
        { id: "agregar", label: "Porción de champiñón", priceDelta: 5 },
      ],
    },
    {
      id: "codorniz",
      label: "Huevo de codorniz",
      required: false,
      options: [
        { id: "agregar", label: "Porción de huevo de codorniz", priceDelta: 4 },
      ],
    },
  ],
};

const combo: Dish = {
  ...personal,
  id: "fixture-familiar-3a",
  name: "Menú familiar para 3 personas A",
  section: "familiares",
  category: "familiares",
  people: 3,
  price: 90,
  pricingNote: "Precio con tarjeta de descuento Estrella China.",
  included: ["Pollo chijaukay", "Chancho con piña", "Arroz chaufa con pollo"],
  choiceGroups: [
    {
      id: "entrada",
      label: "Entrada del combo",
      required: true,
      options: [
        { id: "sopa", label: "Sopa siu kao", priceDelta: 0 },
        { id: "wantan", label: "Wantán frito", priceDelta: 0 },
      ],
    },
  ],
};

const customer: CustomerDetails = {
  branchId: "chorrillos",
  mode: "pickup",
  name: "Ana Pérez",
  phone: "987654321",
  address: "",
  reference: "",
  district: "",
};

test("the same personal menu keeps different free choices as separate persisted order lines", () => {
  const items: CartItem[] = [
    {
      dish: personal,
      quantity: 1,
      selections: { entrada: "sopa", arroz: "blanco" },
    },
    {
      dish: personal,
      quantity: 2,
      selections: { entrada: "wantan", arroz: "chaufa" },
    },
  ];
  const saved = serializeCart(items);
  const restored = sanitizeCart(saved, [personal]);
  assert.deepEqual(restored, items);
  assert.notEqual(cartItemKey(restored[0]), cartItemKey(restored[1]));
  assert.equal(cartSubtotal(restored), 63);
  assert.deepEqual(JSON.parse(saved), [
    {
      id: personal.id,
      quantity: 1,
      selections: { entrada: "sopa", arroz: "blanco" },
    },
    {
      id: personal.id,
      quantity: 2,
      selections: { entrada: "wantan", arroz: "chaufa" },
    },
  ]);
});

test("identical configurations merge despite selection key order and cap each variant independently", () => {
  const restored = sanitizeCart(
    JSON.stringify([
      {
        id: personal.id,
        quantity: 60,
        selections: { entrada: "sopa", arroz: "blanco" },
      },
      {
        id: personal.id,
        quantity: 60,
        selections: { arroz: "blanco", entrada: "sopa" },
      },
      {
        id: personal.id,
        quantity: 3,
        selections: { entrada: "wantan", arroz: "chaufa" },
      },
    ]),
    [personal],
  );
  assert.equal(restored.length, 2);
  assert.equal(restored[0].quantity, 99);
  assert.equal(restored[1].quantity, 3);
  assert.equal(cartSubtotal(restored), 2142);
});

test("an incomplete, unknown or malformed required choice cannot become an order line", () => {
  const invalidSelections: unknown[] = [
    undefined,
    null,
    {},
    [],
    "sopa",
    { entrada: "sopa" },
    { entrada: "", arroz: "blanco" },
    { entrada: "sopa", arroz: "retired-option" },
    { entrada: { id: "sopa", priceDelta: -21 }, arroz: "blanco" },
    { entrada: "sopa", arroz: ["blanco", "chaufa"] },
  ];
  const persisted = invalidSelections.map((selections) => ({
    id: personal.id,
    quantity: 1,
    selections,
  }));
  persisted.push({
    id: personal.id,
    quantity: 2,
    selections: { entrada: "wantan", arroz: "chaufa" },
  });
  assert.deepEqual(sanitizeCart(JSON.stringify(persisted), [personal]), [
    {
      dish: personal,
      quantity: 2,
      selections: { entrada: "wantan", arroz: "chaufa" },
    },
  ]);
});

test("stored monetary values and extra fields cannot override current catalog pricing", () => {
  const current: Dish = {
    ...carta,
    price: 14.75,
    choiceGroups: carta.choiceGroups!.map((group) =>
      group.id === "porcion"
        ? {
            ...group,
            options: group.options.map((option) =>
              option.id === "familiar"
                ? { ...option, priceDelta: 27.25 }
                : option,
            ),
          }
        : group,
    ),
  };
  const restored = sanitizeCart(
    JSON.stringify([
      {
        id: carta.id,
        quantity: 2,
        price: 0.01,
        priceDelta: -100,
        dish: { ...carta, price: 0.01 },
        selections: {
          porcion: "familiar",
          champinon: "agregar",
          forgedDiscount: "free",
        },
      },
    ]),
    [current],
  );
  assert.equal(restored.length, 1);
  assert.equal(restored[0].dish, current);
  assert.deepEqual(restored[0].selections, {
    porcion: "familiar",
    champinon: "agregar",
  });
  assert.equal(itemUnitPrice(restored[0]), 47);
  assert.equal(cartSubtotal(restored), 94);
  assert.doesNotMatch(
    serializeCart(restored),
    /price|priceDelta|forgedDiscount/,
  );
});

test("a familiar portion plus multiple paid extras contributes the exact price and quantity to the total", () => {
  const items: CartItem[] = [
    {
      dish: carta,
      quantity: 3,
      selections: {
        porcion: "familiar",
        champinon: "agregar",
        codorniz: "agregar",
      },
    },
    {
      dish: personal,
      quantity: 2,
      selections: { entrada: "sopa", arroz: "blanco" },
    },
  ];
  assert.equal(itemUnitPrice(items[0]), 48);
  assert.equal(itemUnitPrice(items[1]), 21);
  assert.equal(cartSubtotal(items), 186);
  assert.deepEqual(
    sanitizeCart(serializeCart(items), [personal, carta]),
    items,
  );
});

test("optional extras can remain unset without hidden charges or losing the required portion", () => {
  const restored = sanitizeCart(
    JSON.stringify([
      { id: carta.id, quantity: 1, selections: { porcion: "personal" } },
      {
        id: carta.id,
        quantity: 1,
        selections: { porcion: "familiar", champinon: "", codorniz: null },
      },
    ]),
    [carta],
  );
  assert.equal(restored.length, 2);
  assert.deepEqual(restored[0].selections, { porcion: "personal" });
  assert.deepEqual(restored[1].selections, { porcion: "familiar" });
  assert.equal(itemUnitPrice(restored[0]), 13.5);
  assert.equal(itemUnitPrice(restored[1]), 39);
  assert.equal(cartSubtotal(restored), 52.5);
});

test("removing an option from the catalog discards stale configurations instead of silently substituting it", () => {
  const updated: Dish = {
    ...personal,
    choiceGroups: personal.choiceGroups!.map((group) =>
      group.id === "entrada"
        ? {
            ...group,
            options: group.options.filter((option) => option.id === "sopa"),
          }
        : group,
    ),
  };
  const restored = sanitizeCart(
    JSON.stringify([
      {
        id: personal.id,
        quantity: 1,
        selections: { entrada: "wantan", arroz: "chaufa" },
      },
      {
        id: personal.id,
        quantity: 1,
        selections: { entrada: "sopa", arroz: "blanco" },
      },
    ]),
    [updated],
  );
  assert.deepEqual(restored, [
    {
      dish: updated,
      quantity: 1,
      selections: { entrada: "sopa", arroz: "blanco" },
    },
  ]);
});

test("the WhatsApp order distinguishes configurations, paid extras and the family discount-card condition", () => {
  const items: CartItem[] = [
    {
      dish: personal,
      quantity: 2,
      selections: { entrada: "sopa", arroz: "blanco" },
    },
    {
      dish: personal,
      quantity: 1,
      selections: { entrada: "wantan", arroz: "chaufa" },
    },
    { dish: combo, quantity: 1, selections: { entrada: "wantan" } },
    {
      dish: carta,
      quantity: 2,
      selections: {
        porcion: "familiar",
        champinon: "agregar",
        codorniz: "agregar",
      },
    },
  ];
  const catalog = [personal, combo, carta];
  const message = buildWhatsAppMessage(items, customer, catalog);
  assert.match(
    message,
    /\*1\. POLLO DEL MENÚ\*\nCantidad: 2\nEntrada: Sopa wantán\nAcompañamiento: Arroz blanco\nPrecio: S\/ 42\.00 \(S\/ 21\.00 c\/u\)/,
  );
  assert.match(
    message,
    /\*2\. POLLO DEL MENÚ\*\nCantidad: 1\nEntrada: Wantán frito\nAcompañamiento: Porción de chaufa\nPrecio: S\/ 21\.00/,
  );
  assert.match(message, /Entrada del combo: Wantán frito/);
  assert.match(message, /Precio con tarjeta de descuento Estrella China\./);
  assert.match(message, /Porción: Familiar/);
  assert.match(message, /Champiñón: Porción de champiñón/);
  assert.match(message, /Huevo de codorniz: Porción de huevo de codorniz/);
  assert.match(
    message,
    /Precio: S\/ 96\.00 \(S\/ 48\.00 c\/u\)/,
  );
  assert.match(message, /Subtotal: S\/ 249\.00\n\*TOTAL: S\/ 249\.00\*/);
  assert.doesNotMatch(message, /Dirección:|Delivery:|Observaciones/);
  assert.equal(
    new URL(buildWhatsAppUrl(items, customer, catalog)).searchParams.get("text"),
    message,
  );
});
