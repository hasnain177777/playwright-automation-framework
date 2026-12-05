// @ts-check
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

/**
 * @typedef {object} AuthFixtures
 * @property {import('@playwright/test').Page} authenticatedPage
 */

/** @type {import('@playwright/test').TestType<import('@playwright/test').PlaywrightTestArgs & import('@playwright/test').PlaywrightTestOptions & AuthFixtures, import('@playwright/test').PlaywrightWorkerArgs & import('@playwright/test').PlaywrightWorkerOptions>} */
export const test = base.extend({
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      process.env.STANDARD_USER || '',
      process.env.PASSWORD || ''
    );
    await use(page);
  },
});

export { expect } from '@playwright/test';