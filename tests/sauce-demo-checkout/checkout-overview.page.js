// Page Object for SauceDemo Checkout Overview Page
import { expect } from '@playwright/test';

export class CheckoutOverviewPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.summaryInfo = page.locator('.summary_info');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cartItems = page.locator('.cart_item');
    this.totalLabel = page.locator('.summary_total_label');
    this.taxLabel = page.locator('.summary_tax_label');
  }

  async assertOverviewVisible() {
    await expect(this.summaryInfo).toBeVisible();
  }

  async assertTotalVisible() {
    await expect(this.totalLabel).toBeVisible();
  }

  async clickFinish() {
    await this.finishButton.click();
  }
}
