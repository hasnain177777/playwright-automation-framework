// @ts-check
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

const authFile = '.auth/user.json';

setup('authenticate as standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(
    process.env.STANDARD_USER || '',
    process.env.PASSWORD || ''
  );

  // Wait until login succeeds and redirects to the authenticated page
  await expect(page).toHaveURL(/inventory\.html/);

  // Save cookies and localStorage state to .auth/user.json
  await page.context().storageState({ path: authFile });
});