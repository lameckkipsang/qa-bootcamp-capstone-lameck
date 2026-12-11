import { test, expect } from '@playwright/test';

const API_BASE = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

test('S05: Price range includes boundary prices', async ({ request }) => {
  // 1. Fetch live products to determine valid boundary prices dynamically
  const listResponse = await request.get(`${API_BASE}/products`);
  expect(listResponse.status()).toBe(200);

  const listBody = await listResponse.json();
  const products = listBody.data ?? listBody;
  expect(Array.isArray(products) && products.length > 0).toBeTruthy();

  const sortedPrices = products
    .map((p: { price: number }) => Number(p.price))
    .filter((price: number) => !Number.isNaN(price))
    .sort((a: number, b: number) => a - b);

  expect(sortedPrices.length).toBeGreaterThan(0);

  // Pick a live product price to test inclusive lower and upper boundaries
  const boundaryPrice = sortedPrices[Math.floor(sortedPrices.length / 2)];
  const minPrice = boundaryPrice;
  const maxPrice = boundaryPrice;

  // 2. Filter products using the exact boundary price for both min and max
  const filterResponse = await request.get(`${API_BASE}/products`, {
    params: { between: `price,${minPrice},${maxPrice}` },
  });
  expect(filterResponse.status()).toBe(200);

  const filterBody = await filterResponse.json();
  const filteredProducts = filterBody.data ?? filterBody;
  expect(Array.isArray(filteredProducts) && filteredProducts.length > 0).toBeTruthy();

  // 3. Verify boundary product is included and all returned prices are within [minPrice, maxPrice]
  for (const item of filteredProducts) {
    const itemPrice = Number(item.price);
    expect(itemPrice).toBeGreaterThanOrEqual(minPrice);
    expect(itemPrice).toBeLessThanOrEqual(maxPrice);
  }
});