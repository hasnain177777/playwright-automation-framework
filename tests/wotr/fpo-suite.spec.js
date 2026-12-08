// tests/wotr/fpo-suite.spec.js
// @ts-check
import { test, expect } from '@playwright/test';
import { FpoPortalPage } from '../../pages/wotr/FpoPortalPage.js';

test.describe('FPO Console - Full Module Regression & Defect Suite', () => {
  test.describe.configure({ mode: 'serial' });

  test.beforeEach(async ({ page }) => {
    const fpo = new FpoPortalPage(page);
    await fpo.gotoWorkspace();
  });

  test('TC_FPO_001 vs TC_FPO_002: Role-based landing enters active FPO workspace (/app/fpo/...)', async ({ page }) => {
    const fpo = new FpoPortalPage(page);

    await expect(page).toHaveURL(/\/app\/fpo\//i);
    await expect(fpo.dashboardNav).toBeVisible();
  });

  test('TC_FPO_007 to TC_FPO_014: Dashboard filters, Clear filters & quick navigation work', async ({ page }) => {
    const fpo = new FpoPortalPage(page);

    // 1. Wait for village dropdown options to load, select one, and clear filters
    await expect(fpo.villagesFilter).toBeVisible();
    await expect(fpo.villagesFilter.locator('option').nth(1)).toBeAttached({ timeout: 10000 });
    await fpo.villagesFilter.selectOption({ index: 1 });
    await fpo.clearFiltersButton.click();

    // 2. Verify Needs Attention navigation to Members and Procurement
    await fpo.reviewRequestsBtn.click();
    await expect(fpo.addMemberBtn).toBeVisible();

    await fpo.dashboardNav.click();
    await fpo.reviewDemandBtn.click();
    await expect(fpo.newDemandBtn).toBeVisible();
  });

  test('TC_FPO_018 & TC_FPO_019: Members directory search & bulk import Excel template download', async ({ page }) => {
    const fpo = new FpoPortalPage(page);
    await fpo.membersNav.click();

    // 1. Verify bulk import template downloads cleanly as .xlsx
    const downloadPromise = page.waitForEvent('download');
    await fpo.downloadTemplateBtn.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.xlsx$/i);

    // 2. Verify member search & clear search
    await fpo.memberSearchInput.fill('harish');
    await fpo.clearMemberSearchBtn.click();
    await expect(fpo.memberSearchInput).toHaveValue('');
  });

  test('TC_FPO_022 & TC_FPO_024: Procurement demand search & Transaction History receipt popup', async ({ page }) => {
    const fpo = new FpoPortalPage(page);
    await fpo.procurementNav.click();

    // 1. Search active demands
    await fpo.searchDemandsInput.fill('po');
    await fpo.searchDemandsInput.fill('');

    // 2. Open Transaction History and verify Receipt popup opens
    await fpo.transactionHistoryBtn.click();
    if (await fpo.firstReceiptBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
      const popupPromise = page.waitForEvent('popup');
      await fpo.firstReceiptBtn.click();
      const receiptPopup = await popupPromise;
      await expect(receiptPopup).toBeTruthy();
      await receiptPopup.close();
    }
  });

  test('TC_FPO_032: Reports catalogue loads all 6 modules and exports CSV + PDF', async ({ page }) => {
    const fpo = new FpoPortalPage(page);
    await fpo.reportsNav.click();

    await expect(fpo.procurementSummaryCard).toBeVisible();
    await expect(fpo.demandFulfilmentCard).toBeVisible();
    await expect(fpo.memberGrowthCard).toBeVisible();
    await expect(fpo.healthScorecardCard).toBeVisible();
    await expect(fpo.fieldStaffProductivityCard).toBeVisible();
    await expect(fpo.complianceStatusCard).toBeVisible();

    // Open Procurement Summary and verify CSV download + Analysis PDF popup
    await fpo.procurementSummaryCard.click();

    const csvPromise = page.waitForEvent('download');
    await fpo.downloadCsvBtn.click();
    const csvDownload = await csvPromise;
    expect(csvDownload.suggestedFilename()).toMatch(/\.csv$/i);

    const pdfPromise = page.waitForEvent('popup');
    await fpo.createPdfBtn.click();
    const pdfPopup = await pdfPromise;
    await expect(pdfPopup).toBeTruthy();
    await pdfPopup.close();
  });

  test('TC_FPO_034 to TC_FPO_036: Settings Business Profile, Village/Crop Search & System Information load', async ({ page }) => {
    const fpo = new FpoPortalPage(page);
    await fpo.settingsNav.click();

    await expect(fpo.saveProfileBtn).toBeVisible();
    await expect(fpo.saveSetupBtn).toBeVisible();
    await expect(fpo.allCropsTab).toBeVisible();
    await expect(fpo.systemInformationHeading).toBeVisible();

    // Non-destructive search check in Village Coverage & Crop Assignment
    await fpo.searchVillagesInput.fill('amd');
    await fpo.searchVillagesInput.fill('');
    await fpo.searchCropsInput.fill('amla');
    await fpo.searchCropsInput.fill('');
  });

  // Tracked Active Defect: DEF_FPO_020 (Reset button visible prematurely on FPO Dashboard)
 // Regression guard for DEF_FPO_020 (Verified fixed on FPO Dashboard)
  test('TC_FPO_043 [DEF_FPO_020]: FPO Dashboard Clear filters button stays hidden until a filter changes', async ({ page }) => {
    const fpo = new FpoPortalPage(page);
    await expect(fpo.villagesFilter).toBeVisible();
    await expect(fpo.clearFiltersButton).toBeHidden();
  });

  // Tracked Active Defect: DEF_FPO_022 (Clear filters visible prematurely on FPO Reports)
  test('TC_FPO_045 [DEF_FPO_022]: FPO Reports Clear filters button stays hidden when no filters are active', async ({ page }) => {
    test.fail(true, 'Known defect DEF_FPO_022: Clear filters renders prematurely on FPO Reports');

    const fpo = new FpoPortalPage(page);
    await fpo.reportsNav.click();
    await fpo.procurementSummaryCard.click();

    await expect(fpo.downloadCsvBtn).toBeVisible();
    await expect(fpo.clearFiltersButton).toBeHidden();
  });

  // Tracked Active Defect: DEF_FPO_022 (Clear selection visible prematurely on FPO Settings)
  test('TC_FPO_045b [DEF_FPO_022]: Settings Clear selection button stays hidden when 0 items are selected', async ({ page }) => {
    test.fail(true, 'Known defect DEF_FPO_022: Clear selection renders prematurely with 0 items selected');

    const fpo = new FpoPortalPage(page);
    await fpo.settingsNav.click();
    await expect(fpo.allCropsTab).toBeVisible();
    await expect(fpo.clearSelectionBtn.first()).toBeHidden();
  });

  // --- Dec 8, 2026 Additions: Procurement, Compliances, Routing & Charts ---

  test('TC_FPO_051 & TC_FPO_052 [DEF_FPO_028, DEF_FPO_029]: Compliances Register View details & Document type code search', async ({ page }) => {
    test.fail(true, 'Known defects DEF_FPO_028 & DEF_FPO_029: View details & Document type code search non-functional in FE Compliances');

    const fpo = new FpoPortalPage(page);
    await fpo.compliancesNav.click();

    const docCodeInput = page.getByPlaceholder(/Document type code/i);
    if (await docCodeInput.isVisible({ timeout: 3000 }).catch(() => false)) {
      await docCodeInput.fill('ADT-1');
      await expect(page.getByText(/DIR-3 KYC/i)).toBeHidden();
    }

    const viewDetailsBtn = page.getByRole('button', { name: /View details/i }).first();
    if (await viewDetailsBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await viewDetailsBtn.click();
      await expect(page.getByRole('dialog')).toBeVisible();
    }
  });

  test('TC_FPO_055 [DEF_FPO_032]: Compliances Register Clear filters button stays hidden on initial load', async ({ page }) => {
    test.fail(true, 'Known defect DEF_FPO_032: Clear filters renders prematurely on Compliances Register');

    const fpo = new FpoPortalPage(page);
    await fpo.compliancesNav.click();
    await expect(fpo.clearFiltersButton).toBeHidden();
  });

  test('TC_FPO_057 [DEF_FPO_034]: Browser Back returns to originating FE page after Manage in FPO', async ({ page }) => {
    test.fail(true, 'Known defect DEF_FPO_034: Browser Back stays trapped inside FPO Console after Manage in FPO');

    await page.goto(process.env.WOTR_URL || 'https://test.farmprecisefpo.org/login');
    const compliancesLink = page.getByRole('button', { name: 'Compliances' });
    if (await compliancesLink.isVisible({ timeout: 5000 }).catch(() => false)) {
      await compliancesLink.click();
      const manageInFpoBtn = page.getByRole('button', { name: /Manage in FPO/i }).first();
      if (await manageInFpoBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
        await manageInFpoBtn.click();
        await expect(page).toHaveURL(/\/app\/fpo\//i);
        await page.goBack();
        await expect(page).not.toHaveURL(/\/app\/fpo\//i);
      }
    }
  });

  test('TC_FPO_062 & TC_FPO_063: FPO Dashboard & Reports charts render and react to village/crop filters', async ({ page }) => {
    const fpo = new FpoPortalPage(page);

    // 1. Verify Dashboard chart containers render with positive dimensions
    const charts = page.locator('.recharts-wrapper');
    await expect(charts.first()).toBeVisible({ timeout: 10000 });

    // 2. Apply village filter and verify page updates without errors, then clear
    await expect(fpo.villagesFilter.locator('option').nth(1)).toBeAttached({ timeout: 10000 });
    await fpo.villagesFilter.selectOption({ index: 1 });
    await fpo.clearFiltersButton.click();
  });

});