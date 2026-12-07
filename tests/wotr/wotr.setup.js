// @ts-check
import { test as setup, expect } from '@playwright/test';
import { WotrLoginPage } from '../../pages/wotr/LoginPage.js';
import { OrgPortalPage } from '../../pages/wotr/OrgPortalPage.js';

const wotrAuthFile = '.auth/wotr-org.json';

setup('authenticate as WOTR ORG Admin', async ({ page }) => {
  const loginPage = new WotrLoginPage(page);
  const portal = new OrgPortalPage(page);

  await loginPage.goto();
  await loginPage.login(
    process.env.WOTR_ORG_EMAIL || '',
    process.env.WOTR_ORG_PASSWORD || ''
  );

  // Confirm dashboard sidebar renders after login
  await expect(portal.dashboardNav).toBeVisible({ timeout: 15000 });

  // Save authenticated session to .auth/wotr-org.json
  await page.context().storageState({ path: wotrAuthFile });
});