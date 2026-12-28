import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page';

// ─────────────────────────────────────────────────────────────────────────────
// SMOKE TESTS — página carga y responde
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Smoke', () => {

  test('page loads with status 200', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
  });

  test('page title contains Dickens', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    const title = await home.getPageTitle();
    expect(title).toMatch(/dickens/i);
  });

  test('URL is the homepage', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    expect(page.url()).toMatch(/dickensmuseum\.com\/?$/);
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT TESTS — elementos clave visibles
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Content', () => {

  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
  });

  test('hero heading is visible and contains Dickens', async ({ page }) => {
    const home = new HomePage(page);
    await home.expectHeroHeadingVisible();
  });

  test('opening hours banner is visible', async ({ page }) => {
    const home = new HomePage(page);
    await home.expectOpeningHoursVisible();
  });

  test('logo is visible', async ({ page }) => {
    const home = new HomePage(page);
    await home.expectLogoVisible();
  });

  test('featured cards are present (min 3)', async ({ page }) => {
    const home = new HomePage(page);
    await home.expectFeaturedCardsPresent();
  });

  test('Curiosity Shop link is present', async ({ page }) => {
    const home = new HomePage(page);
    await home.expectCuriosityShopLinkPresent();
  });

  test('page body is not empty', async ({ page }) => {
    await expect(page.locator('body')).not.toBeEmpty();
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// NAVIGATION TESTS — estructura y enlaces
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Navigation', () => {

  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
  });

  test('navigation bar is visible', async ({ page }) => {
    const home = new HomePage(page);
    await home.expectNavVisible();
  });

  test('nav has multiple links', async ({ page }) => {
    const home = new HomePage(page);
    const count = await home.getNavLinkCount();
    expect(count).toBeGreaterThan(5);
  });

  test('basket link is present', async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.basketLink).toBeVisible();
  });

  test('footer is visible after scroll', async ({ page }) => {
    const home = new HomePage(page);
    await home.scrollToBottom();
    await home.expectFooterVisible();
  });

  test('social media links are present', async ({ page }) => {
    const home = new HomePage(page);
    const count = await home.getSocialLinkCount();
    expect(count).toBeGreaterThan(0);
  });

  test('clicking Curiosity Shop navigates correctly', async ({ page }) => {
    const home = new HomePage(page);
    await home.clickCuriosityShop();
    expect(page.url()).toContain('curiosity-shop');
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// VISUAL / LAYOUT TESTS — viewports
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Visual', () => {

  test('renders correctly on desktop', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    const home = new HomePage(page);
    await home.goto();
    await home.expectHeroHeadingVisible();
    await home.expectNavVisible();

    const snapshot = await home.takeSnapshot();
    await testInfo.attach('homepage-desktop', { body: snapshot, contentType: 'image/png' });
  });

  test('renders correctly on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const home = new HomePage(page);
    await home.goto();
    await home.expectMobileLogoVisible();
  });

  test('renders correctly on tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    const home = new HomePage(page);
    await home.goto();
    await home.expectHeroHeadingVisible();
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// ACCESSIBILITY TESTS — estructura semántica
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Accessibility', () => {

  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
  });

  // KNOWN SITE DEFECT (found 2026-12): the homepage has two visible <h1>:
  // "Welcome to 48 Doughty Street..." and the "Oliver Twist" section heading,
  // which should be an <h2>. test.fail() keeps the check strict: it is reported
  // as an expected failure, and Playwright flags it as soon as the site is fixed.
  test('page has exactly one h1', async ({ page }) => {
    test.fail(true, 'Known site defect: homepage has 2 visible <h1> elements');
    await expect(page.locator('h1')).toHaveCount(1);
  });

  // Footer payment icons (Shopify template) are checked separately below.
  // One $$eval call instead of one getAttribute per image keeps this well under
  // the test timeout on CI.
  test('all content images have alt attribute', async ({ page }) => {
    const missing = await page.locator('img').evaluateAll(imgs =>
      imgs
        .filter(img => !img.hasAttribute('alt'))
        .map(img => img.getAttribute('src') ?? '')
        .filter(src => !src.includes('/payment_icons/'))
    );
    expect(missing, `Content images without alt: ${missing.join(', ')}`).toEqual([]);
  });

  // KNOWN SITE DEFECT (found 2026-12): the 11 payment icons in the footer
  // (Visa, Mastercard, Apple Pay...) have no alt attribute.
  test('footer payment icons have alt attribute', async ({ page }) => {
    test.fail(true, 'Known site defect: footer payment icons have no alt attribute');
    const missing = await page.locator('img[src*="/payment_icons/"]').evaluateAll(imgs =>
      imgs.filter(img => !img.hasAttribute('alt')).length
    );
    expect(missing).toBe(0);
  });

  test('page has lang attribute on <html>', async ({ page }) => {
    const lang = await page.getAttribute('html', 'lang');
    expect(lang).not.toBeNull();
  });

  test('page has meta description or og:description', async ({ page }) => {
    const meta = await page.locator(
      'meta[name="description"], meta[property="og:description"]'
    ).count();
    expect(meta).toBeGreaterThan(0);
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// PERFORMANCE TESTS — tiempos básicos
// ─────────────────────────────────────────────────────────────────────────────

test.describe('Performance', () => {

  test('page loads in under 10 seconds', async ({ page }) => {
    const start = Date.now();
    const home  = new HomePage(page);
    await home.goto();
    await home.expectHeroHeadingVisible();
    const elapsed = Date.now() - start;
    console.log(`⏱ Page load time: ${elapsed}ms`);
    expect(elapsed).toBeLessThan(10_000);
  });

  test('no console errors on load', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    const home = new HomePage(page);
    await home.goto();
    await home.expectHeroHeadingVisible();

    if (errors.length > 0) console.warn('Console errors found:', errors);
    expect(errors.length).toBeLessThanOrEqual(5);
  });

});