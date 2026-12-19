# ShopLedger Codex Evidence Pack

## Project

ShopLedger is a Node.js and Express point-of-sale demo covering inventory, orders, GST invoices, customer Khata credit, settlements, and reports. This pack summarizes work recorded in the available Codex conversation and repository. It is an activity summary, not a verbatim export of the complete chat or private model telemetry.

## Conversation and work log

The chat UI does not expose message timestamps for the complete conversation. The sequence below follows the visible conversation order. It records user requests and outcomes without inventing missing metadata.

| Sequence | User request | Work and evidence |
| --- | --- | --- |
| 1 | Read-only explanation of the undocumented app, risks, checkout/invoice math, plus architecture SVG | Inspected app structure and described order flow and calculations; generated docs/architecture.svg after verifying module names. |
| 2 | Contributor guide | Added repository-specific AGENTS.md with project structure, commands, style, tests, and contribution notes. |
| 3 | Invoice/GST mismatch characterization, then fix | Added in-memory node:test cases pinning current invoice behavior and comparisons to pricing; then aligned invoice figures to checkout behavior. |
| 4 | Order sorting/filter and Khata settlement characterization, then fix | Added in-memory tests for DD/MM/YYYY date handling and numeric/string/invalid settlement amounts; then corrected date ordering/filtering and settlement validation. |
| 5 | Last sellable unit and cancellation restock characterization, then fix | Added inventory and cancellation tests using in-memory records; then corrected exact-stock checks and one-time restocking. |
| 6 | GitHub project description and contest submission guidance | Prepared a concise repository description and explained public repo, evidence pack, and runnable project submission components. |
| 7 | Publish project to GitHub | After user authorization, uploaded the prepared sanitized project to Arish931/shopledger-codex-challenge. The public main branch was verified with 11 commits, source directories, documentation, tests, and GitHub Actions workflow. |
| 8 | Provide live/runnable link | Confirmed no hosted live service. Shared the GitHub source archive and local run instructions (npm ci, npm start, then http://localhost:3000). A GitHub Release or hosted deployment was not completed. |
| 9 | Generate this evidence pack | Expanded the pack with the visible project timeline, lifecycle stages, tools, and telemetry limits. |

## Eight lifecycle stages

1. **Understand** — Mapped the Express app and focused on checkout/invoice GST, order date handling, Khata settlement balances, stock boundaries, and cancellation.
2. **Plan** — Used characterization-first workflows: record current behavior, add expected-behavior tests, then limit edits to ticket-scoped modules.
3. **Build** — Corrected invoice figures, order sorting/date filtering, settlement validation, exact remaining-stock sales, and cancellation restocking. Implementation work was kept within the requested modules.
4. **Test** — Used Node's built-in node:test and node:assert with in-memory fixtures for ticket tests. The recorded final suite result was 17 passing tests. Tests avoided data/db.json.
5. **Review** — Checked ticket file scopes and identified duplicate product lines as a stock reservation edge case. Checksums were used during ticket verification to protect the seed database and lockfile.
6. **Release** — Prepared a sanitized demo dataset, contributor guide, setup documentation, and public GitHub repository with commit history. No hosted URL is configured.
7. **Observe** — Ticket work included verification in temporary project copies and local HTTP checks; the original database was not intended to be mutated.
8. **Automate** — Added .github/workflows/tests.yml to run the Node test suite on pushes and pull requests.

## Codex capabilities and tools used

- Repository reading and code navigation to inspect routes, libraries, configuration, and documentation.
- Scoped file editing for tests, bug fixes, AGENTS.md, the architecture diagram, and this pack.
- Terminal commands for Git history/status and node --test verification; disposable local app copies/ports were used during ticket verification.
- GitHub browser interaction to upload files and verify the public repository and commit history.
- Test design using Node's native test and assertion modules; no new test dependency was added.

## Model, effort, time, and token record

- **Model family available in this session context:** Codex based on GPT-6. The interface does not provide a trustworthy per-message model trace for this conversation.
- **Reasoning effort:** Per-turn effort settings are not exposed here; no values are guessed.
- **Token usage:** Exact prompt, completion, and total token counts are unavailable from the chat context and are not estimated.
- **Timestamps:** Full message timestamps are unavailable. GitHub activity has its own commit timestamps; those should be read from repository history rather than assigned to individual chat turns.
- **Response transcript:** This file summarizes known exchanges and outcomes. It does not claim to contain every assistant message verbatim; a full transcript export would be needed for that.

## Reproduce and verify

Requires Node.js 18 or newer:

    npm ci
    node --test
    npm start

The app listens on port 3000 by default. data/db.json is a local demo store and the app writes to it during use; retain a copy before experimenting. GitHub Actions runs tests on repository changes.

## Published project

- Repository: https://github.com/Arish931/shopledger-codex-challenge
- Source archive: https://github.com/Arish931/shopledger-codex-challenge/archive/refs/heads/main.zip
- Hosted live app: not deployed.
