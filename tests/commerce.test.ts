import assert from 'node:assert/strict';
import test from 'node:test';
import type { Dish } from '../src/types/dish.ts';
import type { CartItem, CustomerDetails } from '../src/types/order.ts';
import { cartCount, cartSubtotal, sanitizeCart, serializeCart } from '../src/lib/cart.ts';
import { buildWhatsAppMessage, buildWhatsAppUrl, validateCustomer } from '../src/lib/whatsapp.ts';

const dish: Dish = {
  id: 'chaufa', name: 'Chaufa & pollo', description: 'Arroz al wok', price: 22.1,
  image: '/images/chaufa.webp', category: 'chaufas', ingredients: ['Arroz'], flavors: ['Salado'], spice: 0,
};
const catalog = [dish, { ...dish, id: 'wantan', name: 'Wantán frito', price: 14.2 }];
const customer: CustomerDetails = {
  mode: 'delivery', name: 'Ana Pérez', phone: '+51 987 654 321', address: 'Av. El Sol 123, dpto. 4',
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

test('delivery validates name, mobile, full address and district', () => {
  assert.deepEqual(validateCustomer(customer), {});
  const errors = validateCustomer({ ...customer, name: '', phone: '1234', address: '', district: '' });
  assert.deepEqual(Object.keys(errors).sort(), ['address', 'district', 'name', 'phone']);
});

test('pickup requires no delivery fields and accepts a local mobile', () => {
  assert.deepEqual(validateCustomer({ ...customer, mode: 'pickup', phone: '987654321', address: '', district: '' }), {});
});

test('reference is optional for delivery while pickup still requires name and phone', () => {
  assert.deepEqual(validateCustomer({ ...customer, reference: '' }), {});
  const errors = validateCustomer({ ...customer, mode: 'pickup', name: '', phone: '', address: '', district: '' });
  assert.deepEqual(Object.keys(errors).sort(), ['name', 'phone']);
});

test('WhatsApp delivery message includes line totals, details and unconfirmed delivery cost', () => {
  const message = buildWhatsAppMessage(items, customer);
  assert.match(message, /Modalidad: DELIVERY/);
  assert.match(message, /Dirección: Av\. El Sol 123, dpto\. 4/);
  assert.match(message, /Distrito: Chorrillos/);
  assert.match(message, /Referencia: Frente al parque/);
  assert.match(message, /3 x Chaufa & pollo - S\/ 66[.,]30/);
  assert.match(message, /Total de productos: S\/ 94[.,]70/);
  assert.match(message, /Costo de delivery: por confirmar/);
  assert.match(message, /precios referenciales/i);
});

test('switching to pickup excludes even stale delivery data from the message', () => {
  const message = buildWhatsAppMessage(items, { ...customer, mode: 'pickup', branch: 'Chorrillos' });
  assert.match(message, /Modalidad: RECOJO EN LOCAL/);
  assert.match(message, /Local: Chorrillos/);
  assert.doesNotMatch(message, /Dirección:|Distrito:|Referencia:|Costo de delivery:/);
});

test('WhatsApp URL uses official international number and round-trips accents and reserved symbols', () => {
  const url = new URL(buildWhatsAppUrl(items, { ...customer, name: 'José & Ana #1' }));
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/51927038094');
  assert.equal(url.searchParams.get('text'), buildWhatsAppMessage(items, { ...customer, name: 'José & Ana #1' }));
  assert.equal(url.hash, '');
});
