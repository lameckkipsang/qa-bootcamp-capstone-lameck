import { test, expect } from '@playwright/test';

const API_BASE = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

test('S08: Category filter returns only that category', async ({ request }) => {
  // 1. Fetch live categories so no category ID or count is hard-coded
  const categoriesResponse = await request.get(`${API_BASE}/categories`);
  expect(categoriesResponse.status()).toBe(200);

  const categoriesBody = await categoriesResponse.json();
  const categories = Array.isArray(categoriesBody)
    ? categoriesBody
    : categoriesBody.data ?? [];

  // Flatten nested sub-categories if the API returns parent categories with sub_categories
  const flatCategories: Array<{ id?: string; slug?: string; name?: string }> = [];
  for (const cat of categories) {
    flatCategories.push(cat);
    if (Array.isArray(cat.sub_categories)) {
      flatCategories.push(...cat.sub_categories);
    }
  }

  const targetCategory = flatCategories.find((c) => Boolean(c.id));
  expect(targetCategory?.id).toBeTruthy();

  // 2. Query products filtered by the live category ID
  const filteredResponse = await request.get(`${API_BASE}/products`, {
    params: { by_category: targetCategory!.id! },
  });
  expect(filteredResponse.status()).toBe(200);

  const filteredBody = await filteredResponse.json();
  const products = Array.isArray(filteredBody)
    ? filteredBody
    : filteredBody.data ?? [];

  expect(Array.isArray(products)).toBeTruthy();

  // 3. Verify every returned product matches the selected category
  for (const product of products) {
    const productCategoryId = product.category?.id ?? product.category_id;
    const productCategorySlug = product.category?.slug;
    const matchesId = targetCategory!.id ? productCategoryId === targetCategory!.id : false;
    const matchesSlug = targetCategory!.slug ? productCategorySlug === targetCategory!.slug : false;
    expect(matchesId || matchesSlug).toBeTruthy();
  }
});