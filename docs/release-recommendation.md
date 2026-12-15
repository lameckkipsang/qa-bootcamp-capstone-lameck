# Release Recommendation

**Recommendation:** Ship with known risks, provided the live site matches release 2.4.

## Release Criteria Comparison

I compared my results with the release criteria in my [test plan](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/docs/test-plan.md). The core product discovery paths are covered. Exact name search, boundary price ranges, category filtering, combined filters and the smoke check all passed on Chromium and in [CI](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/actions). The criteria are not fully met though. The plan asks for the top risk scenarios S01 to S06 and S08 to S14 to pass and I automated S01, S05, S08, S11, S12 and S14. S10 is a partial pass, S09 still needs an answer from the product owner and the other scenarios were not run in this batch. The high-impact scenarios S11 (name sorting in both directions) and S12 (cross-page price sorting, added as an automated API test in Day 20 during this push) were previously not run or automated in the initial batch. Both are now automated and passed in a local full-suite run on Chromium (7 tests passed in 12.3s). The latest GitHub Actions run (#17, commit 6f167fe) finished with a success status in 39s, but I have not yet checked its logs to confirm that S11 and S12 were part of it, so I am not counting them as confirmed in CI. S11 reads only the first page of results, so it confirms name order on that page and not across all pages. S12 checks price order on page 1, on page 2 and across the break between them, in ascending order only, so it does not cover every page or descending order. That gap is why I am recommending ship with known risks rather than a clean ship.

## What I Tested and Found

I automated Playwright tests for [S01](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/s01-search-exact-name.spec.ts), [S05](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/s05-price-range-boundary.spec.ts), [S08](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/s08-category-filter.spec.ts), [S14](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/s14-combined-filters.spec.ts) and the [smoke test](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/smoke.spec.ts). Together they cover exact name search, price boundaries, category filters, combined search with category and price filters and basic smoke navigation. I ran them locally on Chromium, verified them in a fresh clone run and confirmed they passed in GitHub Actions [CI run #9](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/actions) on commit 827a173. I also ran manual spot checks on S10 (page 1 of 6 for price sorting) and S27 (price sort on search results) as tracked in my [test plan](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/docs/test-plan.md) and I logged no open defects in my [defect report](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/docs/defects.md).

I also added the [S12 cross-page sort test](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/s12-sort-across-pages.spec.ts) as an automated API test in Day 20 during this push. It requests `sort=price,asc` for page 1 and page 2, checks that prices never go down within each page and checks that the first price on page 2 is not below the last price on page 1.

I also added the [S11 sort by name test](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/s11-sort-by-name.spec.ts). It passed for both `sort=name,asc` and `sort=name,desc` and checks the first page of results only.

I then ran the full suite locally on Chromium with `npx playwright test`. All 7 tests passed in 12.3s: S01, S05, S08, S11, S12, S14 and the smoke test. After the Day 20 changes, the latest GitHub Actions run, [CI run #17](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/actions) on commit 6f167fe, finished with a success status in 39s. I have not yet checked the run logs for the list of tests it executed, so I am not claiming that S11 and S12 are confirmed in CI.

## What I Did Not Test and Remaining Risks

I did not check price sorting across the later pages or in descending order across the full catalogue for S10. I also did not check alphabetical name sorting on search results for S27. Cart and checkout flows were outside the scope of my plan, so I have no evidence about them either way. The biggest remaining risk is that sorting may only hold on the first pages in the cases I have not checked. S12 passed for ascending price sorting across the page 1 to page 2 break only, S11 name sorting was only checked on page 1, and later pages and descending price order across the full catalogue are still unchecked. A shopper who moves to a later page or sorts a larger result set could still see products in the wrong order even though search and filtering work well.

## What Would Change My Mind

I would move this recommendation to hold if any of these happen:

- A defect appears when I check sorting across all pages or in descending order
- A CI run fails on the automated checks
- The live site turns out not to match release 2.4
- A product owner answer contradicts one of my high impact assumptions
- Stakeholders decide that cart and checkout must be verified before release

I would move it to a full ship once S10 and S27 are checked in full and the remaining scenarios in my release criteria have passed.