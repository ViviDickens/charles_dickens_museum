import { Page, Locator, expect } from '@playwright/test';

export class CuriosityShopPage {
  readonly page: Page;
  readonly title: Locator;
  readonly notice: Locator;
  readonly logo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('h1');
    this.notice = page.getByText('Welcome to our Curiosity Shop', { exact: false });
    this.logo = page.locator('img[src*="cdn.shopify.com"][src*="/files/The_1"]');
    
  }

  async goto() {
    await this.page.goto('https://dickensmuseum.com/pages/curiosity-shop');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async ensureLogoVisible() {
    const img = this.logo.first();
    await img.scrollIntoViewIfNeeded();
    await expect(img).toBeVisible();
  }
}
