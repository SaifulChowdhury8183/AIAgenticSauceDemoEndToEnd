// Page Object for SauceDemo Cart Page
import { expect } from '@playwright/test';

export class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.cartList = page.locator('.cart_list');
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.removeButtons = page.locator('[data-test^="remove-"]');
  }

  async assertCartVisible() {
    await expect(this.cartList).toBeVisible();
  }

  async assertItemInCart(productName) {
    await expect(this.page.locator('.inventory_item_name', { hasText: productName })).toBeVisible();
  }

  async removeFirstItem() {
    await this.removeButtons.first().click();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}
