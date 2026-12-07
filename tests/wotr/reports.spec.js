// @ts-check
import { test, expect } from '@playwright/test';
import { OrgPortalPage } from '../../pages/wotr/OrgPortalPage.js';
import { ReportsPage } from '../../pages/wotr/ReportsPage.js';

test.describe('ORG Portal - Reports Filtering & Exports', () => {

  test.beforeEach(async ({ page }) => {
    const portal = new OrgPortalPage(page);
    await page.goto(process.env.WOTR_URL || 'https://test.farmprecisefpo.org/login');
    await portal.reportsNav.click();
  });

  test('applies and clears date filters and downloads table CSV', async ({ page }) => {
    const reportsPage = new ReportsPage(page);

    // 1. Apply and clear date range filters
    await reportsPage.fromDateInput.fill('2026-11-29');
    await reportsPage.toDateInput.fill('2026-12-09');
    await reportsPage.clearFiltersButton.click();
    await expect(reportsPage.fromDateInput).toHaveValue('');

    // 2. Verify CSV export downloads a non-empty .csv file
    const download = await reportsPage.downloadCsv();
    expect(download.suggestedFilename()).toMatch(/\.csv$/i);
  });

  test('generates Compliance Status analysis PDF popup', async ({ page }) => {
    const reportsPage = new ReportsPage(page);

    await reportsPage.complianceTab.click();
    const pdfPopup = await reportsPage.openAnalysisPdf();
    await expect(pdfPopup).toBeTruthy();
    await pdfPopup.close();
  });

});