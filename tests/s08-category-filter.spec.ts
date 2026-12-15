import { test, expect } from '@playwright/test';

const API_BASE = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

type CategoryNode = {
  id?: string;
  slug?: string;
  name?: string;
  sub_categories?: CategoryNode[];
};

type ProductRecord = {
  id?: string | number;
  category?: { id?: string; slug?: string };
  category_id?: string;
};

test('S08: Category filter returns only that category', async ({ request }) => {
  const categoriesResponse = await request.get(`${API_BASE}/categories`);
  expect(categoriesResponse.status()).toBe(200);

  const categoriesBody = await categoriesResponse.json();
  const categories: CategoryNode[] = Array.isArray(categoriesBody)
    ? categoriesBody
    : categoriesBody.data ?? [];

  const flatCategories: CategoryNode[] = [];
  for (const cat of categories) {
    flatCategories.push(cat);
    if (Array.isArray(cat.sub_categories)) {
      flatCategories.push(...cat.sub_categories);
    }
  }

  let selectedCategoryId: string | undefined;
  let filteredProducts: ProductRecord[] = [];

  for (const cat of flatCategories) {
    if (!cat.id) {
      continue;
    }
    const filteredResponse = await request.get(`${API_BASE}/products`, {
      params: { by_category: cat.id },
    });
    expect(filteredResponse.status()).toBe(200);

    const filteredBody = await filteredResponse.json();
    const candidateProducts: ProductRecord[] = Array.isArray(filteredBody)
      ? filteredBody
      : filteredBody.data ?? [];

    if (candidateProducts.length > 0) {
      selectedCategoryId = cat.id;
      filteredProducts = candidateProducts;
      break;
    }
  }

  expect(selectedCategoryId).toBeTruthy();
  expect(filteredProducts.length).toBeGreaterThan(0);

  for (const product of filteredProducts) {
    const productCategoryId = product.category?.id ?? product.category_id;
    expect(productCategoryId).toBe(selectedCategoryId);
  }
});