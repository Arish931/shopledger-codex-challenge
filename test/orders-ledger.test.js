'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const orders = require('../lib/orders');
const dates = require('../lib/dates');
const ledger = require('../lib/ledger');

const orderDb = {
  orders: [
    { id: 1, date: '15/03/2022' },
    { id: 2, date: '30/01/2022' },
    { id: 3, date: '28/12/2021' }
  ]
};

function settlementDb() {
  return {
    customers: [{
      id: 7,
      name: 'Demo Retail Customer 1',
      openingBalance: 32.01,
      totalBilled: 2400,
      totalSettled: 1200,
      balance: 1232.01
    }],
    settlements: [],
    nextSettlementId: 501
  };
}

test('CURRENT BEHAVIOUR: order list sorts newest first by calendar date', () => {
  assert.deepEqual(orders.list(orderDb).map((order) => order.id), [1, 2, 3]);
});

test('CURRENT BEHAVIOUR: YYYY-MM-DD date picker filters use calendar boundaries', () => {
  assert.deepEqual(
    orders.list(orderDb, { from: '2022-01-01', to: '2022-01-31' }).map((order) => order.id),
    [2]
  );
  assert.deepEqual(
    orders.list(orderDb, { from: '2022-03-01' }).map((order) => order.id),
    [1]
  );
  assert.deepEqual(
    orders.list(orderDb, { to: '2022-01-31' }).map((order) => order.id),
    [2, 3]
  );
});

test('CURRENT BEHAVIOUR: normalizeDateKey converts picker dates to DD/MM/YYYY strings', () => {
  assert.equal(dates.normalizeDateKey('2022-03-15'), '15/03/2022');
  assert.equal(dates.normalizeDateKey(' 30/01/2022 '), '30/01/2022');
  assert.equal(dates.normalizeDateKey(''), '');
});

test('CURRENT BEHAVIOUR: numeric settlement reduces demo customer balance to ₹732.01', () => {
  const db = settlementDb();
  const result = ledger.recordSettlement(db, 7, 500, 'upi', 'cash payment');

  assert.equal(result.ok, true);
  assert.equal(result.customer.totalSettled, 1700);
  assert.equal(result.customer.balance, 732.01);
  assert.equal(result.settlement.amount, 500);
});

test('CURRENT BEHAVIOUR: numeric string settlement is converted to a number', () => {
  const db = settlementDb();
  const result = ledger.recordSettlement(db, 7, '500', 'upi', 'cash payment');

  assert.equal(result.ok, true);
  assert.equal(result.customer.totalSettled, 1700);
  assert.equal(result.customer.balance, 732.01);
  assert.equal(typeof result.customer.totalSettled, 'number');
  assert.equal(result.settlement.amount, 500);
});

test('CURRENT BEHAVIOUR: zero and negative settlements are rejected', () => {
  for (const amount of [0, -1]) {
    const db = settlementDb();
    const result = ledger.recordSettlement(db, 7, amount, 'upi', '');

    assert.equal(result.ok, false);
    assert.equal(result.error, 'Settlement amount must be greater than zero');
    assert.equal(db.customers[0].totalSettled, 1200);
    assert.equal(db.settlements.length, 0);
  }
});

test('CURRENT BEHAVIOUR: non-numeric settlement is rejected without changing totals', () => {
  const db = settlementDb();
  const result = ledger.recordSettlement(db, 7, 'not-a-number', 'upi', '');

  assert.equal(result.ok, false);
  assert.equal(result.error, 'Settlement amount must be greater than zero');
  assert.equal(db.customers[0].totalSettled, 1200);
  assert.equal(db.customers[0].balance, 1232.01);
  assert.equal(db.settlements.length, 0);
});

test('FIXED BEHAVIOUR: order dates and settlement amounts follow real values', () => {
  assert.deepEqual(orders.list(orderDb).map((order) => order.id), [1, 2, 3]);
  assert.deepEqual(
    orders.list(orderDb, { from: '2022-01-01', to: '2022-01-31' }).map((order) => order.id),
    [2]
  );
  assert.deepEqual(
    orders.list(orderDb, { from: '2022-03-01' }).map((order) => order.id),
    [1]
  );
  assert.deepEqual(
    orders.list(orderDb, { to: '2022-01-31' }).map((order) => order.id),
    [2, 3]
  );

  const stringAmountDb = settlementDb();
  const stringAmountResult = ledger.recordSettlement(stringAmountDb, 7, '500', 'upi', '');
  assert.equal(stringAmountResult.ok, true);
  assert.equal(stringAmountResult.customer.totalSettled, 1700);
  assert.equal(stringAmountResult.customer.balance, 732.01);
  assert.equal(typeof stringAmountResult.customer.totalSettled, 'number');

  for (const amount of [0, -1, 'not-a-number']) {
    const db = settlementDb();
    const result = ledger.recordSettlement(db, 7, amount, 'upi', '');
    assert.equal(result.ok, false);
    assert.equal(db.customers[0].totalSettled, 1200);
    assert.equal(db.settlements.length, 0);
  }
});


