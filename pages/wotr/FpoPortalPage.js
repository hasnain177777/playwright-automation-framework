// pages/wotr/FpoPortalPage.js
// @ts-check
export class FpoPortalPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Portfolio & Sidebar Navigation
    this.openWorkspaceBtn = page.getByRole('button', { name: 'Open workspace' });
    this.myFposNav = page.getByRole('button', { name: 'My FPOs' });
    this.dashboardNav = page.getByRole('button', { name: 'Dashboard' });
    this.activityNav = page.getByRole('button', { name: 'Activity' });
    this.membersNav = page.getByRole('button', { name: 'Members' });
    this.fieldStaffNav = page.getByRole('button', { name: 'Field Staff' });
    this.procurementNav = page.getByRole('button', { name: 'Procurement' });
    this.notificationsNav = page.getByRole('button', { name: 'Notifications' });
    this.compliancesNav = page.getByRole('button', { name: 'Compliances' });
    this.reportsNav = page.getByRole('button', { name: 'Reports' });
    this.settingsNav = page.getByRole('button', { name: 'Settings' });
    this.signOutBtn = page.getByRole('button', { name: 'Sign out' });

    // Dashboard Filter Bar & Quick Actions
    this.villagesFilter = page.getByLabel(/All villages/i);
    this.cropsFilter = page.getByLabel(/All crops/i);
    this.seasonsFilter = page.getByLabel(/All seasons/i);
    this.statusesFilter = page.getByLabel(/All statuses/i);
    this.clearFiltersButton = page.getByRole('button', { name: 'Clear filters' });
    this.resetButton = page.getByRole('button', { name: 'Reset', exact: true });
    this.reviewRequestsBtn = page.getByRole('button', { name: 'Review requests' });
    this.reviewDemandBtn = page.getByRole('button', { name: 'Review demand' });

    // Members Module
    this.downloadTemplateBtn = page.getByRole('button', { name: 'Download template' });
    this.addMemberBtn = page.getByRole('button', { name: 'Add member' });
    this.memberSearchInput = page.getByRole('textbox', { name: 'Search members by name, phone' });
    this.clearMemberSearchBtn = page.getByRole('button', { name: 'Clear member search' });

    // Procurement Module
    this.newDemandBtn = page.getByRole('button', { name: 'New demand' });
    this.transactionHistoryBtn = page.getByRole('button', { name: 'Transaction history' });
    this.firstReceiptBtn = page.getByRole('button', { name: 'Receipt' }).first();
    this.searchDemandsInput = page.getByRole('searchbox', { name: 'Search demands by crop or' });

    // Reports Module
    this.procurementSummaryCard = page.getByRole('button', { name: /Procurement summary/i });
    this.demandFulfilmentCard = page.getByRole('button', { name: /Demand fulfilment/i });
    this.memberGrowthCard = page.getByRole('button', { name: /Member growth/i });
    this.healthScorecardCard = page.getByRole('button', { name: /FPO health scorecard/i });
    this.fieldStaffProductivityCard = page.getByRole('button', { name: /Field staff productivity/i });
    this.complianceStatusCard = page.getByRole('button', { name: /Compliance status/i });
    this.downloadCsvBtn = page.getByRole('button', { name: 'Download table CSV' });
    this.createPdfBtn = page.getByRole('button', { name: 'Create analysis PDF' });

    // Settings Module
    this.saveProfileBtn = page.getByRole('button', { name: 'Save profile' });
    this.saveSetupBtn = page.getByRole('button', { name: 'Save setup' });
    this.searchVillagesInput = page.getByPlaceholder('Search villages');
    this.searchCropsInput = page.getByPlaceholder('Search crops');
    this.allCropsTab = page.getByRole('button', { name: /^All \(\d+\)$/ }).last();
    this.systemInformationHeading = page.getByText('System information');
    this.clearSelectionBtn = page.getByRole('button', { name: /Clear selection/i });
  }

  async gotoWorkspace() {
    await this.page.goto(process.env.WOTR_URL || 'https://test.farmprecisefpo.org/login');
    await this.page.waitForURL(/\/app\//, { timeout: 15000 });

    // Wait for either FE portfolio ("Open workspace") OR direct PB FPO sidebar ("Dashboard")
    await this.openWorkspaceBtn.or(this.dashboardNav).first().waitFor({ state: 'visible', timeout: 15000 });

    if (await this.openWorkspaceBtn.isVisible()) {
      await this.openWorkspaceBtn.click();
      await this.dashboardNav.waitFor({ state: 'visible', timeout: 15000 });
    }
  }
}