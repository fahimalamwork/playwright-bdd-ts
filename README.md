# playwright-bdd-ts

End-to-end test framework built on **Playwright + TypeScript + Cucumber-JS**, using the Page Object Model with multi-browser, parallel execution and a GitHub Actions matrix.

Tests run against [saucedemo.com](https://www.saucedemo.com) so the suite is fully reproducible — clone, install, run.

## Why this exists

I've spent several years building hybrid Playwright BDD frameworks for enterprise teams. This repo distills the patterns I keep coming back to:

- **Gherkin features** that product owners can read, backed by typed step definitions
- **POM** for stable, reusable UI access
- **One World per scenario** so tests stay isolated and parallel-safe
- **Multi-browser matrix** (Chromium / Firefox / WebKit) wired through one env var
- **Auto-attached screenshots** on failure for fast triage

## Stack

| Layer | Choice |
|---|---|
| Browser driver | Playwright `^1.49` |
| Test runner | `@cucumber/cucumber` `^11` |
| Language | TypeScript `^5.6` |
| Assertions | `node:assert/strict` |
| CI | GitHub Actions, browser matrix |

## Repo layout

```
.
├── features/                 # Gherkin scenarios
├── src/
│   ├── pages/                # Page Objects (Base, Login, Inventory, Cart)
│   ├── steps/                # Step definitions
│   └── support/world.ts      # Per-scenario browser + page lifecycle
├── .github/workflows/ci.yml  # Cross-browser CI
├── cucumber.js               # Runner config + reporters
└── tsconfig.json
```

## Run it

```bash
npm install               # also pulls Playwright browsers via postinstall
npm test                  # full suite, headless, Chromium
npm run test:parallel     # 4 workers
npm run test:firefox      # switch browser
npm run test:headed       # watch it run locally
```

Reports land in `reports/cucumber-report.html` and `reports/cucumber-report.json`.

## Design notes

**One browser per scenario, not per feature.** Each scenario gets a fresh `BrowserContext` from `Before`, so cookies and storage never leak across tests. The cost is launch overhead — mitigated by running scenarios in parallel.

**Step definitions hold no state.** All state lives on `TestWorld`, which is recreated per scenario. Steps look up Page Objects on demand instead of caching them, which keeps them composable across features.

**Screenshots on failure.** The `After` hook attaches a full-page PNG to the Cucumber report whenever a scenario fails — the artifact ships out of CI so you can debug from the run page.

## What I'd add next

- Allure reporter for richer trend analysis
- API setup steps via Playwright's request fixture (seed data without UI clicks)
- Visual regression snapshots for stable pages
- A `tags` strategy for `@smoke` / `@regression` / `@flaky` slicing

---

Built by [Fahim Alam](https://github.com/fahimalamwork) — Senior QA / SDET, NYC.
