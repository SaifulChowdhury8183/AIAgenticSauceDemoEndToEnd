import { test, expect } from '@playwright/test';
import { LoginPage } from './login.page.js';
import { InventoryPage } from './inventory.page.js';
import { CartPage } from './cart.page.js';
import { CheckoutInfoPage } from './checkout-info.page.js';
import { CheckoutOverviewPage } from './checkout-overview.page.js';
import { CheckoutCompletePage } from './checkout-complete.page.js';

test.describe('SauceDemo Checkout - Regression', () => {
  test('AC1-01: Cart displays added item', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await login.assertLoginSuccess();
    await inventory.assertInventoryVisible();
    await inventory.addFirstProductToCart();
    await inventory.goToCart();
    await cart.assertCartVisible();
    // Validate cart contains at least one item
    await expect(await cart.cartItems.count()).toBeGreaterThan(0);
  });

  test('AC2-01: Checkout info accepts valid data', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkoutInfo = new CheckoutInfoPage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await inventory.addFirstProductToCart();
    await inventory.goToCart();
    await cart.clickCheckout();
    await checkoutInfo.fillInfo('John', 'Doe', '12345');
    await checkoutInfo.submit();
    // Should proceed to overview
    await expect(page).toHaveURL(/checkout-step-two/);
  });

  test('AC3-01: Overview shows correct items', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkoutInfo = new CheckoutInfoPage(page);
    const overview = new CheckoutOverviewPage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await inventory.addFirstProductToCart();
    await inventory.goToCart();
    await cart.clickCheckout();
    await checkoutInfo.fillInfo('John', 'Doe', '12345');
    await checkoutInfo.submit();
    await overview.assertOverviewVisible();
    // Validate at least one cart item is shown
    await expect(await overview.cartItems.count()).toBeGreaterThan(0);
  });

  test('AC4-01: Order completes successfully', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkoutInfo = new CheckoutInfoPage(page);
    const overview = new CheckoutOverviewPage(page);
    const complete = new CheckoutCompletePage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await inventory.addFirstProductToCart();
    await inventory.goToCart();
    await cart.clickCheckout();
    await checkoutInfo.fillInfo('John', 'Doe', '12345');
    await checkoutInfo.submit();
    await overview.clickFinish();
    await complete.assertOrderComplete();
  });

  test('AC5-01: Error on empty first name', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkoutInfo = new CheckoutInfoPage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await inventory.addFirstProductToCart();
    await inventory.goToCart();
    await cart.clickCheckout();
    await checkoutInfo.fillInfo('', 'Doe', '12345');
    await checkoutInfo.submit();
    await checkoutInfo.assertErrorVisible();
  });
});
