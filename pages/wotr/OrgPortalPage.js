// @ts-check
export class OrgPortalPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.workspaceMain = page.locator('#workspace-main');

   const sidebar = page.getByRole('complementary');

this.dashboardNav = sidebar.getByRole('button', { name: 'Dashboard', exact: true });
this.reportsNav = sidebar.getByRole('button', { name: 'Reports', exact: true });
this.subOrgsNav = sidebar.getByRole('button', { name: 'Sub-orgs', exact: true });
this.fposNav = sidebar.getByRole('button', { name: 'FPOs', exact: true });
this.credentialsNav = sidebar.getByRole('button', { name: 'Credentials', exact: true });
this.settingsNav = sidebar.getByRole('button', { name: 'Settings', exact: true });

    // Dashboard Filter Controls
    this.firstFilterDropdown = page.locator('.lucide.lucide-chevron-down').first();
    this.resetFiltersButton = page.getByRole('button', { name: 'Reset' });

    // Report Module Tabs
    this.reportTabs = {
      procurementSummary: page.getByRole('button', { name: /Procurement summary/i }),
      demandFulfilment: page.getByRole('button', { name: /Demand fulfilment/i }),
      memberGrowth: page.getByRole('button', { name: /Member growth/i }),
      fpoHealthScorecard: page.getByRole('button', { name: /FPO health scorecard/i }),
      fieldStaffProductivity: page.getByRole('button', { name: /Field staff productivity/i }),
      complianceStatus: page.getByRole('button', { name: /Compliance status/i }),
    };
  }

  async openReports() {
    await this.reportsNav.click();
  }

  async resetDashboardFilters() {
    await this.resetFiltersButton.click();
  }
}