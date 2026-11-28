import assert from 'node:assert/strict';
import test from 'node:test';
import type { Dish } from '../src/types/dish.ts';
import type { CartItem, CustomerDetails } from '../src/types/order.ts';
import { BRANCHES, getBranch, getBranchWhatsAppUrl, isBranchId } from '../src/data/branches.ts';
import { cartContainsOrder, cartCount, cartSubtotal, normalizeItemNotes, sanitizeCart, serializeCart } from '../src/lib/cart.ts';
import { buildWhatsAppMessage, buildWhatsAppUrl, getOrderTotals, normalizePastedMobile, validateCustomer } from '../src/lib/whatsapp.ts';

const dish: Dish = {
  id: 'chaufa', name: 'Chaufa & pollo', description: 'Arroz al wok', price: 22.1,
  image: '/images/chaufa.webp', category: 'chaufas', ingredients: ['Arroz'], flavors: ['Salado'], spice: 0,
};
const catalog = [dish, { ...dish, id: 'wantan', name: 'Wantán frito', price: 14.2 }];
const customer: CustomerDetails = {
  branchId: 'chorrillos', mode: 'delivery', name: 'Ana Pérez', phone: '987654321', address: 'Av. El Sol 123, dpto. 4',
  district: 'Chorrillos', reference: 'Frente al parque', notes: 'Salsa aparte, por favor.',
};
const items: CartItem[] = [{ dish, quantity: 3 }, { dish: catalog[1], quantity: 2 }];

test('cart persistence accepts only current dishes and valid quantities, merges duplicates and caps quantities', () => {
  const persisted = JSON.stringify([
    { id: 'chaufa', quantity: 2, price: 0.01 },
    { id: 'chaufa', quantity: 5 },
    { id: 'wantan', quantity: 999 },
    { id: 'retired-dish', quantity: 1 },
    { id: 'chaufa', quantity: -1 },
    { id: 'chaufa', quantity: 0 },
    { id: 'chaufa', quantity: 1.5 },
    { id: 'chaufa', quantity: Number.MAX_SAFE_INTEGER + 1 },
    { id: 'chaufa', quantity: '10' },
    null,
  ]);
  assert.deepEqual(sanitizeCart(persisted, catalog), [{ dish, quantity: 7 }, { dish: catalog[1], quantity: 99 }]);
});

test('malformed or missing persisted cart does not break browsing', () => {
  for (const persisted of [null, '', 'broken JSON', '{}', 'null', 'false']) {
    assert.deepEqual(sanitizeCart(persisted, catalog), []);
  }
});

test('persisting and restoring preserves quantities, and money totals avoid floating point residue', () => {
  assert.deepEqual(sanitizeCart(serializeCart(items), catalog), items);
  assert.equal(cartCount(items), 5);
  assert.equal(cartSubtotal(items), 94.7);
  assert.equal(cartSubtotal([]), 0);
});

test('item observations are limited and never written to the persisted cart', () => {
  assert.equal(normalizeItemNotes('a'.repeat(141)).length, 140);
  assert.equal(normalizeItemNotes(null), '');
  const annotated = [{ ...items[0], notes: 'Sin cebolla' }];
  const serialized = serializeCart(annotated);
  assert.doesNotMatch(serialized, /notes|Sin cebolla/);
  assert.deepEqual(sanitizeCart(serialized, catalog), [items[0]]);
});

test('delivery validates name, mobile, full address and district', () => {
  assert.deepEqual(validateCustomer(customer), {});
  const errors = validateCustomer({ ...customer, name: '', phone: '1234', address: '', district: '' });
  assert.deepEqual(Object.keys(errors).sort(), ['address', 'district', 'name', 'phone']);
});

test('pickup requires no delivery fields and accepts a local mobile', () => {
  assert.deepEqual(validateCustomer({ ...customer, mode: 'pickup', phone: '987654321', address: '', district: '' }), {});
});

test('accepts exactly nine digits starting in 9; only a spaced national paste can be normalized', () => {
  for (const phone of ['987654321', '900000000']) {
    assert.equal(validateCustomer({ ...customer, phone }).phone, undefined);
  }
  for (const phone of ['897654321', '98765432', '9876543210', '+51987654321', '51987654321', '987-654-321', '9a7654321', '987654321\n', '987 654 321']) {
    assert.ok(validateCustomer({ ...customer, phone }).phone, phone);
    assert.throws(() => buildWhatsAppUrl(items, { ...customer, phone }, catalog), /Revisa los datos/);
  }
  assert.equal(normalizePastedMobile('987 654 321'), '987654321');
  assert.equal(normalizePastedMobile(' 987\u00a0654\u202f321 '), '987654321');
  for (const invalid of ['+51 987 654 321', '987-654-321', '9876543219', '987654321\n']) {
    assert.equal(normalizePastedMobile(invalid), undefined, invalid);
  }
});

test('reference is optional for delivery while pickup still requires name and phone', () => {
  assert.deepEqual(validateCustomer({ ...customer, reference: '' }), {});
  const errors = validateCustomer({ ...customer, mode: 'pickup', name: '', phone: '', address: '', district: '' });
  assert.deepEqual(Object.keys(errors).sort(), ['name', 'phone']);
});

test('all four canonical delivery districts use the same S/ 4 fee', () => {
  const DELIVERY_DISTRICTS = BRANCHES.chorrillos.deliveryDistricts;
  assert.deepEqual(DELIVERY_DISTRICTS, ['Chorrillos', 'Barranco', 'Santiago de Surco', 'Miraflores']);
  for (const district of DELIVERY_DISTRICTS) {
    const delivery = { ...customer, district };
    assert.deepEqual(validateCustomer(delivery), {});
    assert.deepEqual(getOrderTotals(items, delivery.mode, delivery.branchId), { subtotal: 94.7, deliveryFee: 4, total: 98.7 });
    const message = buildWhatsAppMessage(items, delivery, catalog);
    assert.ok(message.includes(`Distrito: ${district}\n`));
    assert.match(message, /Subtotal: S\/ 94\.70\nDelivery: S\/ 4\.00\n\*TOTAL: S\/ 98\.70\*/);
  }
});

test('disallowed districts and an empty cart cannot produce a WhatsApp order', () => {
  for (const district of ['Lima', 'Surco', 'barranco', 'Chorrillos ']) {
    const delivery = { ...customer, district };
    assert.ok(validateCustomer(delivery).district);
    assert.throws(() => buildWhatsAppUrl(items, delivery, catalog), /Revisa los datos/);
  }
  assert.throws(() => buildWhatsAppUrl([], customer, catalog), /Agrega productos/);
  assert.deepEqual(getOrderTotals([], 'delivery', 'chorrillos'), { subtotal: 0, deliveryFee: 0, total: 0 });
});

test('WhatsApp delivery message is a concise kitchen order with line totals and observations', () => {
  const message = buildWhatsAppMessage([{ ...items[0], notes: 'Sin cebolla\npor favor' }, items[1]], customer, catalog, 'A001');
  assert.match(message, /^🍜 \*CHIFA ESTRELLA CHINA\*\n🧾 \*PEDIDO NUEVO — #A001\*/);
  assert.match(message, /\*SEDE:\* CHORRILLOS/);
  assert.match(message, /\*MODALIDAD:\* DELIVERY/);
  assert.match(message, /Distrito: Chorrillos\nDirección: Av\. El Sol 123, dpto\. 4\nReferencia: Frente al parque/);
  assert.match(message, /\*1\. CHAUFA & POLLO\*\nCantidad: 3\nObservaciones: Sin cebolla por favor\nPrecio: S\/ 66\.30 \(S\/ 22\.10 c\/u\)/);
  assert.match(message, /\*2\. WANTÁN FRITO\*\nCantidad: 2\nPrecio: S\/ 28\.40/);
  assert.match(message, /Observaciones del pedido: Salsa aparte, por favor\./);
  assert.match(message, /\*TOTAL: S\/ 98\.70\*\n━━━━━━━━━━━━$/);
  assert.doesNotMatch(message, /precios referenciales|por confirmar|sujetos a confirmación/i);
});

test('switching to pickup excludes even stale delivery data from the message', () => {
  const message = buildWhatsAppMessage(items, { ...customer, mode: 'pickup' }, catalog);
  assert.match(message, /\*MODALIDAD: RECOJO EN LOCAL\*/);
  assert.match(message, /Local: Defensores del Morro 375, Chorrillos/);
  assert.match(message, /\*TOTAL: S\/ 94\.70\*/);
  assert.doesNotMatch(message, /Dirección:|Distrito:|Referencia:|Delivery:/);
  assert.deepEqual(getOrderTotals(items, 'pickup', customer.branchId), { subtotal: 94.7, deliveryFee: 0, total: 94.7 });
});

test('WhatsApp URL uses official international number and round-trips accents and reserved symbols', () => {
  const url = new URL(buildWhatsAppUrl(items, { ...customer, name: 'José & Ana #1' }, catalog));
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/51927038094');
  assert.equal(url.searchParams.get('text'), buildWhatsAppMessage(items, { ...customer, name: 'José & Ana #1' }, catalog));
  assert.equal(url.hash, '');
});

test('Surco accepts only Santiago de Surco; delivery and pickup use the configured WhatsApp', () => {
  const surco = { ...customer, branchId: 'surco', district: 'Santiago de Surco' } as const;
  for (const district of ['Chorrillos', 'Barranco', 'Miraflores', 'Surco', '']) {
    assert.ok(validateCustomer({ ...surco, district }).district);
    assert.throws(() => buildWhatsAppUrl(items, { ...surco, district }, catalog), /Revisa los datos/);
  }
  assert.deepEqual(validateCustomer(surco), {});
  const delivery = new URL(buildWhatsAppUrl(items, surco, catalog));
  assert.equal(delivery.pathname, '/51927038094');
  assert.match(delivery.searchParams.get('text')!, /\*SEDE:\* SURCO\n\*MODALIDAD:\* DELIVERY/);
  assert.match(delivery.searchParams.get('text')!, /Distrito: Santiago de Surco/);
  assert.deepEqual(getOrderTotals(items, surco.mode, surco.branchId), { subtotal: 94.7, deliveryFee: 4, total: 98.7 });
  const pickup = new URL(buildWhatsAppUrl(items, { ...surco, mode: 'pickup' }, catalog));
  assert.equal(pickup.pathname, '/51927038094');
  const message = pickup.searchParams.get('text')!;
  assert.match(message, /\*SEDE:\* SURCO\n\*MODALIDAD: RECOJO EN LOCAL\*/);
  assert.match(message, /Local: Surco/);
  assert.doesNotMatch(message, /Defensores|Chorrillos|Dirección:|Distrito:|Referencia:|Delivery:/i);
});

test('unrecognized branch identifiers do not resolve configuration, contacts or orders', () => {
  for (const id of [null, '', 'Surco', '51927038094', 'constructor', 'toString', '__proto__']) {
    assert.equal(isBranchId(id), false);
    assert.equal(getBranch(id), undefined);
    assert.equal(getBranchWhatsAppUrl(id), undefined);
    const invalid = { ...customer, branchId: id as CustomerDetails['branchId'] };
    assert.ok(validateCustomer(invalid).branchId);
    assert.throws(() => buildWhatsAppUrl(items, invalid, catalog), /Elige una sede/);
  }
  assert.equal(getBranchWhatsAppUrl('chorrillos'), 'https://wa.me/51927038094');
  assert.equal(getBranchWhatsAppUrl('surco'), 'https://wa.me/51927038094');
});

test('order generation resolves the current catalogue and rejects invalid items and quantities', () => {
  const replaced = [{ dish: { ...dish, name: 'Alterado', price: 0.01 }, quantity: 1 }];
  const message = buildWhatsAppMessage(replaced, customer, catalog);
  assert.match(message, /\*1\. CHAUFA & POLLO\*\nCantidad: 1\nPrecio: S\/ 22\.10/);
  assert.doesNotMatch(message, /Alterado|0\.01/);
  for (const quantity of [0, -1, 1.5, 100, NaN, Infinity]) {
    assert.throws(() => buildWhatsAppUrl([{ dish, quantity }], customer, catalog), /Revisa los platos/);
  }
  assert.throws(() => buildWhatsAppUrl([{ dish, quantity: 1, selections: { nonexistent: 'extra' } }], customer, catalog), /Revisa los platos/);
  assert.throws(() => buildWhatsAppUrl([{ dish: { ...dish, id: 'retired' }, quantity: 1 }], customer, catalog), /Revisa los platos/);
});

test('order confirmation can retain additions, and never match a removed or reduced order line', () => {
  assert.equal(cartContainsOrder([...items, { dish: { ...dish, id: 'other' }, quantity: 1 }], items), true);
  assert.equal(cartContainsOrder([items[0], { ...items[1], quantity: 1 }], items), false);
  assert.equal(cartContainsOrder([items[0]], items), false);
  assert.equal(cartContainsOrder(items, []), false);
});
