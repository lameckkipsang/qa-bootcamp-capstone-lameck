import { Page, Locator, expect } from '@playwright/test';

export class CataloguePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly maxPriceSlider: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByRole('textbox', { name: /search/i });
    this.searchButton = page.getByRole('button', { name: /^search$/i });
    this.productCards = page.locator('[data-test^="product-"]');
    this.productNames = page.locator('[data-test="product-name"]');
    this.productPrices = page.locator('[data-test="product-price"]');
    this.maxPriceSlider = page.getByRole('slider').last();
  }

  private async waitForCatalogIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle').catch(() => {});
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await expect(this.productNames.first()).toBeVisible();
    await this.waitForCatalogIdle();
  }

  async searchFor(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
    await this.waitForCatalogIdle();
  }

  async selectCategory(categoryName: string): Promise<void> {
    const escaped = categoryName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const checkbox = this.page
      .getByRole('checkbox', {
        name: new RegExp(`^\\s*${escaped}\\s*$`, 'i'),
      })
      .first();

    await expect(checkbox).toBeVisible();
    await expect(checkbox).toBeEnabled();
    await checkbox.check();
    await this.waitForCatalogIdle();
  }

  async setMaxPriceAbove(targetPrice: number): Promise<number> {
    const ceiling = Math.ceil(targetPrice) + 10;
    const sliderMaxAttr = await this.maxPriceSlider.getAttribute('aria-valuemax');
    const sliderMax = sliderMaxAttr ? Number(sliderMaxAttr) : ceiling;
    const boundedCeiling = Math.min(ceiling, sliderMax);

    await this.maxPriceSlider.focus();
    let current = Number((await this.maxPriceSlider.getAttribute('aria-valuenow')) ?? sliderMax);

    while (current > boundedCeiling) {
      await this.page.keyboard.press('ArrowLeft');
      const next = Number((await this.maxPriceSlider.getAttribute('aria-valuenow')) ?? current);
      if (next === current) break;
      current = next;
    }

    await this.waitForCatalogIdle();
    return current;
  }

  async getVisibleProducts(): Promise<Array<{ name: string; price: number }>> {
    await expect(this.productNames.first()).toBeVisible();
    const names = await this.productNames.allInnerTexts();
    const rawPrices = await this.productPrices.allInnerTexts();

    return names.map((name, idx) => {
      const numeric = Number((rawPrices[idx] ?? '0').replace(/[^0-9.]/g, ''));
      return { name: name.trim(), price: numeric };
    });
  }
}