// @ts-check
import { test, expect } from '@playwright/test';
import { WotrLoginPage } from '../../pages/wotr/LoginPage.js';
import { OrgPortalPage } from '../../pages/wotr/OrgPortalPage.js';
import { ReportsPage } from '../../pages/wotr/ReportsPage.js';

test.describe('HO Console - Regression & Defect Tracking Suite', () => {

  test('TC_HO_009 & TC_HO_011: Credentials view accessible & procurement execution excluded from HO', async ({ page }) => {
    const portal = new OrgPortalPage(page);
    await page.goto(process.env.WOTR_URL || 'https://test.farmprecisefpo.org/login');

    // TC_HO_011: Verify HO has no "+ New demand" execution control
    await expect(page.getByRole('button', { name: /New demand/i })).toHaveCount(0);

    // TC_HO_009: Verify Credentials section loads cleanly
    await portal.credentialsNav.click();
    await expect(page.getByRole('heading', { name: /Credentials/i })).toBeVisible();
  });

  test('TC_HO_054: Dashboard Compliance Summary KPI cards render', async ({ page }) => {
    await page.goto(process.env.WOTR_URL || 'https://test.farmprecisefpo.org/login');

    await expect(page.getByText(/FPOs compliant/i)).toBeVisible();
    await expect(page.getByText(/Items Overdue/i)).toBeVisible();
    await expect(page.getByText(/Upcoming Filings/i)).toBeVisible();
    await expect(page.getByText(/Documents Filed/i)).toBeVisible();
  });

  // Tracked Active Defect: DEF_HO_036 (Clear filters button visible prematurely in default state)
  test('TC_HO_064 [DEF_HO_036]: Clear filters button stays hidden when no filters are selected', async ({ page }) => {
    test.fail(true, 'Known defect DEF_HO_036: Clear filters renders prematurely before any filter is active');

    const portal = new OrgPortalPage(page);
    const reportsPage = new ReportsPage(page);

    await page.goto(process.env.WOTR_URL || 'https://test.farmprecisefpo.org/login');
    await portal.reportsNav.click();

    await expect(reportsPage.clearFiltersButton).toBeHidden();
  });

  // Tracked Active Defect: DEF_HO_035 (Reset button visible prematurely on Dashboard)
  test('TC_HO_063 [DEF_HO_035]: Dashboard Reset button stays hidden until a filter changes', async ({ page }) => {
    test.fail(true, 'Known defect DEF_HO_035: Reset button renders prematurely on default Dashboard');

    await page.goto(process.env.WOTR_URL || 'https://test.farmprecisefpo.org/login');
    await expect(page.getByRole('button', { name: 'Reset', exact: true })).toBeHidden();
  });

});