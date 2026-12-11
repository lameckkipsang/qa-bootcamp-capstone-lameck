# Toolshop Capstone Test Suite

This repository contains the Playwright UI and API test suite, the verification setup and the documentation for the Toolshop capstone project.

## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

1. Clone the repository and enter the project folder:

   ```bash
   git clone https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck.git
   cd qa-bootcamp-capstone-lameck
   ```

2. Install the dependencies and the Chromium browser for Playwright:

   ```bash
   npm install && npx playwright install chromium
   ```

3. Copy `.env.example` to `.env`, verify the API connection with `npm run check` and run the Playwright test suite:

   ```bash
   cp .env.example .env && npm run check && npx playwright test
   ```

   The `cp` command works in Git Bash and Unix shells. In Windows Command Prompt, use `copy .env.example .env` instead and run the other two commands separately.

**Warning:** Never commit `.env`. Keep environment variables and secrets in `.env`, which is ignored through `.gitignore`.

## Coverage

### What the suite covers

- Automated Playwright checks for S01, S05, S08, S14 and the smoke test. Together they cover search, boundary price ranges, category filtering, combined filters and a basic smoke check. They passed in local Chromium runs, in a fresh clone check and in GitHub Actions CI run #9 on commit 827a173.
- Manual spot checks for S10 (page 1 of 6 for price sorting) and S27 (price sort on search results).

### What the suite does not cover

- Price sorting across the later pages and descending order across the full catalogue (S10).
- Alphabetical name sorting on search results (S27).
- Cart and checkout flows, which were outside the scope of the test plan.

## Known defects and expected failures

No formal defects or expected failures were logged for this release. See `docs/defects.md` for the full confidence statement and coverage limits, and `docs/test-plan.md` for the status of every scenario.

## Project structure

| Path | Purpose |
| --- | --- |
| `tests/s01-search-exact-name.spec.ts` | S01: search by exact product name |
| `tests/s05-price-range-boundary.spec.ts` | S05: price range includes the boundary prices |
| `tests/s08-category-filter.spec.ts` | S08: category filter returns only that category |
| `tests/s14-combined-filters.spec.ts` | S14: search with category and price range |
| `tests/smoke.spec.ts` | Smoke check |
| `tests/pages/catalogue.page.ts` | Page object for the catalogue page |
| `scripts/` | Setup and environment verification scripts (`check.ts`, run through `npm run check`) |
| `docs/test-plan.md` | The test plan, tracking automated, manual and later batch scenarios |
| `docs/defects.md` | The defect log and release confidence assessment |

## Scripts

- `npm run check`: verifies the `.env` configuration and the connection to the Toolshop API (`/products`).
- `npm test`: runs the Playwright test suite in `tests/`.