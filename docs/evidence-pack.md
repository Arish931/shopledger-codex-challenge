# Codex Evidence Pack

## Submission scope

Project: ShopLedger, a point-of-sale app with inventory, GST invoicing, and Khata credit. The lifecycle names below map the workshop brief from **Understand** through **Automate**. This pack records work performed in the Codex session; it does not claim a production deployment.

## Eight lifecycle stages

1. **Understand** — Read the Express routes and library modules, mapped checkout/invoice and order/ledger flows, and identified five reported mismatches: invoice totals, date ordering/filtering, settlement coercion, stock boundary, and cancellation restock.
2. **Plan** — Followed the requested characterization-first sequence. Tests use Node `node:test` and in-memory objects; none invokes `lib/store.js` or accesses `data/db.json`.
3. **Build** — Reused checkout pricing for invoice figures; added sortable date keys; normalized settlement amounts and rejected invalid values; allowed exact sellable stock, aggregated duplicate product lines, and restored stock on cancellation.
4. **Test** — `npm test` / `node --test` runs the built-in suite. The final workspace run passed 17 tests. Each ticket added an expected-behavior test that failed before its corresponding code change.
5. **Review** — Reviewed changed modules against each ticket’s allowed file scope. The inventory review caught duplicate product lines as a potential oversell path. Ticket verification recorded checksums and left the original `data/db.json` unchanged; the seed data was anonymized later for public release.
6. **Release** — Anonymized the demo seed data and shop details, disabled admin export unless an environment key is configured, and added setup instructions and a dependency lockfile. This is a runnable release, not a hosted service.
7. **Observe** — Started temporary copies on local ports and verified HTTP behavior for invoice reconciliation, order filters, settlement validation, last-unit sales, and cancellation. Temporary servers were stopped after each check.
8. **Automate** — Added a GitHub Actions workflow to run the Node test suite on pushes and pull requests.

## Models and reasoning discipline

- **Model used:** Codex based on GPT-6 for repository inspection, test design, implementation, and review.
- **Reasoning effort:** The session did not expose a selectable or reportable effort setting. This pack does not invent one; work was constrained with small scoped changes, characterization tests, expected-behavior tests, and observed command/API results.
- **Tool fit:** Local shell for source edits and tests; GitHub connector/browser for repository publication; Node's built-in test runner for verification. No additional model or dependency was used for code changes.

## Verification summary

- `node --test`: 17 passed, 0 failed at final verification.
- Temporary app API checks confirmed corrected behavior and were run against a disposable project copy.
- The release seed dataset contains anonymized demo records.
- Temporary servers and project copies were removed after checks.

## Reproduce

```powershell
npm ci
npm test
npm start
```


