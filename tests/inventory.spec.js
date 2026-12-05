// @ts-check
import { test, expect } from '../fixtures/authFixture.js';
import { InventoryPage } from '../pages/InventoryPage.js';

test.describe('Authenticated Inventory & Dashboard Tests', () => {

  test('loads inventory directly without repeating login steps', async ({ authenticatedPage }) => {
    const inventoryPage = new InventoryPage(authenticatedPage);

    await expect(inventoryPage.pageTitle).toBeVisible();
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

});