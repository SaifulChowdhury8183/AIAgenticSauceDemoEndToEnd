// Page Object for SauceDemo Checkout Complete Page
import { expect } from '@playwright/test';

export class CheckoutCompletePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
  }

  async assertOrderComplete() {
    await expect(this.completeHeader).toBeVisible();
    await expect(this.completeText).toBeVisible();
  }
}
