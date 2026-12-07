// @ts-check
export class FposPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Header & Primary Actions
    this.newFpoButton = page.getByRole('button', { name: 'New FPO' });
    this.refreshButton = page.getByRole('button', { name: 'Refresh' });
    this.addFieldExecutiveButton = page.getByRole('button', { name: 'Add Field Executive' });

    // Search & Filter Controls
    this.searchInput = page.getByRole('textbox', { name: 'Search' });
    this.clearSearchButton = page.getByRole('button', { name: 'Clear FPO search' });

    // Modals & Close Controls
    this.closeNewFpoButton = page.getByRole('button', { name: 'Close new FPO form' });
    this.fieldExecDialog = page.getByRole('dialog', { name: 'Onboard Field Executive' });
    this.closeFieldExecButton = page.getByRole('button', { name: 'Close Field Executive setup' });
  }

  /**
   * @param {string} query
   */
  async searchFpo(query) {
    await this.searchInput.fill(query);
  }

  async clearSearch() {
    await this.clearSearchButton.click();
  }

  /**
   * @param {string} fpoName
   */
  getViewFpoButton(fpoName) {
    return this.page.getByRole('button', { name: `View ${fpoName}` });
  }

  /**
   * @param {string} fpoName
   */
  getFpoDetailsDialog(fpoName) {
    return this.page.getByRole('dialog', { name: fpoName });
  }
}