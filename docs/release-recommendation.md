# Release Recommendation

**Recommendation:** Ship with known risks, provided the live site matches release 2.4.

## Release Criteria Comparison

I compared my results with the release criteria in my [test plan](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/docs/test-plan.md). The core product discovery paths are covered. Exact name search, boundary price ranges, category filtering, combined filters and the smoke check all passed on Chromium and in [CI](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/actions). The criteria are not fully met though. The plan asks for the top risk scenarios S01 to S06 and S08 to S14 to pass and I only automated S01, S05, S08 and S14. S10 is a partial pass, S09 still needs an answer from the product owner and the other scenarios were not run in this batch. That gap is why I am recommending ship with known risks rather than a clean ship.

## What I Tested and Found

I automated Playwright tests for [S01](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/s01-search-exact-name.spec.ts), [S05](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/s05-price-range-boundary.spec.ts), [S08](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/s08-category-filter.spec.ts), [S14](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/s14-combined-filters.spec.ts) and the [smoke test](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/tests/smoke.spec.ts). Together they cover exact name search, price boundaries, category filters, combined search with category and price filters and basic smoke navigation. I ran them locally on Chromium, verified them in a fresh clone run and confirmed they passed in GitHub Actions [CI run #9](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/actions) on commit 827a173. I also ran manual spot checks on S10 (page 1 of 6 for price sorting) and S27 (price sort on search results) as tracked in my [test plan](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/docs/test-plan.md) and I logged no open defects in my [defect report](https://github.com/lameckkipsang/qa-bootcamp-capstone-lameck/blob/main/docs/defects.md).

## What I Did Not Test and Remaining Risks

I did not check price sorting across the later pages or in descending order across the full catalogue for S10. I also did not check alphabetical name sorting on search results for S27. Cart and checkout flows were outside the scope of my plan, so I have no evidence about them either way. The biggest remaining risk is that sorting only holds on the first page. A shopper who moves to a later page or sorts a larger result set could see products in the wrong order even though search and filtering work well.

## What Would Change My Mind

I would move this recommendation to hold if any of these happen:

- A defect appears when I check sorting across all pages or in descending order
- A CI run fails on the automated checks
- The live site turns out not to match release 2.4
- A product owner answer contradicts one of my high impact assumptions
- Stakeholders decide that cart and checkout must be verified before release

I would move it to a full ship once S10 and S27 are checked in full and the remaining scenarios in my release criteria have passed.