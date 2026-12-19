# ShopLedger

A small Node.js and Express point-of-sale demo for retail and wholesale shops. ShopLedger combines product inventory, order history, GST invoices, customer credit (Khata), settlements, and sales reports in one browser interface.

## Features

- POS cart with HSN-based GST and capped coupon discounts
- Inventory and reserved-stock tracking
- Cash, UPI, and Khata order modes
- Customer balances and settlement history
- Printable invoices and GST reconciliation

## Run locally

Requires Node.js 18 or newer.

```powershell
npm ci
npm start
```

Open <http://localhost:3000>. Set a different port with `$env:PORT=3001` before `npm start`.

Run tests with:

```powershell
npm test
```

The test suite uses Node's built-in `node:test` and in-memory fixtures; it does not read or mutate `data/db.json`.

## Demo data and configuration

`data/db.json` contains anonymized sample records and is the local JSON store. The app writes to this file during use; reset it from Git if you want a clean demo. Do not use it as production storage.

Shop details and tax/coupon settings are in `config.js`. The admin export endpoint is disabled unless `ADMIN_KEY` is set in the environment. Never commit `.env` files or real customer, shop, or credential data.

## Project map

- `server.js` — Express app and route registration
- `routes/` — API endpoints
- `lib/` — inventory, orders, pricing, tax, ledger, reporting, and invoice logic
- `public/` — browser interface and assets
- `test/` — built-in Node.js tests
- `docs/architecture.svg` — app flow diagram
- `docs/evidence-pack.md` — lifecycle and model evidence for the workshop submission
- `AGENTS.md` — contributor guidance

## Workshop submission

This repository is a runnable release; no hosted live URL is configured. See the [Codex Evidence Pack](docs/evidence-pack.md) for the eight-stage lifecycle record and verification notes.
