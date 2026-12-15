# Test Plan: Release 2.4 Product Search, Filter and Sort
 
## Scope
 
I'm testing how a shopper finds products on the Toolshop site, through both the UI and the API:
 
- Searching for a product by name
- Filtering by category, including parent categories and their subcategories
- Filtering by price range, including the exact boundary prices and a range where the lowest price is above the highest
- Sorting by name and by price in both directions
- Using search, category, price range and sort together
- Moving between pages while a search, filter or sort is active
- The result count and the searched text shown on the page
- Empty results and odd input in the search box
- Whether the UI and the API agree for the same input
- How long a single search, filter or sort takes
- A short note on which request returns the 401 errors I saw in the console. This is a note only, not authentication testing
 
## Exclusions
 
| Left out | Why |
| --- | --- |
| Brand filter, eco friendly filter and CO2 rating sort (beyond a light check) | The brief doesn't mention them and I don't know if they ship in this release. I'll only check that they don't break the controls the brief does cover. |
| Cart, checkout, login, authentication and the product detail page | None of it is part of search, filter or sort, and I only have three days. I'll just note which request returns the 401 errors. |
| Creating, editing or deleting products and categories through the API | The brief says I can't change the product, and these calls would alter shared data. |
| Load and stress testing | I'm working on the live site and heavy traffic could affect other people. I'll time single actions only. |
| Rental products filter | The brief doesn't mention it, and it isn't how shoppers usually look for things to buy. |
| Other browsers and mobile layouts | I'll use one desktop browser so I can finish the main checks properly in the time I have. |
| Accessibility and visual design | They matter, but they aren't what the product owner asked for in this release. |
| The HTTP QUERY versions of the endpoints | The brief doesn't mention them, and the normal GET calls cover the same behaviour. |
 
## Assumptions
 
These are my working assumptions and where each one stands after checking the product owner's answers. Where an answer settled a question, the source points to the product owner's answers. Where the answer was "not decided", I kept an explicit assumption.
 
| Question | What I'm assuming | Source |
| --- | --- | --- |
| 1 Search fields | Search looks at the product name and matches substrings anywhere in the name. | API documentation and product owner's answers |
| 2 Partial words | A part of a word matches anywhere in a product name, so Ham finds Hammer. | Product owner's answers |
| 3 Capital letters | Capital letters don't matter, so hammer and HAMMER give the same products. | Product owner's answers |
| 4 No matches | The page shows a clear message instead of a blank page or an error, and the API returns an empty list. | Product owner's answers and brief |
| 5 Parent categories | Picking a parent category also shows the products from its subcategories. | Working assumption (not in PO answers) |
| 6 Price limits | Both ends of a price range are included, so a product priced at the lowest or highest limit matches. | Product owner's answers |
| 7 Inverted range | The page never shows a server error. It shows either no products or a clear message. | Working assumption |
| 8 Slider range | The slider covers every price a shopper could see in the catalogue. | Working assumption |
| 9 Combining filters | Search, category and price all apply together in the combined filter flow. In the UI, the card checks verify search and price directly and confirm the filtered product stays visible, because cards don't display a category label. | Product owner's answers |
| 10 Extra controls | Brand, eco friendly and CO2 rating aren't part of this release and only get a light check. | Working assumption |
| 11 Default order | The order before any sort isn't defined, so I'll only check that it stays the same when the page loads again. | Working assumption |
| 12 Sort and paging | The chosen sort stays in place when the shopper changes page or adds a filter. | Working assumption |
| 13 Sort range | Sorting applies across all matching results, not only the visible page. | Product owner's answers |
| 14 Page size | The page size is whatever the API reports, and it can change with the catalogue. Asking for a page past the last one never gives a server error. | Working assumption |
| 15 Quick | A search, filter or sort result should appear within about two seconds under normal conditions. | Product owner's answers |
| 16 Count and heading | The page always shows how many products matched and what was searched for. | Working assumption |
| 17 The 401 errors | They come from background calls for guests and don't affect search or filter requests. I'll confirm which request returns them. | Working assumption |
| 18 Invalid or unusual input | Leading and trailing spaces are ignored, and special characters are treated as plain text without breaking the page. An empty search shows the full catalogue. | Product owner's answers |
| 19 Equal price tie break | When two products share the same price, their relative order doesn't cause a sort failure as long as price order holds. | Working assumption (PO answer: not decided) |
| 20 Mobile and accessibility | Mobile layout and accessibility checks are outside this release's scope. | Working assumption (PO answer: not decided for this release) |
| 21 Max search length | Very long search strings don't cause a server or technical error. | Working assumption (PO answer: not decided) |
 
## Risks
 
| Rank | Risk | Likelihood | Impact | Why it matters | How I would test it |
| --- | --- | --- | --- | --- | --- |
| 1 | Search, category and price filters used together drop one of the conditions | Medium | High | Shoppers narrow results with several filters all the time, and a dropped one shows wrong products with no warning | Combine a search term with a category and a price range, then compare the UI with the API |
| 2 | Search misses valid products or returns the wrong ones, including partial words and different capital letters | Medium | High | If a shopper can't find a product, they can't buy it | Search for a known product by its full name and by part of its name in lower and upper case, in both the UI and the API |
| 3 | The price filter leaves out products that are in range or mishandles the boundary prices | Medium | High | Shoppers buying to a budget could miss products they would have wanted | Use ranges whose limits equal real product prices and check those products appear |
| 4 | The category filter misses products or treats parent categories and subcategories inconsistently | Medium | High | Someone browsing a whole department could miss most of what's in it | Pick a category that has subcategories, then compare the UI with the API using the same category id from the categories endpoint |
| 5 | Sorting only reorders the products on the current page | Medium | High | The cheapest product could be sitting on a later page where nobody sees it | Sort by price across several pages and check the order carries on across the page breaks |
| 6 | The UI and the API return different results for the same input | Low | High | Shoppers and anything built on the API would see different products | Run the same search and filter in both and compare the names and the order |
| 7 | Paging repeats products, drops them or loses the active filter or sort | Medium | Medium | A shopper moving past page one could see duplicates or lose their view | Read every page of one filtered result and check nothing repeats and nothing is missing |
| 8 | The sort order is wrong inside a page | Medium | Medium | Prices sorted as text would put 100 before 20, and names could come out in the wrong order | Sort by name and by price in both directions and check each order |
| 9 | A search with no matches shows an error or a blank page | Medium | Medium | The shopper can't tell if the site is broken or the product just doesn't exist | Search for a nonsense word and check for a clear message and no error |
| 10 | Search, filter or sort responses are slow | Medium | Medium | Slow results make shoppers leave, and the brief asks for quick results | Time several actions and compare them with the two second target from the product owner |
| 11 | The result count or the searched text is missing or wrong | Low | Medium | An unclear page is hard to trust | Compare the number on the page with the products across every page and check the search text is shown |
| 12 | Special characters or very long text in the search box cause an error | Low | Medium | Unexpected input could break the page | Search for quotes and percent signs and for a very long string, and check the page stays stable |
| 13 | A price range with the lowest above the highest causes an error or odd results | Medium | Low | It's an easy mistake for a shopper to make, but the harm is small | Set the lowest price above the highest and see what the UI and the API do |
| 14 | Controls that aren't in the brief (CO2 rating sort and the eco friendly and brand filters) confuse shoppers or add untested scope | High | Low | They're in the UI today and the brief doesn't cover them | Use each one alone and with a search, and check it behaves sensibly and doesn't break the name sort or the price filter |
| 15 | The 401 console errors affect search or filter requests or hide a real failure | High | Low | I saw them while browsing and I don't know the cause yet | Watch the console during each action and note which request returns the 401 |
 
## Scenarios
 
Every expected result comes from the brief, the API documentation, the product owner's answers or one of my working assumptions above. None of them come from running the system and copying what it returns. Today's automation batch is ordered riskiest first across S14, S01, S05 and S08. S10 and S27 are high on the risk list too, but I've kept them manual for now (see Manual Run Results below).
 
| ID | Scenario | Steps | Expected result | Source | UI or API | Automate | Execution Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S14 | Search with category and price range in the UI | Search for a term, then add a category and a price range in the filters panel | Every product card shown matches the search term and price range (inclusive bounds and combined filter rules). Limitation: catalogue cards show name and price without a category label, so the UI test checks the target product remains visible with the category filter applied, rather than reading a category label off each card | Product owner's answers and the brief | UI | Yes (1st) | Automated |
| S01 | Search by exact product name | Take a product name from the product list, then search for that exact name | The results include that product, and every name returned contains the search text | API documentation and product owner's answers | API | Yes (2nd) | Automated |
| S05 | Price range includes the boundary prices | Take a product price from the API, then filter with the lowest value equal to that price, then with the highest value equal to that price | The product shows up in both results | Product owner's answers and API documentation | API | Yes (3rd) | Automated |
| S08 | Category filter returns only that category | Take a category id from the category list, then filter the product list by it | Every product returned belongs to that category | The brief and API documentation | API | Yes (4th) | Automated |
| S10 | Sort by price in both directions | Call the product list sorted by price ascending, then descending | Prices never go down in ascending order and never go up in descending order across all results | The brief, API documentation and product owner's answers | API | No (manual) | Manual |
| S27 | Sorting works on search results in the UI | Search for a term in the UI, then sort by price low to high and by name A to Z | The products found appear in the chosen order | The brief and product owner's answers | UI | No (manual) | Manual |
| S02 | Search by part of a name in different capital letters | Take the first four letters of a product name from the API, then search in lower case, then in upper case | Both searches return the same products, and every name contains the text ignoring capital letters | Product owner's answers | API | No (later batch) | Skipped |
| S03 | The UI search agrees with the API search | Search for one term in the UI, then call the search endpoint with the same term | The UI and the API show the same product names in the same order | The brief and product owner's answers | UI and API | No (later batch) | Skipped |
| S04 | Search with no match | Search for a nonsense word in the UI and in the API | The UI shows a clear message with no error, and the API returns no products | Product owner's answers and the brief | UI and API | No (manual) | Manual |
| S06 | Price range stays inside its limits | Filter with a range built from real prices, then check every price returned | Every price is between the two limits, inclusive | Product owner's answers and the brief | API | No (later batch) | Skipped |
| S07 | Lowest price above the highest price | Set an inverted range in the UI and in the API | No server error shows up, and the result is either no products or a clear message | Working assumption | UI and API | No (manual) | Manual |
| S09 | Parent category includes its subcategories | Read the category tree, then filter by a parent category and by each of its subcategories | The parent result includes the products of its subcategories | Working assumption | API | No (waiting for PO) | Skipped |
| S11 | Sort by name in both directions | Call the product list sorted by name ascending, then descending | Names follow alphabetical order or the reverse, ignoring capital letters | The brief, API documentation and product owner's answers | API | No (later batch) | Automated (passed locally on Chromium; checks the first page of results only) |
| S12 | Sort carries on across pages | Sort by price ascending, then compare the last price on one page with the first price on the next | The order carries on across the page break, across all results | Product owner's answers | API | No (later batch) | Automated (added as an automated API test in Day 20 during this push; passed locally on Chromium; checks price ascending order within page 1 and page 2 and across the page 1 to page 2 break only) |
| S13 | Category, price range and sort together | Call the product list with a category, a price range and a sort at once | Every product matches the category and the range, and the order follows the sort | Product owner's answers and the brief | API | No (later batch) | Skipped |
| S15 | Paging repeats or drops nothing | Read every page of one filtered result | No product appears twice, and the number of products across the pages equals the total the API reports | API documentation | API | No (later batch) | Skipped |
| S16 | Page past the last page | Ask for the page after the last one | No server error shows up, and the result is either no products or a clear message | Working assumption | API | No (later batch) | Skipped |
| S17 | Result count and searched text | Search for a term in the UI, then compare the count on the page with the total from the API | The page shows the number of matching products and the text that was searched for | Working assumption | UI | No (manual) | Manual |
| S18 | Response time of single actions | Time five searches and five filter or sort actions | Each result shows up within about two seconds under normal conditions | Product owner's answers and the brief | UI and API | No (manual) | Manual |
| S19 | Special characters and very long text | Search for quotes and percent signs and for a string of 300 characters | Leading and trailing spaces are ignored, special characters are plain text and no error breaks the page | Product owner's answers and working assumption | UI and API | No (manual) | Manual |
| S20 | Which request returns the 401 | Watch the browser console while using search, filters and sort | I note which request returns the 401. This is a note, not a pass or fail. | Working assumption | UI | No (manual) | Manual |
| S21 | Extra controls don't break the controls in the brief | Use the brand, eco friendly and CO2 rating controls alone and with a search | The name sort and the price filter still work and no error shows up | Working assumption | UI | No (manual) | Manual |
| S22 | The chosen sort stays when changing page or adding a filter | In the UI, sort by price low to high, go to page two, then add a category filter | The sort option stays selected and the products are still in price order | Working assumption | UI | No (manual) | Manual |
| S23 | The price slider covers the real prices | Read the lowest and highest product prices from the API across all pages, then compare them with the slider limits | The slider minimum is not above the lowest price, and the slider maximum is not below the highest price | Working assumption | UI and API | No (manual) | Manual |
| S24 | The default order is stable | Load the product list without a sort twice and compare the order | Both loads show the same order | Working assumption | API | No (manual) | Manual |
| S25 | Search with an empty term | Press search with an empty box in the UI, and call the search endpoint with an empty q | An empty search shows the full catalogue with no server error | Product owner's answers and API documentation | UI and API | No (manual) | Manual |
| S26 | Bad values in the product list | Call the product list with a category id that doesn't exist, then with a page value of zero, then with a negative page value | No server error shows up, and each response is either no products or a clear error message | Working assumption | API | No (later batch) | Skipped |
 
## Test data and environment
 
I'm testing on the live Toolshop site at https://practicesoftwaretesting.com and its API at https://api.practicesoftwaretesting.com. The brief says the live site stands in for the release, so my recommendation only holds if the live site really matches release 2.4.
 
The catalogue changes during the week, so I won't store any product count or id. Each test gets what it needs from the API when it runs: a product name and price from the product list, category ids from the categories endpoint, and a parent category from the category tree. I build the search terms and price ranges from those values. A nonsense word and a 300 character string cover the negative cases.
 
I'll use Playwright with TypeScript on Chromium in one desktop browser. The API checks use Playwright's request support. Every call only reads data. I won't create or change anything, and the tests need no passwords or keys, so nothing sensitive goes into the repo.
 
## Release criteria
 
I'd say **ship** when the scenarios covering my top risks (S01 through S06, S08 through S14, including UI and API agreement) all pass, no input I tried shows a server error, and the UI and the API agree for the same input. S09 must be confirmed with the product owner before it can count as a pass.
 
I'd say **ship with known risks** when only medium or low impact scenarios fail. That covers things like a slow response, a missing result count or a confusing message for an inverted price range. I'd list each one as a known risk with its evidence.
 
I'd say **hold** if any one of these happens:
 
- A filter, or a combination of filters, drops one of its conditions
- Sorting only reorders the current page
- Search misses a product whose name contains the search text
- A price range leaves out a product priced exactly at a limit
- The UI and the API show different products for the same input
- Any input I tried shows a server error
- A product owner answer contradicts an assumption behind a high impact risk
 
Every recommendation depends on the live site matching release 2.4. If I can't confirm that, I'll give a conditional recommendation and say so clearly.
 
## Manual Run Results
 
Screenshots and terminal captures for these runs are kept in Notion. The Evidence column names what was checked.
 
| ID | Scenario | Status | Observation | Evidence |
| --- | --- | --- | --- | --- |
| S10 | Sort by price in both directions | Partial pass (page 1 only; last page and later pages not checked) | I ran this by hand in the browser. Both `sort=price,asc` and `sort=price,desc` returned HTTP 200 (384 ms on desc in DevTools Network). Ascending started with Washers (`3.55`), Flat-Head Wood Screws (`3.95`) and M4 Nuts (`4.65`). Descending started with Workbench with Drawers (`178.20`), Wooden Workbench (`172.52`) and Cordless Drill 20V (`125.23`). I only checked page 1, so the expected result across all results isn't confirmed yet. | Browser and terminal captures of `https://api.practicesoftwaretesting.com/products?sort=price,asc` and `https://api.practicesoftwaretesting.com/products?sort=price,desc` (stored in Notion) |
| S27 | Sorting works on search results in the UI | Partial pass (price sort only; name A to Z not checked) | I ran this by hand in the browser on `https://practicesoftwaretesting.com`. Searching `"hammer"` showed `"7 products found for 'hammer'"`, which includes Sledgehammer. An earlier check of `"hammer"` showed 6 products, so the catalogue has probably changed, but I haven't confirmed that. Selecting `Price (High - Low)` reordered the visible cards to `$20.14` (Claw Hammer with Fiberglass Handle), `$18.63` (Court Hammer) and `$17.75` (Sledgehammer). The separate 401 console errors on initial load are tracked under S20. | Browser captures of the `"hammer"` search and the `Price (High - Low)` sort on `https://practicesoftwaretesting.com` (stored in Notion) |
 