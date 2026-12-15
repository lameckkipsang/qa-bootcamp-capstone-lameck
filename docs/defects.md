# Open Defects

## DEF-001: Inconsistent product count for "hammer" search across runs (6 vs 7 vs 6 products)

**Status:** Open

**Classification:** Functional and data consistency issue. The root cause is unconfirmed. It could be live catalogue changes, search or indexing behavior or how the query string is handled.

**Severity / Priority:** Medium / Medium

**Scenario / Environment:** S27 on the live Toolshop site at https://practicesoftwaretesting.com

**Run history and dates:**

* Day 18 check: 6 products came back for "hammer".
* Day 19 check: 7 products came back for "hammer", including Sledgehammer. With Price High to Low ordering, the visible cards showed $20.14, $18.63 and $17.75.
* Repeat check on December 15, 2026: 6 products came back for "hammer". The results heading showed 'hammer '.

**Steps to reproduce:** Open https://practicesoftwaretesting.com, search for "hammer" in the search box and compare the reported product count across separate runs.

**Expected vs actual:** I expected a consistent count and a matching product set across runs unless a confirmed catalogue change had happened. What I actually saw was 6 products on Day 18, 7 on Day 19 and 6 again on December 15, 2026 with no confirmed cause.

**Evidence:** Browser screenshots and run notes are recorded in Notion under Building Remaining Test Cases and Defects Report for Day 18, Day 19 and December 15, 2026.

---

## Confidence Statement

I am moderately confident in this release. The core paths I automated all passed: search, boundary price ranges, category filtering, combined filters and the smoke checks. They passed in local Chromium runs, in a fresh clone check and in GitHub Actions CI run #9 on commit 827a173.

My confidence is limited by three things: what I only checked by hand, what was outside scope and the open defect DEF-001. In that defect the "hammer" search count moved from 6 products on Day 18 to 7 on Day 19 and back to 6 on December 15, 2026 and the cause is still unconfirmed.

For S10, I only looked at page 1 of 6 for price sorting. I have not seen the order hold across later pages or in descending order across the whole catalogue.

For S27, I only checked the price sort on search results, so alphabetical name sorting is still unchecked. The unconfirmed 6 vs 7 vs 6 count fluctuation also means I can't be fully confident in live search count consistency until I confirm why the count changes across runs.

I also did not test the cart or checkout flows because they were outside the scope of this plan.