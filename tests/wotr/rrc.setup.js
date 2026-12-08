// @ts-check
import { test as setup, expect } from '@playwright/test';
import { WotrLoginPage } from '../../pages/wotr/LoginPage.js';

const rrcAuthFile = '.auth/wotr-rrc.json';

setup('authenticate as WOTR RRC Coordinator', async ({ page }) => {
  const loginPage = new WotrLoginPage(page);

  await loginPage.goto();
  await loginPage.login(
    process.env.WOTR_RRC_EMAIL || '',
    process.env.WOTR_RRC_PASSWORD || ''
  );

  // Confirm RRC Regional Console Dashboard renders
  await expect(page.getByRole('button', { name: 'Dashboard', exact: true })).toBeVisible({ timeout: 15000 });

  await page.context().storageState({ path: rrcAuthFile });
});