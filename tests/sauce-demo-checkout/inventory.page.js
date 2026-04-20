// Page Object for SauceDemo Inventory Page
import { expect } from '@playwright/test';

export class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.inventoryList = page.locator('.inventory_list');
    this.addToCartButtons = page.locator('button[data-test^="add-to-cart-"]');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async assertInventoryVisible() {
    await expect(this.inventoryList).toBeVisible();
  }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().click();
  }

  async addProductByName(productName) {
    await this.page.locator('.inventory_item_name', { hasText: productName }).locator('..').locator('button').click();
  }

  async goToCart() {
    await this.cartLink.click();
  }
}
