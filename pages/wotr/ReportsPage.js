// @ts-check
export class ReportsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Report Tabs
    this.procurementTab = page.getByRole('button', { name: /Procurement summary/i });
    this.demandFulfilmentTab = page.getByRole('button', { name: /Demand fulfilment/i });
    this.memberGrowthTab = page.getByRole('button', { name: /Member growth/i });
    this.healthScorecardTab = page.getByRole('button', { name: /FPO health scorecard/i });
    this.fieldStaffTab = page.getByRole('button', { name: /Field staff productivity/i });
    this.complianceTab = page.getByRole('button', { name: /Compliance status/i });

    // Filter Controls
    this.fromDateInput = page.getByRole('textbox', { name: 'From date' });
    this.toDateInput = page.getByRole('textbox', { name: 'To date' });
    this.minMembersInput = page.getByRole('spinbutton', { name: 'Min members' });
    this.maxMembersInput = page.getByRole('spinbutton', { name: 'Max members' });
    this.districtIdInput = page.getByRole('textbox', { name: 'District ID' });
    this.reportingPeriodInput = page.getByRole('textbox', { name: 'Reporting period' });
    this.clearFiltersButton = page.getByRole('button', { name: 'Clear filters' });

    // Export Actions
    this.downloadCsvButton = page.getByRole('button', { name: 'Download table CSV' });
    this.createAnalysisPdfButton = page.getByRole('button', { name: 'Create analysis PDF' });
  }

  async downloadCsv() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadCsvButton.click();
    return await downloadPromise;
  }

  async openAnalysisPdf() {
    const popupPromise = this.page.waitForEvent('popup');
    await this.createAnalysisPdfButton.click();
    return await popupPromise;
  }
}