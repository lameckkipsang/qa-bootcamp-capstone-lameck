import { test, expect } from '@playwright/test';

const API_BASE = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

type PaginatedProductsResponse = {
  current_page?: number;
  last_page?: number;
  data?: Array<{
    id?: string | number;
    name?: string;
    price?: number | string;
  }>;
};

test('S12: Sort carries on across pages (added in Day 20)', async ({ request }) => {
  const page1Response = await request.get(`${API_BASE}/products`, {
    params: { sort: 'price,asc', page: 1 },
  });
  expect(page1Response.status()).toBe(200);

  const page1Body = (await page1Response.json()) as PaginatedProductsResponse;
  const page1Items = Array.isArray(page1Body?.data) ? page1Body.data : [];
  expect(page1Items.length).toBeGreaterThan(0);

  const lastPage = typeof page1Body.last_page === 'number' && page1Body.last_page > 0
    ? page1Body.last_page
    : 1;

  test.skip(lastPage < 2, 'Live API returned fewer than 2 pages for price,asc sorting');

  const page2Response = await request.get(`${API_BASE}/products`, {
    params: { sort: 'price,asc', page: 2 },
  });
  expect(page2Response.status()).toBe(200);

  const page2Body = (await page2Response.json()) as PaginatedProductsResponse;
  const page2Items = Array.isArray(page2Body?.data) ? page2Body.data : [];
  expect(page2Items.length).toBeGreaterThan(0);

  const page1Prices = page1Items.map((item) => Number(item.price));
  const page2Prices = page2Items.map((item) => Number(item.price));

  for (let i = 1; i < page1Prices.length; i++) {
    expect(page1Prices[i]).toBeGreaterThanOrEqual(page1Prices[i - 1]);
  }
  for (let i = 1; i < page2Prices.length; i++) {
    expect(page2Prices[i]).toBeGreaterThanOrEqual(page2Prices[i - 1]);
  }

  const lastPriceOnPage1 = page1Prices[page1Prices.length - 1];
  const firstPriceOnPage2 = page2Prices[0];
  expect(firstPriceOnPage2).toBeGreaterThanOrEqual(lastPriceOnPage1);
});