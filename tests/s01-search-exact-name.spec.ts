import { test, expect } from '@playwright/test';

const API_BASE = 'https://api.practicesoftwaretesting.com';

test('S01: Search by exact product name', async ({ request }) => {
  const listResponse = await request.get(`${API_BASE}/products`);
  expect(listResponse.status()).toBe(200);

  const listBody = await listResponse.json();
  const products: Array<{ name?: string }> = Array.isArray(listBody?.data)
    ? listBody.data
    : [];

  const target = products.find(
    (item) => typeof item.name === 'string' && item.name.trim().length > 0
  );
  test.skip(!target, 'No product name returned from /products');

  const exactName = target!.name!.trim();

  const searchResponse = await request.get(`${API_BASE}/products/search`, {
    params: { q: exactName },
  });
  expect(searchResponse.status()).toBe(200);

  const searchBody = await searchResponse.json();
  const matches: Array<{ name?: string }> = Array.isArray(searchBody?.data)
    ? searchBody.data
    : [];

  expect(matches.length).toBeGreaterThan(0);

  const lowerTerm = exactName.toLowerCase();
  const foundTarget = matches.some(
    (item) => typeof item.name === 'string' && item.name.toLowerCase().includes(lowerTerm)
  );
  expect(foundTarget).toBeTruthy();

  for (const item of matches) {
    expect(typeof item.name).toBe('string');
    expect(item.name!.toLowerCase()).toContain(lowerTerm);
  }
});