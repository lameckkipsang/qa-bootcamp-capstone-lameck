import { test, expect } from '@playwright/test';

const API_BASE = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

type ProductItem = {
  id?: string | number;
  name?: string;
};

function extractNames(body: unknown): string[] {
  const list = Array.isArray(body)
    ? body
    : body && typeof body === 'object' && Array.isArray((body as { data?: unknown }).data)
      ? (body as { data: ProductItem[] }).data
      : [];

  return list
    .map((item) => (typeof item.name === 'string' ? item.name.trim() : ''))
    .filter((name) => name.length > 0);
}

test('S11: Sort products by name ascending and descending', async ({ request }) => {
  const ascResponse = await request.get(`${API_BASE}/products`, {
    params: { sort: 'name,asc' },
  });
  expect(ascResponse.status()).toBe(200);
  const ascNames = extractNames(await ascResponse.json());
  expect(ascNames.length).toBeGreaterThan(1);

  const expectedAsc = [...ascNames].sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: 'base' })
  );
  expect(ascNames).toEqual(expectedAsc);

  const descResponse = await request.get(`${API_BASE}/products`, {
    params: { sort: 'name,desc' },
  });
  expect(descResponse.status()).toBe(200);
  const descNames = extractNames(await descResponse.json());
  expect(descNames.length).toBeGreaterThan(1);

  const expectedDesc = [...descNames].sort((a, b) =>
    b.localeCompare(a, undefined, { sensitivity: 'base' })
  );
  expect(descNames).toEqual(expectedDesc);
});