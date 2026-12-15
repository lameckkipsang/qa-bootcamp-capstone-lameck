import { test, expect } from '@playwright/test';

const API_BASE = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

type ProductItem = {
  id?: string | number;
  price?: number | string;
};

function extractProducts(body: unknown): ProductItem[] {
  if (Array.isArray(body)) {
    return body as ProductItem[];
  }
  if (body && typeof body === 'object' && Array.isArray((body as { data?: unknown }).data)) {
    return (body as { data: ProductItem[] }).data;
  }
  return [];
}

test('S05: Price range includes boundary prices', async ({ request }) => {
  const listResponse = await request.get(`${API_BASE}/products`);
  expect(listResponse.status()).toBe(200);

  const products = extractProducts(await listResponse.json());
  expect(products.length).toBeGreaterThan(0);

  const validProducts = products
    .map((p) => ({ id: p.id, price: Number(p.price) }))
    .filter((p) => p.id !== undefined && p.id !== null && !Number.isNaN(p.price))
    .sort((a, b) => a.price - b.price);

  expect(validProducts.length).toBeGreaterThan(0);

  const targetProduct = validProducts[Math.floor(validProducts.length / 2)];
  const boundaryPrice = targetProduct.price;

  // Min-only boundary check: target product ID must be present and prices >= boundaryPrice
  const minOnlyResponse = await request.get(`${API_BASE}/products`, {
    params: { between: `price,${boundaryPrice},999999` },
  });
  expect(minOnlyResponse.status()).toBe(200);
  const minOnlyProducts = extractProducts(await minOnlyResponse.json());
  expect(minOnlyProducts.length).toBeGreaterThan(0);
  const minOnlyIds = minOnlyProducts.map((p) => p.id);
  expect(minOnlyIds).toContain(targetProduct.id);
  for (const item of minOnlyProducts) {
    expect(Number(item.price)).toBeGreaterThanOrEqual(boundaryPrice);
  }

  // Max-only boundary check: target product ID must be present and prices <= boundaryPrice
  const maxOnlyResponse = await request.get(`${API_BASE}/products`, {
    params: { between: `price,0,${boundaryPrice}` },
  });
  expect(maxOnlyResponse.status()).toBe(200);
  const maxOnlyProducts = extractProducts(await maxOnlyResponse.json());
  expect(maxOnlyProducts.length).toBeGreaterThan(0);
  const maxOnlyIds = maxOnlyProducts.map((p) => p.id);
  expect(maxOnlyIds).toContain(targetProduct.id);
  for (const item of maxOnlyProducts) {
    expect(Number(item.price)).toBeLessThanOrEqual(boundaryPrice);
  }
});