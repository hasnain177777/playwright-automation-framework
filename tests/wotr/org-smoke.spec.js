// @ts-check
import { test, expect } from '@playwright/test';
import { WotrLoginPage } from '../../pages/wotr/LoginPage.js';
import { OrgPortalPage } from '../../pages/wotr/OrgPortalPage.js';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('ORG Admin Portal - Smoke & Navigation Suite', () => {

  test('verifies login, sidebar navigation, report tabs, filter reset, and sign out', async ({ page }) => {
    const loginPage = new WotrLoginPage(page);
    const portal = new OrgPortalPage(page);

    // 1. Authenticate (allow 15s for reCAPTCHA + staging auth redirect)
    await loginPage.goto();
    await loginPage.login(
      process.env.WOTR_ORG_EMAIL || '',
      process.env.WOTR_ORG_PASSWORD || ''
    );
    await expect(portal.dashboardNav).toBeVisible({ timeout: 15000 });

    // 2. Verify all 6 Reports load cleanly
    await portal.openReports();
    for (const tab of Object.values(portal.reportTabs)) {
      await tab.click();
      await expect(tab).toBeVisible();
    }

    // 3. Verify remaining Admin sidebar sections
    await portal.subOrgsNav.click();
    await expect(portal.subOrgsNav).toBeVisible();

    await portal.fposNav.click();
    await expect(portal.fposNav).toBeVisible();

    await portal.credentialsNav.click();
    await expect(portal.credentialsNav).toBeVisible();

    await portal.settingsNav.click();
    await expect(portal.settingsNav).toBeVisible();

    // 4. Return to Dashboard, reset filters, and Sign out
    await portal.dashboardNav.click();
    await portal.resetDashboardFilters();
    await loginPage.logout();
    await expect(loginPage.signInButton).toBeVisible();
  });

});