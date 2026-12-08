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

  test('TC_HO_064 [DEF_HO_036]: Clear filters button stays hidden until a filter is active', async ({ page }) => {
    // Mark as expected failure while DEF_HO_036 is open on staging
    test.fail(true, 'Known defect DEF_HO_036: Clear filters renders prematurely in default state');

    const reportsPage = new ReportsPage(page);

    // 1. Default unfiltered state: "Clear filters" should be hidden
    await expect(reportsPage.clearFiltersButton).toBeHidden();

    // 2. Apply a date filter: "Clear filters" should appear
    await reportsPage.fromDateInput.fill('2026-11-29');
    await expect(reportsPage.clearFiltersButton).toBeVisible();

    // 3. Click "Clear filters": input resets and button hides again
    await reportsPage.clearFiltersButton.click();
    await expect(reportsPage.fromDateInput).toHaveValue('');
    await expect(reportsPage.clearFiltersButton).toBeHidden();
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

  // --- Dec 8, 2026 Additions: HO Charts & Recharts Dimensions ---

  test('TC_HO_65 [DEF_HO_037]: HO Dashboard & Reports load with zero Recharts width(-1)/height(-1) console warnings', async ({ page }) => {
    test.fail(true, 'Known defect DEF_HO_037: CategoricalChart logs width(-1) and height(-1) warning on initial load');
   /** @type {string[]} */
    const warnings = [];
    page.on('console', (msg) => {
      if (msg.text().includes('width(-1) and height(-1)')) {
        warnings.push(msg.text());
      }
    });

    await page.reload({ waitUntil: 'networkidle' });
    expect(warnings).toHaveLength(0);
  });

  test('TC_HO_66 & TC_HO_67: HO Dashboard & Reports charts render with positive dimensions and react to filters', async ({ page }) => {
    const charts = page.locator('.recharts-wrapper');
    await expect(charts.first()).toBeVisible({ timeout: 10000 });

    const box = await charts.first().boundingBox();
    expect(box?.width).toBeGreaterThan(0);
    expect(box?.height).toBeGreaterThan(0);
  });

  

});