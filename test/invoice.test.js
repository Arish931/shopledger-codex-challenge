'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

function line(name, price, qty, hsn) {
  return { name, price, qty, hsn, gstRate: null };
}

const cases = [
  {
    id: 1001,
    coupon: '',
    items: [line('Rice', 100, 1, '1006'), line('Ghee', 200, 1, '0405')],
    currentInvoice: { subtotal: 300, discount: 0, tax: 29, cgst: 14.5, sgst: 14.5, total: 329, rates: [5, 12] }
  },
  {
    id: 1002,
    coupon: 'SAVE10',
    items: [line('Tea', 500, 1, '0902')],
    currentInvoice: { subtotal: 500, discount: 50, tax: 81, cgst: 40.5, sgst: 40.5, total: 531, rates: [18] }
  },
  {
    id: 1004,
    coupon: 'SAVE10',
    items: [line('Rice', 100, 10, '1006'), line('Ghee', 124, 10, '0405')],
    currentInvoice: { subtotal: 2240, discount: 150, tax: 185.49, cgst: 92.75, sgst: 92.74, total: 2275.49, rates: [5, 12] }
  },
  {
    id: 1008,
    coupon: '',
    items: [line('Tea', 200, 1, '0902'), line('Coffee', 100, 1, '0901')],
    currentInvoice: { subtotal: 300, discount: 0, tax: 54, cgst: 27, sgst: 27, total: 354, rates: [18, 18] }
  }
];

for (const sample of cases) {
  test(`CURRENT BEHAVIOUR: invoice figures for order #${sample.id}`, () => {
    const order = { id: sample.id, items: sample.items, coupon: sample.coupon };
    const invoiceFigures = invoice.computeInvoiceFigures(order);
    const checkoutFigures = pricing.computeTotals(sample.items, sample.coupon);

    // Compute both paths from the same in-memory order lines and coupon.
    assert.equal(checkoutFigures.subtotal, sample.currentInvoice.subtotal);
    assert.equal(invoiceFigures.subtotal, sample.currentInvoice.subtotal);
    assert.deepEqual(
      {
        subtotal: invoiceFigures.subtotal,
        discount: invoiceFigures.discount,
        tax: invoiceFigures.tax,
        cgst: invoiceFigures.cgst,
        sgst: invoiceFigures.sgst,
        total: invoiceFigures.total,
        rates: invoiceFigures.rows.map((row) => row.gstPercent)
      },
      sample.currentInvoice
    );
  });
}

test('FIXED BEHAVIOUR: invoice totals and line GST match checkout for representative orders', () => {
  for (const sample of cases) {
    const checkoutFigures = pricing.computeTotals(sample.items, sample.coupon);
    const invoiceFigures = invoice.computeInvoiceFigures({
      id: sample.id,
      items: sample.items,
      coupon: sample.coupon
    });

    assert.deepEqual(
      {
        subtotal: invoiceFigures.subtotal,
        discount: invoiceFigures.discount,
        tax: invoiceFigures.tax,
        cgst: invoiceFigures.cgst,
        sgst: invoiceFigures.sgst,
        total: invoiceFigures.total
      },
      {
        subtotal: checkoutFigures.subtotal,
        discount: checkoutFigures.discount,
        tax: checkoutFigures.tax,
        cgst: checkoutFigures.cgst,
        sgst: checkoutFigures.sgst,
        total: checkoutFigures.total
      },
      `invoice totals for order #${sample.id}`
    );
    assert.deepEqual(
      invoiceFigures.rows.map((row) => ({
        line: row.line,
        lineTax: row.lineTax,
        gstPercent: row.gstPercent
      })),
      checkoutFigures.lines.map((row) => ({
        line: row.gross,
        lineTax: row.tax,
        gstPercent: row.gstPercent
      })),
      `invoice lines for order #${sample.id}`
    );
  }
});


