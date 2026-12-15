import { test, expect } from '@playwright/test';
import { CataloguePage } from './pages/catalogue.page';

const API_BASE = 'https://api.practicesoftwaretesting.com';

test('S14: Search with category and price range in the UI', async ({ page, request }) => {
  const res = await request.get(`${API_BASE}/products`);
  expect(res.ok()).toBeTruthy();

  const body = await res.json();
  const items: Array<{
    name?: string;
    price?: number;
    category?: { name?: string };
  }> = Array.isArray(body?.data) ? body.data : [];

  const sample = items.find(
    (item) =>
      typeof item.name === 'string' &&
      item.name.trim().length > 0 &&
      typeof item.price === 'number' &&
      typeof item.category?.name === 'string' &&
      item.category.name.trim().length > 0
  );

  test.skip(!sample, 'No live product with name, price, and category returned by API');

  const searchTerm = sample!.name!.trim().split(/\s+/)[0];
  const categoryName = sample!.category!.name!.trim();
  const targetPrice = sample!.price!;

  const catalogue = new CataloguePage(page);
  await catalogue.goto();

  await catalogue.searchFor(searchTerm);
  await expect
    .poll(async () => (await catalogue.getVisibleProducts()).length, { timeout: 10000 })
    .toBeGreaterThan(0);

  await catalogue.selectCategory(categoryName);
  const categoryCheckbox = page.getByLabel(categoryName, { exact: false }).first();
  await expect(categoryCheckbox).toBeChecked();

  const appliedMaxPrice = await catalogue.setMaxPriceAbove(targetPrice);
  await expect
    .poll(async () => (await catalogue.getVisibleProducts()).length, { timeout: 10000 })
    .toBeGreaterThan(0);

  const visibleProducts = await catalogue.getVisibleProducts();
  expect(visibleProducts.length).toBeGreaterThan(0);

  const hasMatchingSampleName = visibleProducts.some((product) =>
    product.name.toLowerCase().includes(sample!.name!.trim().toLowerCase())
  );
  expect(hasMatchingSampleName).toBeTruthy();

  for (const product of visibleProducts) {
    expect(product.name.toLowerCase()).toContain(searchTerm.toLowerCase());
    expect(product.price).toBeLessThanOrEqual(appliedMaxPrice);
  }
});