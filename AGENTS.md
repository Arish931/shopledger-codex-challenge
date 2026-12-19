# Repository Guidelines

## Project Structure & Module Organization

This Node.js and Express app keeps its entry point in `server.js`. API endpoints are in `routes/`; reusable calculations and data access live in `lib/`; the browser interface is in `public/`; anonymized seed data is in `data/db.json`. Tests are in `test/`, and architecture and lifecycle notes are in `docs/`.

## Build, Test, and Development Commands

- `npm ci` installs the versions recorded in `package-lock.json`.
- `npm start` starts the server on port 3000; set `PORT` to override it.
- `npm test` runs the built-in Node test suite with `node --test`.

Use Node.js 18 or newer. There is no separate build or lint command.

## Coding Style & Naming Conventions

Use the existing CommonJS pattern (`require`, `module.exports`), two-space indentation, semicolons, and single-quoted strings. Match nearby JavaScript, which primarily uses `var`. Use lower camel case for functions and variables, with lowercase descriptive module names such as `pricing.js` and `orders.js`. Keep HTTP handling in `routes/` and reusable business logic in `lib/`.

## Testing Guidelines

Add regression coverage under `test/` using `node:test` and `node:assert`. Keep tests isolated with in-memory fixtures; do not depend on or mutate `data/db.json`. Run `npm test` before submitting changes. Prioritize checkout calculations, inventory boundaries, Khata balances, cancellation, and invoice reconciliation.

## Commit & Pull Request Guidelines

Use short imperative commit subjects, for example `Fix invoice GST calculation`. Pull requests should describe the behavior change, list verification performed, link related issues when applicable, and include screenshots for visible UI changes.

## Security & Configuration

`data/db.json` contains anonymized demo records and is writable during app use. Do not add real customer or shop details. Keep secrets out of source control; admin export stays disabled unless `ADMIN_KEY` is configured in the environment. Use `.env.example` as a template and never commit `.env` files.
