import { test, expect } from '@playwright/test';

test('smoke: the Toolshop home page loads', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.ok()).toBeTruthy();
  await expect(page.locator('body')).toBeVisible();
});