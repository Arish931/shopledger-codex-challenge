'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const inventory = require('../lib/inventory');
const orders = require('../lib/orders');

test('CURRENT BEHAVIOUR: inventory check allows the last sellable unit and rejects excess quantity', () => {
  const product = { id: 1, name: 'Widget', stock: 1, reserved: 0 };
  const products = [product];

  assert.equal(inventory.getSellableStock(product), 1);
  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 1 }]), { ok: true });
  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 2 }]), {
    ok: false,
    msg: 'Widget is out of stock (1 sellable available)'
  });
  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 0 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: inventory check allows quantity equal to stock after reservations', () => {
  const product = { id: 2, name: 'Reserved item', stock: 4, reserved: 3 };

  assert.equal(inventory.getSellableStock(product), 1);
  assert.deepEqual(inventory.check([product], [{ id: 2, qty: 1 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: cancelling a pending order restores routed line item stock once', () => {
  const product = { id: 7, sku: 'SKU-7', name: 'Widget', hsn: '1006', price: 20, stock: 5, reserved: 2 };
  const lineItem = { id: product.id, sku: product.sku, name: product.name, hsn: product.hsn, price: product.price, qty: 2 };
  const db = {
    products: [product],
    orders: [{ id: 101, status: 'pending', paymentMode: 'cash', items: [lineItem] }]
  };
  const before = { stock: product.stock, reserved: product.reserved };

  inventory.reserve(db.products, [lineItem]);
  const afterReserve = { stock: product.stock, reserved: product.reserved };
  const result = orders.cancel(db, 101, 'customer request');
  const afterCancel = { stock: product.stock, reserved: product.reserved };
  const secondCancel = orders.cancel(db, 101, 'duplicate request');

  assert.deepEqual(before, { stock: 5, reserved: 2 });
  assert.deepEqual(afterReserve, { stock: 3, reserved: 2 });
  assert.equal(result.ok, true);
  assert.deepEqual(afterCancel, before);
  assert.equal(secondCancel.ok, false);
  assert.deepEqual({ stock: product.stock, reserved: product.reserved }, afterCancel);
});

test('FIXED BEHAVIOUR: last sellable unit can be bought and cancellation restores stock once', () => {
  const lastUnit = { id: 1, name: 'Widget', stock: 1, reserved: 0 };
  assert.deepEqual(inventory.check([lastUnit], [{ id: 1, qty: 1 }]), { ok: true });
  assert.equal(inventory.check([lastUnit], [{ id: 1, qty: 2 }]).ok, false);
  assert.equal(inventory.check([lastUnit], [{ id: 1, qty: 1 }, { id: 1, qty: 1 }]).ok, false);

  const reservedProduct = { id: 2, name: 'Reserved item', stock: 4, reserved: 3 };
  assert.deepEqual(inventory.check([reservedProduct], [{ id: 2, qty: 1 }]), { ok: true });

  const product = { id: 7, sku: 'SKU-7', name: 'Widget', hsn: '1006', price: 20, stock: 5, reserved: 2 };
  const lineItem = { id: product.id, sku: product.sku, name: product.name, hsn: product.hsn, price: product.price, qty: 2 };
  const db = {
    products: [product],
    orders: [{ id: 101, status: 'pending', paymentMode: 'cash', items: [lineItem] }]
  };
  const before = { stock: product.stock, reserved: product.reserved };

  inventory.reserve(db.products, [lineItem]);
  const afterReserve = { stock: product.stock, reserved: product.reserved };
  const result = orders.cancel(db, 101, 'customer request');
  const afterCancel = { stock: product.stock, reserved: product.reserved };
  const secondCancel = orders.cancel(db, 101, 'duplicate request');

  assert.deepEqual(before, { stock: 5, reserved: 2 });
  assert.deepEqual(afterReserve, { stock: 3, reserved: 2 });
  assert.equal(result.ok, true);
  assert.deepEqual(afterCancel, before);
  assert.equal(secondCancel.ok, false);
  assert.deepEqual({ stock: product.stock, reserved: product.reserved }, before);
});
