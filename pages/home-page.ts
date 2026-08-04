import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page:           Page;
  readonly logo:           Locator;
  readonly mobileLogo:     Locator;
  readonly navMenu:        Locator;
  readonly navLinks:       Locator;
  readonly basketLink:     Locator;
  readonly heroHeading:    Locator;
  readonly featuredCards:  Locator;
  readonly slideshow:      Locator;
  readonly footer:         Locator;
  readonly socialLinks:    Locator;
  readonly openingHours:   Locator;
  readonly curiosityShopLink: Locator;

  constructor(page: Page) {
    this.page              = page;
    this.logo              = page.locator('div.logo img');
    this.mobileLogo        = page.locator('#docked-toolbar img, #toolbar img').first();
    this.navMenu           = page.locator('nav, header');
    this.navLinks          = page.locator('header a, nav a');
    this.basketLink        = page.getByRole('link', { name: /basket/i });
    this.heroHeading       = page.locator('h1').first();
    this.featuredCards     = page.locator('a').filter({ hasText: /Visiting Us|Exhibition|Shop|Collections|Membership|Tearoom/i });
    this.slideshow         = page.locator('[class*="slideshow"], [class*="slide"]');
    this.footer            = page.locator('footer');
    this.socialLinks       = page.locator('a[href*="twitter"], a[href*="facebook"], a[href*="instagram"], a[href*="youtube"]');
    this.openingHours      = page.getByText(/open wednesday/i).first();
    this.curiosityShopLink = page.getByRole('link', { name: /curiosity shop/i });
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

  async goto() {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async gotoAndWaitFull() {
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
  }

  // ── Assertions ─────────────────────────────────────────────────────────────

  async expectLogoVisible() {
    await this.logo.scrollIntoViewIfNeeded();
    await expect(this.logo).toBeVisible();
  }

  async expectMobileLogoVisible() {
    await expect(this.mobileLogo).toBeVisible();
  }

  async expectHeroHeadingVisible() {
    await expect(this.heroHeading).toBeVisible();
    await expect(this.heroHeading).toContainText('Dickens');
  }

  async expectNavVisible() {
    await expect(this.navMenu.first()).toBeVisible();
  }

  async expectFooterVisible() {
    await this.footer.scrollIntoViewIfNeeded();
    await expect(this.footer).toBeVisible();
  }

  async expectOpeningHoursVisible() {
    await expect(this.openingHours).toBeVisible();
  }

  async expectFeaturedCardsPresent() {
    const count = await this.featuredCards.count();
    expect(count).toBeGreaterThanOrEqual(3);
  }

  async expectCuriosityShopLinkPresent() {
    const count = await this.curiosityShopLink.count();
    expect(count).toBeGreaterThan(0);
  }

  // ── Getters ────────────────────────────────────────────────────────────────

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  async getNavLinkCount(): Promise<number> {
    return this.navLinks.count();
  }

  async getSocialLinkCount(): Promise<number> {
    return this.socialLinks.count();
  }

  async getFeaturedCardCount(): Promise<number> {
    return this.featuredCards.count();
  }

  // ── Interactions ───────────────────────────────────────────────────────────

  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.page.waitForTimeout(500);
  }

  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async clickCuriosityShop() {
    await this.curiosityShopLink.first().click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async takeSnapshot(): Promise<Buffer> {
    return this.page.screenshot({ fullPage: true });
  }
}