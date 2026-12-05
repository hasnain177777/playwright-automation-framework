// @ts-check
export class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  /**
   * @param {string} productName
   */
  getProductItem(productName) {
    return this.page.getByText(productName);
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}