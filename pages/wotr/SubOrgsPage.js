// @ts-check
export class SubOrgsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: 'Sub-orgs', level: 1 });
    this.newSubOrgButton = page.getByRole('button', { name: 'New sub-org' });

    // KPI Summary Cards
    this.totalRrcsLabel = page.getByText('TOTAL RRCS', { exact: true });
    this.activeRrcsLabel = page.getByText('ACTIVE RRCS', { exact: true });
    this.fposUnderRrcsLabel = page.getByText('FPOS UNDER RRCS', { exact: true });
    this.coordinatorsSetLabel = page.getByText('COORDINATORS SET', { exact: true });

    // Network Section
    this.networkHeading = page.getByText('RRC network', { exact: true });
  }

  /**
   * Returns a locator for a specific RRC row button by RRC name
   * @param {string} rrcName
   */
  getRrcRow(rrcName) {
    return this.page.getByRole('button', { name: new RegExp(rrcName, 'i') });
  }
}