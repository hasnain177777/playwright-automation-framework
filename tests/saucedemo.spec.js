// @ts-check
// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import checkoutData from '../test-data/checkoutData.json' with { type: 'json' };

test.describe('SauceDemo Complete E2E Purchase Flow', () => {

  test('user can log in, add item to cart, and complete checkout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const { firstName, lastName, postalCode, productName, expectedConfirmation } = checkoutData.validCheckout;

    // 1. Login using .env credentials
    await loginPage.goto();
    await loginPage.login(
      process.env.STANDARD_USER || '',
      process.env.PASSWORD || ''
    );
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.pageTitle).toBeVisible();

    // 2. Add item to cart
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.openCart();

    // 3. Verify cart and proceed to checkout
    await expect(cartPage.getProductItem(productName)).toBeVisible();
    await cartPage.proceedToCheckout();

    // 4. Fill shipping details from JSON and finish purchase
    await checkoutPage.fillShippingDetails(firstName, lastName, postalCode);
    await checkoutPage.completePurchase();

    // 5. Verify order confirmation
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.confirmationHeader).toHaveText(expectedConfirmation);
  });

  test('shows error message for locked out user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      process.env.LOCKED_USER || '',
      process.env.PASSWORD || ''
    );

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(checkoutData.errorMessages.lockedOut);
  });

});