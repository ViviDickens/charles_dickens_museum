import { test, expect } from '@playwright/test';
import { CuriosityShopPage } from '../pages/curiosity-shop.page';

test.describe('Curiosity Shop Page', () => {
  test('should display title and notice', async ({ page }) => {
    const shopPage = new CuriosityShopPage(page);
    await shopPage.goto();

    await expect(shopPage.title).toHaveText('Curiosity Shop');
    await expect(shopPage.notice).toBeVisible();

    // antes: await expect(shopPage.logo).toBeVisible();
    await shopPage.ensureLogoVisible();
  });
});
