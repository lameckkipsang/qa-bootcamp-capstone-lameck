# AI Usage Log: Release 2.4 Search, Filter and Sort

This log records how AI was used during the Day 18 and Day 19 capstone analysis, test planning and manual execution for Toolshop Release 2.4 search, filter and sort. For tasks where AI was not used first or where drafting came before AI review, each entry reflects that exact workflow.

## Entries

### 1. Product Owner Questions Refinement and Trimming

**Context / Task:** Refining questions for the Product Owner covering search, category and price filters, sorting and results or quality such as 401 console errors, pagination, timing and result counts.

**How AI was used:** Reviewed a draft question set after initial exploration and helped tighten scope and wording.

**Accepted / Kept:** Organized the questions into four clear sections: Search; Category and price filters; Sort; and Results and quality. Kept specific observations such as the price slider vs label mismatch, extra UI controls for brand, eco-friendly and CO2 rating and 401 console errors.

**Adjusted / Pushed back on:** Trimmed lower value or out of scope questions so the final list stayed at 17 focused and actionable questions rather than expanding unnecessarily.

**Takeaway:** Flagged the importance of ensuring every retained PO question maps to an explicit assumption in the test plan and keeping the 401 check scoped to identifying which request triggers it rather than drifting into authentication testing.

---

### 2. Ranked Risk Table Review

**Context / Task:** Ranking risks for Release 2.4 search, filter and sort using Low, Medium and High likelihood and impact ratings, ordered from highest risk to lowest.

**How AI was used:** Drafted the initial risk table and structure independently before asking AI to review ordering logic, rating consistency and testability.

**Accepted / Kept:** Kept the 15 row structure ordered by risk, with multi filter combinations, search behavior, price boundaries, category and subcategory handling, cross page sorting and UI vs API parity prioritized near the top, and extra UI controls and 401 console errors rated High likelihood and Low impact near the bottom.

**Adjusted / Pushed back on:** Kept the test idea for the out of brief UI controls for CO2 sort, eco-friendly and brand filters focused strictly on verifying sensible behavior and non interference with in scope search, sort and price controls.

**Takeaway:** Highlighted keeping test ideas strictly focused on observable system behavior while treating PO scope confirmation separately, and checking likelihood and impact alignment on UI vs API parity.

---

### 3. Scope, Exclusions and Assumptions Alignment

**Context / Task:** Defining in scope behaviors, exclusions and 1 to 1 assumptions for all 17 PO questions ahead of `docs/test-plan.md`.

**How AI was used:** Drafted the initial scope, exclusions and assumptions first and then used AI to check alignment across PO questions, assumptions, scope boundaries and exclusions.

**Accepted / Kept:** Kept all 17 PO assumptions, dynamic data rules with no hard coded IDs or counts, read only live environment guardrails and explicit exclusions for out of scope features, load testing and mutating API calls.

**Adjusted / Pushed back on:** Kept the 401 check explicitly limited to noting which request returns the error during normal browsing without turning it into auth testing, and kept page size expectations dynamic based on the API response. The Assumptions table in the final plan has 21 items. The first 17 map one to one to the PO questions, and items 18 to 21 (invalid or unusual input, equal price tie break, mobile and accessibility, and maximum search length) were added afterwards to cover gaps found during review.

**Takeaway:** Reinforced keeping the boundary between a quick 401 request note and full authentication testing explicit across both Scope and Exclusions so scope creep does not happen during execution.

---

### 4. Test Plan Gap and Consistency Review

**Context / Task:** Reviewing the full seven section test plan covering Scope, Exclusions, Assumptions, Risks, Scenarios, Test data and environment and Release criteria across 27 scenarios from S01 to S27.

**How AI was used:** Wrote the test plan sections and scenarios first and then asked AI to review the draft for gaps, traceability and release decision alignment and produce an updated version.

**Accepted / Kept:** Kept all 27 scenarios from S01 to S27, runtime dynamic test data sourcing from the API, Playwright with TypeScript on Chromium using read only requests and Ship, Ship with known risks and Hold criteria.

**Adjusted / Pushed back on:** Added an explicit assumption for invalid or unusual input so error free handling of empty, long, special character or out of range inputs is formally tracked in Assumptions. Aligned the top risk Ship criteria with explicit scenario IDs from S01 to S06 and S08 to S14, and noted that S09 depends on a PO answer and must be confirmed before it can count as a pass.

**Takeaway:** Pointed out the subtle mismatch between referring to top five risks in the Ship criteria while listing boundary and UI vs API items in the Hold criteria, prompting tighter scenario ID alignment before committing `docs/test-plan.md`.

---

### 5. Manual Run Results and Release Criteria Alignment (S10 and S27)

**Context / Task:** Logging manual execution results for S10 (sort by price in both directions) and S27 (sorting search results in the UI) in `docs/test-plan.md`, alongside adding Playwright specs for S05 and S08.

**How AI was used:** Ran the browser and DevTools Network checks directly on the links first, then used AI to structure the Manual Run Results table, rewrite the wording in first person and format prices to two decimal places.

**Accepted / Kept:** Recorded exact product names, prices (3.55, 3.95 and 4.65 ascending; 178.20, 172.52 and 125.23 descending; $20.14, $18.63 and $17.75 for hammer search results) and response timing (384 ms on descending), while keeping S09 flagged for Product Owner confirmation in the Release criteria.

**Adjusted / Pushed back on:** Reviewed the draft statuses with AI and recorded S10 and S27 as Partial pass, with explicit limits matching what I verified (page 1 only for S10 and price sort only for S27). I also pointed the 401 console error note to S20 and referenced captures stored in Notion rather than session image names.

**Takeaway:** Keeping manual test statuses strictly scoped to what was actually checked prevents overclaiming coverage and keeps evidence references clear for reviewers.

---

### 6. Verification Commands, Pagination Checks and Notion Submission Notes

**Context / Task:** Capturing API and UI evidence for S01, S05, S10 and S27, checking pagination metadata in the `/products` response and organizing the Notion submission notes.

**How AI was used:** Used AI to generate browser launch commands for S01, S05, S10 and S27 and help organize the Notion submission notes, while checking the responses and pagination metadata myself.

**Accepted / Kept:** Opened the target links in the browser with Chrome DevTools Network captures and checked the JSON pagination fields (from 1, to 9, last_page 6, total 50) directly in the response.

**Adjusted / Pushed back on:** Confirmed from the pagination metadata that my initial S10 checks covered page 1 of 6 rather than the last page and kept the Notion notes in plain first person without code blocks, long dashes or Oxford commas.

**Takeaway:** Checking the pagination metadata directly in the JSON response confirmed why S10 stayed marked as page 1 only until page 6 is checked.